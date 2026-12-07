import {
  runAllSeoGates,
  computeJaccardSimilarity,
  checkDuplicateMetadata,
  checkMetadataLengths,
  checkUnverifiedClaims,
  checkContentSimilarity,
  checkThinContent,
  checkStaleness,
} from '../lib/programmatic/seo-gates';
import { BaseSeoEntity } from '../lib/programmatic/types';

function runTests() {
  console.log('\n--- Testing Quality Gates Unit Suite ---');
  let passedTests = 0;
  let totalTests = 0;

  function assert(name: string, condition: boolean) {
    totalTests++;
    if (condition) {
      console.log(`  ✓ ${name}`);
      passedTests++;
    } else {
      console.error(`  ✗ FAIL: ${name}`);
    }
  }

  // Test 1: Jaccard Similarity Calculation
  const text1 = "Integrating Safaricom M-Pesa STK Push API in Laravel 11 with Daraja 2.0 Webhooks and transaction reconciliation.";
  const text2 = "Integrating Safaricom M-Pesa STK Push API in Laravel 11 with Daraja 2.0 Webhooks and transaction reconciliation.";
  const text3 = "KRA eTIMS VSCU integration in Next.js 15 App Router using TypeScript and fiscal compliance signing.";

  const simIdentical = computeJaccardSimilarity(text1, text2);
  const simDifferent = computeJaccardSimilarity(text1, text3);

  assert('Jaccard returns 1.0 for identical texts', simIdentical === 1.0);
  assert('Jaccard returns < 0.3 for completely distinct texts', simDifferent < 0.3);

  // Test 2: Gate catches high similarity between duplicate entities
  const longDuplicateBody = 'Step 1: Set up Daraja developer credentials and generate sandbox access tokens. Step 2: Call STK Push endpoint with business shortcode, passkey, amount, and customer phone number. Step 3: Listen on webhook callback endpoint and process Lipa Na M-Pesa response asynchronously. Ensure database transactions are locked and idempotent to prevent duplicate order credit during network retries. '.repeat(4);

  const duplicateEntityA: BaseSeoEntity = {
    slug: 'dup-a',
    title: 'How to Integrate M-Pesa in Laravel',
    metaDescription: 'Complete step-by-step guide to Safaricom Daraja STK push integration in PHP Laravel.',
    lastVerified: '2026-08-01',
    verified: true,
    author: 'BitWorks Engineering',
    tier: 'tier3_playbook',
    bodyMarkdown: longDuplicateBody,
  };

  const duplicateEntityB: BaseSeoEntity = {
    slug: 'dup-b',
    title: 'How to Integrate M-Pesa in Laravel App',
    metaDescription: 'Complete step-by-step guide to Safaricom Daraja STK push integration in PHP Laravel framework.',
    lastVerified: '2026-08-01',
    verified: true,
    author: 'BitWorks Engineering',
    tier: 'tier3_playbook',
    bodyMarkdown: longDuplicateBody,
  };

  const simResult = checkContentSimilarity([duplicateEntityA, duplicateEntityB], 0.70);
  assert('Gate flags similarity >= 0.70 between duplicate entities', !simResult.passed && simResult.offendingSlugs.length > 0);

  // Test 3: Gate catches duplicate titles
  const duplicateTitleB: BaseSeoEntity = {
    ...duplicateEntityB,
    title: 'How to Integrate M-Pesa in Laravel',
    bodyMarkdown: 'Different content completely for node js and python systems handling financial transactions and records.',
  };
  const dupMetaResult = checkDuplicateMetadata([duplicateEntityA, duplicateTitleB]);
  assert('Gate flags duplicate title error', !dupMetaResult.passed && dupMetaResult.offendingSlugs.some(s => s.includes('dup-b')));

  // Test 4: Gate catches thin content
  const thinEntity: BaseSeoEntity = {
    slug: 'thin-page',
    title: 'Thin Page Example For Test',
    metaDescription: 'Valid meta description length between 100 and 160 characters long to satisfy the standard meta length check.',
    lastVerified: '2026-03-01',
    verified: true,
    author: 'BitWorks Engineering',
    tier: 'tier8_glossary',
    bodyMarkdown: 'Only ten words here. This is too short for content.',
  };
  const thinResult = checkThinContent([thinEntity], 150);
  assert('Gate flags thin content under 150 words', !thinResult.passed && thinResult.offendingSlugs.some(s => s.includes('thin-page')));

  // Test 5: Gate flags staleness warning / failure after 365 days
  const staleEntity: BaseSeoEntity = {
    slug: 'stale-page',
    title: 'Stale Integration Guide Example',
    metaDescription: 'Valid meta description length between 100 and 160 characters long to satisfy the standard meta length check.',
    lastVerified: '2024-01-01', // > 365 days ago relative to 2026
    verified: true,
    author: 'BitWorks Engineering',
    tier: 'tier3_playbook',
    bodyMarkdown: 'Valid length markdown content with many words explaining how financial technology in East Africa works across multiple providers, ensuring that we pass the thin content gate with ample explanation and code blocks for developers.'.repeat(3),
  };
  const staleResult = checkStaleness([staleEntity], 180, 365);
  assert('Gate flags hard staleness failure if > 365 days', !staleResult.passed && staleResult.offendingSlugs.some(s => s.includes('stale-page')));

  // Test 6: Gate flags truncated '...' titles
  const truncResult = checkMetadataLengths([
    {
      ...staleEntity,
      slug: 'trunc-test',
      title: 'How to Integrate Safaricom Daraja STK Push API in Next...',
    } as any,
  ]);
  assert('Gate rejects truncated ... titles', !truncResult.passed);

  // Test 7: Gate flags unverified ISO/SOC2 claims
  const claimResult = checkUnverifiedClaims([
    {
      ...staleEntity,
      slug: 'claim-test',
      bodyMarkdown: 'Backed by ISO 27001 and SOC 2 compliance certifications.',
    },
  ]);
  assert('Gate flags unverified compliance claims', !claimResult.passed);

  console.log(`\nResults: ${passedTests}/${totalTests} unit tests passed.`);
  if (passedTests === totalTests) {
    console.log('✓ Quality Gate unit suite passed successfully!\n');
    process.exit(0);
  } else {
    console.error('✗ Quality Gate unit tests failed!\n');
    process.exit(1);
  }
}

runTests();
