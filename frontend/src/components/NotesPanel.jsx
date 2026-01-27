// src/components/NotesPanel.jsx
import React, { useEffect, useState } from 'react';
import client from '../api/client';
import NotesList from './NotesList';
import NoteEditor from './NoteEditor';
import MarkdownPreview from './MarkdownPreview';
import GraphView from './GraphView';

const NotesPanel = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await client.get('/notes');
        setNotes(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchNotes();
  }, []);

  const selectedNote = notes.find((n) => n.id === selectedNoteId);

  const handleNotesUpdated = () => {
    setRefreshTrigger((v) => v + 1);
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        height: '100%',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <NotesList
        notes={notes}
        selectedNoteId={selectedNoteId}
        onSelect={setSelectedNoteId}
      />

      <NoteEditor
        selectedNote={selectedNote}
        notes={notes}
        setNotes={setNotes}
        selectedNoteId={selectedNoteId}
        setSelectedNoteId={setSelectedNoteId}
        onNotesUpdated={handleNotesUpdated}
      />

      <MarkdownPreview selectedNote={selectedNote} />

      <div
        className="panel"
        style={{ flex: 3, padding: 0, height: '100%', minWidth: '420px' }}
      >
        <GraphView
          onSelectNode={setSelectedNoteId}
          refreshTrigger={refreshTrigger}
        />
      </div>
    </div>
  );
};

export default NotesPanel;
