// src/components/NotesPanel.jsx
import React, { useEffect, useState } from 'react';
import client from '../api/client';
import NotesList from './NotesList';
import NoteEditor from './NoteEditor';
import MarkdownPreview from './MarkdownPreview';
import GraphView from './GraphView';
import Split from 'react-split';

const NotesPanel = ({ searchQuery, themeKey }) => {
  const [notes, setNotes] = useState([]);
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [draftContent, setDraftContent] = useState('');

  useEffect(() => {
    const fetchNotes = async () => {
      const res = await client.get('/notes');
      setNotes(res.data || []);
    };
    fetchNotes();
  }, []);

  const selectedNote = notes.find((n) => n.id === selectedNoteId);

  useEffect(() => {
    if (selectedNote) {
      setDraftContent(selectedNote.content || '');
    } else {
      setDraftContent('');
    }
  }, [selectedNoteId]);

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const triggerRefresh = () => setRefreshTrigger((v) => v + 1);

  const handleSelectByTitle = (title) => {
    const found = notes.find((n) => n.title === title);
    if (found) setSelectedNoteId(found.id);
  };

  return (
    <Split
      className="split-layout"
      sizes={[15, 25, 25, 35]}
      minSize={120}
      gutterSize={6}
      direction="horizontal"
    >
      <div className="panel">
        <NotesList
          notes={filteredNotes}
          selectedNoteId={selectedNoteId}
          onSelect={setSelectedNoteId}
        />
      </div>

      <div className="panel">
        <NoteEditor
          selectedNote={selectedNote}
          notes={notes}
          setNotes={setNotes}
          selectedNoteId={selectedNoteId}
          setSelectedNoteId={setSelectedNoteId}
          onNotesUpdated={triggerRefresh}
          draftContent={draftContent}
          setDraftContent={setDraftContent}
        />
      </div>

      <div className="panel">
        <MarkdownPreview
          content={draftContent}
          onSelectNoteByTitle={handleSelectByTitle}
        />
      </div>

      <div className="panel">
        <GraphView
          onSelectNode={setSelectedNoteId}
          refreshTrigger={refreshTrigger}
          themeKey={themeKey}
        />
      </div>
    </Split>
  );
};

export default NotesPanel;
