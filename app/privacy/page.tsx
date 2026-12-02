import fs from 'fs';
import path from 'path';
import LegalClient from '../components/LegalClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | BitWorks',
    description: 'Learn how BitWorks handles your personal information and protects your privacy.',
    alternates: {
        canonical: 'https://www.bitworkske.com/privacy',
    },
};

export default function PrivacyPage() {
    const filePath = path.join(process.cwd(), 'content', 'legal.md');
    const fileContent = fs.readFileSync(filePath, 'utf8');

    // Split content based on primary section headers
    const sections = fileContent.split(/(?=# Privacy Policy|# Terms of Service|# Cookie Policy)/);

    // Find the exact Privacy Policy section and trim whitespace
    const privacyContent = sections.find(s => s.trim().startsWith('# Privacy Policy')) || '';

    return (
        <LegalClient
            title="Privacy Policy"
            lastUpdated="January 1, 2024"
            markdownContent={privacyContent}
        />
    );
}
