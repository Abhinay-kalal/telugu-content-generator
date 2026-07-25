import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '../../services/exportService';

interface MarkdownViewerProps {
  content: string;
  className?: string;
}

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ content, className = '' }) => {
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const handleCopyCode = async (codeText: string) => {
    await copyToClipboard(codeText);
    setCopiedCode(codeText);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className={`prose prose-invert max-w-none text-[#E5E7EB] text-sm leading-relaxed ${className}`}>
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h1 className="text-xl font-bold text-white border-b border-[#27272A] pb-2 mt-4 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-base font-semibold text-[#A855F7] mt-4 mb-2">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-sm font-semibold text-emerald-400 mt-3 mb-1">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="my-2 text-[#D1D5DB]">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-5 my-2 space-y-1 text-[#D1D5DB]">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-5 my-2 space-y-1 text-[#D1D5DB]">{children}</ol>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#7C3AED] bg-[#1F2937]/50 pl-4 py-2 my-3 rounded-r-lg text-gray-300 italic">
              {children}
            </blockquote>
          ),
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const codeString = String(children).replace(/\n$/, '');

            if (match) {
              return (
                <div className="relative group my-3 rounded-xl overflow-hidden border border-[#27272A] bg-[#09090B]">
                  <div className="flex items-center justify-between px-4 py-1.5 bg-[#111827] border-b border-[#27272A] text-xs text-[#9CA3AF]">
                    <span>{match[1].toUpperCase()}</span>
                    <button
                      onClick={() => handleCopyCode(codeString)}
                      className="flex items-center gap-1 hover:text-white transition-colors"
                    >
                      {copiedCode === codeString ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#10B981]" />
                          <span className="text-[#10B981]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto text-xs font-mono text-[#A855F7] leading-relaxed">
                    <code>{children}</code>
                  </pre>
                </div>
              );
            }
            return (
              <code className="bg-[#1F2937] text-[#A855F7] px-1.5 py-0.5 rounded text-xs font-mono" {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
