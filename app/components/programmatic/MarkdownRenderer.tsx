'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export default function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  if (!content) return null;

  return (
    <div className={`prose-bitworks text-gray-700 leading-relaxed ${className}`}>
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-8 mb-4 tracking-tight border-b border-gray-100 pb-3">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-8 mb-4 tracking-tight flex items-center gap-2 border-l-4 border-[#0047AB] pl-3">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mt-6 mb-3">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-base font-bold text-gray-900 mt-4 mb-2">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed my-3.5">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="space-y-2 my-4 pl-5 list-disc text-sm sm:text-base text-gray-700 marker:text-[#0047AB]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="space-y-2.5 my-4 pl-5 list-decimal text-sm sm:text-base text-gray-700 marker:font-bold marker:text-gray-900">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="leading-relaxed pl-1">
              {children}
            </li>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-gray-900">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-gray-800">
              {children}
            </em>
          ),
          code: ({ children, className }) => {
            const isCodeBlock = className?.includes('language-');
            if (isCodeBlock) {
              return (
                <code className="block bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed border border-gray-800 my-4">
                  {children}
                </code>
              );
            }
            return (
              <code className="px-1.5 py-0.5 rounded-md bg-blue-50 text-[#0047AB] font-mono text-xs font-semibold border border-blue-100">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="bg-gray-900 text-gray-100 rounded-2xl overflow-x-auto p-4 sm:p-6 my-5 font-mono text-xs border border-gray-800 shadow-inner">
              {children}
            </pre>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-blue-600 bg-blue-50/60 p-4 rounded-r-2xl my-4 text-sm text-gray-700 italic">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-6 border border-gray-200 rounded-2xl shadow-sm">
              <table className="min-w-full divide-y divide-gray-200 text-left text-xs sm:text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-gray-100/80 font-bold text-gray-900">{children}</thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-gray-100 bg-white">{children}</tbody>
          ),
          tr: ({ children }) => <tr className="hover:bg-gray-50/50 transition-colors">{children}</tr>,
          th: ({ children }) => <th className="px-4 py-3 font-bold text-gray-900">{children}</th>,
          td: ({ children }) => <td className="px-4 py-3 text-gray-700">{children}</td>,
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-[#0047AB] font-semibold underline underline-offset-2 hover:text-blue-800 transition-colors"
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {children}
            </a>
          ),
          hr: () => <hr className="my-8 border-gray-200" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
