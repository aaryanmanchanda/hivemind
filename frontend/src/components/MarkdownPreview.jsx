// src/components/MarkdownPreview.jsx
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function transformWikilinks(text) {
  return text.replace(/\[\[([^\]]+)\]\]/g, (_, title) => {
    const safe = title.trim();
    return `[${safe}](hivemind://${encodeURIComponent(safe)})`;
  });
}

const MarkdownPreview = ({ content, onSelectNoteByTitle }) => {
  const processed = transformWikilinks(content || '');

  return (
    <div
      className="panel markdown-preview"
      style={{ height: '100%', overflowY: 'auto', padding: 8 }}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ children, href }) => {
            if (href && href.startsWith('hivemind://')) {
              const title = decodeURIComponent(href.replace('hivemind://', ''));
              return (
                <span
                  className="obsidian-link"
                  onClick={() => onSelectNoteByTitle(title)}
                >
                  {children}
                </span>
              );
            }

            return (
              <a href={href} target="_blank" rel="noreferrer">
                {children}
              </a>
            );
          },
        }}
      >
        {processed}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownPreview;
