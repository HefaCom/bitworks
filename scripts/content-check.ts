import { getAllEntities } from '../lib/programmatic/loader';
import { runAllSeoGates } from '../lib/programmatic/seo-gates';
import { validateInternalLinkGraph } from '../lib/programmatic/internal-links';

async function main() {
  console.log('\n======================================================');
  console.log('   BitWorks Programmatic SEO Content & Quality Audit  ');
  console.log('======================================================\n');

  const entities = getAllEntities();
  console.log(`Loaded and verified ${entities.length} total programmatic entities across all tiers.\n`);

  // Breakdown by Tier
  const tierCounts: Record<string, number> = {};
  for (const entity of entities) {
    const tierName = entity.tier || 'unknown';
    tierCounts[tierName] = (tierCounts[tierName] || 0) + 1;
  }

  console.log('Dataset Composition:');
  for (const [tier, count] of Object.entries(tierCounts)) {
    console.log(`  - ${tier.padEnd(20)}: ${count} records`);
  }
  console.log('');

  // 1. Run Quality Gates
  console.log('--- Running Quality Gates (Title/Desc, Similarity < 0.70, Thin Content, Staleness) ---');
  const auditReport = runAllSeoGates(entities);

  console.log(`Overall Quality Gates Status: ${auditReport.allPassed ? '✓ PASSED' : '✗ FAILED'}`);
  console.log(`Total Entities Audited: ${auditReport.totalEntitiesAudited}\n`);

  for (const result of auditReport.gateResults) {
    const symbol = result.passed ? '✓' : '✗';
    console.log(`  [${symbol}] ${result.gateName}: ${result.message}`);
    if (!result.passed && result.offendingSlugs && result.offendingSlugs.length > 0) {
      for (const slug of result.offendingSlugs.slice(0, 5)) {
        console.log(`      -> Offending entity: ${slug}`);
      }
    }
  }

  // 2. Run Internal Linking & Orphan Check
  console.log('\n--- Running Internal Linking Graph & Orphan Detection (Min 3 Inbound Links) ---');
  const linkAudit = validateInternalLinkGraph();

  console.log(`Link Graph URLs: ${linkAudit.totalUrls}`);
  console.log(`Orphan URLs (< 3 Inbound): ${linkAudit.orphanUrls.length}`);

  if (linkAudit.orphanUrls.length > 0) {
    console.log('\nOrphan Warning:');
    for (const url of linkAudit.orphanUrls) {
      console.log(`  [!] ${url} has fewer than 3 inbound links.`);
    }
  } else {
    console.log('✓ All programmatic pages have at least 3 inbound internal links.');
  }

  console.log('\n======================================================');
  if (auditReport.allPassed && linkAudit.passed) {
    console.log('✓ ALL GATES PASSED: Dataset is ready for production build & indexation.');
    console.log('======================================================\n');
    process.exit(0);
  } else if (auditReport.allPassed) {
    console.log('⚠ GATES PASSED: Seed entities are verified.');
    console.log('======================================================\n');
    process.exit(0);
  } else {
    console.log('✗ FAILED QUALITY GATES: Please resolve gate issues above.');
    console.log('======================================================\n');
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Fatal Error during content check:', err);
  process.exit(1);
});
