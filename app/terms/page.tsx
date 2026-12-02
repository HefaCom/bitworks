import fs from 'fs';
import path from 'path';
import LegalClient from '../components/LegalClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service | BitWorks',
    description: 'Read the terms and conditions that govern your use of the BitWorks platform and services.',
    alternates: {
        canonical: 'https://www.bitworkske.com/terms',
    },
};

export default function TermsPage() {
    const filePath = path.join(process.cwd(), 'content', 'legal.md');
    const fileContent = fs.readFileSync(filePath, 'utf8');

    // Split content based on primary section headers
    const sections = fileContent.split(/(?=# Privacy Policy|# Terms of Service|# Cookie Policy)/);

    // Find the exact Terms of Service section and trim whitespace
    const termsContent = sections.find(s => s.trim().startsWith('# Terms of Service')) || '';

    return (
        <LegalClient
            title="Terms of Service"
            lastUpdated="January 1, 2024"
            markdownContent={termsContent}
        />
    );
}
