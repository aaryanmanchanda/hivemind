// src/components/MarkdownPreview.jsx
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const MarkdownPreview = ({ selectedNote }) => {
  return (
    <div className="panel" style={{ flex: 2, overflowY: 'auto', padding: 8 }}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {selectedNote?.content || ''}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownPreview;
