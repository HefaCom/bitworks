import fs from 'fs';
import path from 'path';
import LegalClient from '../components/LegalClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Cookie Policy | BitWorks',
    description: 'Understand how we use cookies and similar tracking technologies across the BitWorks website.',
    alternates: {
        canonical: 'https://www.bitworkske.com/cookies',
    },
};

export default function CookiesPage() {
    const filePath = path.join(process.cwd(), 'content', 'legal.md');
    const fileContent = fs.readFileSync(filePath, 'utf8');

    // Split content based on primary section headers
    const sections = fileContent.split(/(?=# Privacy Policy|# Terms of Service|# Cookie Policy)/);

    // Find the exact Cookie Policy section and trim whitespace
    const cookiesContent = sections.find(s => s.trim().startsWith('# Cookie Policy')) || '';

    return (
        <LegalClient
            title="Cookie Policy"
            lastUpdated="January 1, 2024"
            markdownContent={cookiesContent}
        />
    );
}
