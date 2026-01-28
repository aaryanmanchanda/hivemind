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
  draftContent,
  setDraftContent,
}) => {
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title || '');
      setDraftContent(selectedNote.content || '');
    } else {
      setTitle('');
      setDraftContent('');
    }
  }, [selectedNote, setDraftContent]);

  const handleSave = async () => {
    if (selectedNoteId) {
      const res = await client.put(`/notes/${selectedNoteId}`, {
        title,
        content: draftContent,
      });
      const updated = res.data;
      setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
    } else {
      const res = await client.post('/notes', { title, content: draftContent });
      const created = res.data;
      setNotes((prev) => [...prev, created]);
      setSelectedNoteId(created.id);
    }
    onNotesUpdated();
  };

  const handleDelete = async () => {
    const deletedId = selectedNoteId;
    await client.delete(`/notes/${deletedId}`);
    setNotes((prev) => prev.filter((n) => n.id !== deletedId));
    setSelectedNoteId(null);
    setDraftContent('');
    onNotesUpdated();
  };

  return (
    <div
      className="panel"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: 8,
      }}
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
        value={draftContent}
        onChange={(e) => setDraftContent(e.target.value)}
        style={{
          flex: 1,
          resize: 'none',
          height: '100%',
          marginBottom: 8,
        }}
      />

      <div style={{ display: 'flex', gap: 8 }}>
        <button className="button-primary" onClick={handleSave}>
          Save
        </button>

        {selectedNote && (
          <button className="delete-button" onClick={handleDelete}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default NoteEditor;
