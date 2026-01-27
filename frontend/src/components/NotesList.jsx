// src/components/NotesList.jsx
import React from 'react';

const NotesList = ({ notes, selectedNoteId, onSelect }) => {
  return (
    <div className="panel" style={{ flex: 1, overflowY: 'auto', padding: 8 }}>
      <button
        className="button-primary"
        style={{ marginBottom: 8 }}
        onClick={() => onSelect(null)}
      >
        + New Note
      </button>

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
