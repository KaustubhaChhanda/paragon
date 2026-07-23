"use client";

import React from "react";
import Link from "next/link";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Parse paragraphs, lists, bold text, and clickable links
  const renderFormattedText = (text: string) => {
    // Regex patterns
    const lines = text.split("\n");

    return lines.map((line, lineIdx) => {
      if (!line.trim()) {
        return <div key={lineIdx} className="h-2" />;
      }

      // Bullet list item
      const isBullet = line.trim().startsWith("- ") || line.trim().startsWith("* ");
      const cleanLine = isBullet ? line.trim().substring(2) : line;

      // Parse bold text and markdown links within line
      const parts = parseInlineMarkdown(cleanLine);

      if (isBullet) {
        return (
          <div key={lineIdx} className="flex items-start gap-2 ml-2 my-1">
            <span className="text-slate-400 font-bold select-none">&bull;</span>
            <span className="leading-relaxed">{parts}</span>
          </div>
        );
      }

      return (
        <p key={lineIdx} className="leading-relaxed my-1">
          {parts}
        </p>
      );
    });
  };

  const parseInlineMarkdown = (text: string) => {
    // Split by Markdown links [text](url) and **bold**
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const boldRegex = /\*\*([^*]+)\*\*/g;

    const elements: React.ReactNode[] = [];
    let lastIndex = 0;

    // First pass: replace links
    const matches: { index: number; length: number; node: React.ReactNode }[] = [];

    let match;
    while ((match = linkRegex.exec(text)) !== null) {
      const [fullMatch, linkText, url] = match;
      const isInternal = url.startsWith("/");

      matches.push({
        index: match.index,
        length: fullMatch.length,
        node: isInternal ? (
          <Link
            key={`link-${match.index}`}
            href={url}
            className="text-blue-600 font-semibold underline hover:text-blue-800 transition-colors"
          >
            {linkText}
          </Link>
        ) : (
          <a
            key={`link-${match.index}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-semibold underline hover:text-blue-800 transition-colors"
          >
            {linkText}
          </a>
        ),
      });
    }

    // Process text with links and bolding
    if (matches.length === 0) {
      return parseBoldText(text);
    }

    matches.forEach((m) => {
      if (m.index > lastIndex) {
        elements.push(parseBoldText(text.substring(lastIndex, m.index)));
      }
      elements.push(m.node);
      lastIndex = m.index + m.length;
    });

    if (lastIndex < text.length) {
      elements.push(parseBoldText(text.substring(lastIndex)));
    }

    return elements;
  };

  const parseBoldText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-bold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return <div className="text-xs sm:text-sm">{renderFormattedText(content)}</div>;
}
