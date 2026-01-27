// src/components/NoteEditor.jsx
import React, { useEffect, useState } from 'react';
import client from '../api/client';

const NoteEditor = ({
  selectedNote,
  notes,
  setNotes,
  selectedNoteId,
  setSelectedNoteId,
  onNotesUpdated,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title || '');
      setContent(selectedNote.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [selectedNote]);

  const handleSave = async () => {
    try {
      if (selectedNoteId) {
        const res = await client.put(`/notes/${selectedNoteId}`, {
          title,
          content,
        });

        const updated = res.data;

        setNotes((prev) =>
          prev.map((n) => (n.id === updated.id ? updated : n))
        );
      } else {
        const res = await client.post('/notes', { title, content });
        const created = res.data;

        setNotes((prev) => [...prev, created]);
        setSelectedNoteId(created.id);
      }

      onNotesUpdated();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="panel"
      style={{ flex: 2, display: 'flex', flexDirection: 'column', padding: 8 }}
    >
      <input
        className="input"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginBottom: 8 }}
      />

      <textarea
        className="input"
        placeholder="Write markdown..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ flex: 1, resize: 'none', marginBottom: 8 }}
      />

      <button className="button-primary" onClick={handleSave}>
        Save
      </button>
    </div>
  );
};

export default NoteEditor;
