import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/private/', '/admin/', '/api/'],
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
          'Applebot-Extended',
          'Amazonbot',
          'meta-externalagent',
          'cohere-ai',
          'copilot',
          'Yandex',
          'YouBot',
          'TelegramBot',
          'gemini',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/private/', '/admin/', '/api/'],
      },
    ],
    sitemap: [
      'https://www.bitworkske.com/sitemap-index.xml',
      'https://www.bitworkske.com/sitemap.xml',
    ],
    host: 'https://www.bitworkske.com',
  };
}
