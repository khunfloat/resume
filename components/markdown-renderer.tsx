"use client";

import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

// styles
import "highlight.js/styles/github.css";

interface MarkdownRendererProps {
  children: string;
}

export default function MarkdownRenderer({ children }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, rehypeHighlight]}
      components={{
        /**
         * Inline & block code
         */
        code({ className, children, ...props }) {
          return (
            <pre className="my-3 overflow-x-auto rounded-md bg-card p-3">
              <code className={className} {...props}>
                {children}
              </code>
            </pre>
          );
        },

        /**
         * Paragraph
         */
        p({ children }) {
          return (
            <p className="mb-2 whitespace-pre-line leading-relaxed">
              {children}
            </p>
          );
        },

        /**
         * Blockquote
         */
        blockquote({ children }) {
          return (
            <blockquote className="my-3 border-l-4 border-muted pl-4 italic text-muted-foreground">
              {children}
            </blockquote>
          );
        },

        /**
         * Links
         */
        a({ href, children }) {
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 underline underline-offset-2"
            >
              {children}
            </a>
          );
        },

        /**
         * Tables
         */
        table({ children }) {
          return (
            <div className="my-4 overflow-x-auto">
              <table className="w-full border-collapse border border-border">
                {children}
              </table>
            </div>
          );
        },
        th({ children }) {
          return (
            <th className="border border-border bg-muted px-2 py-1 text-left">
              {children}
            </th>
          );
        },
        td({ children }) {
          return (
            <td className="border border-border px-2 py-1 align-top">
              {children}
            </td>
          );
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
