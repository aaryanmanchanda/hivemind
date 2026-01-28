// src/components/NotesList.jsx
import React from 'react';

const NotesList = ({ notes, selectedNoteId, onSelect }) => {
  return (
    <div className="panel notes-list" style={{ flex: 1, padding: 8 }}>
      <button
        className="button-primary"
        style={{ marginBottom: 8 }}
        onClick={() => onSelect(null)}
      >
        + New Note
      </button>

      {notes.length === 0 && <div>No notes found.</div>}

      {notes.map((note) => {
        const isActive = selectedNoteId === note.id;
        return (
          <div
            key={note.id}
            onClick={() => onSelect(note.id)}
            className={`notes-list-item${isActive ? ' active' : ''}`}
          >
            {note.title || 'Untitled'}
          </div>
        );
      })}
    </div>
  );
};

export default NotesList;
