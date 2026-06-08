import React, { useState, useEffect } from 'react';
import NoteForm from './NoteForm';
import NoteCard from './NoteCard';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const API_URL = 'http://localhost:80/quicknotes-api/api.php';

  // Fetch all notes from database
  const fetchNotes = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setNotes(data);
        }
      })
      .catch((err) => console.error('Error fetching data:', err));
  };

  // Run on mount
  useEffect(() => {
    fetchNotes();
  }, []);

  // Handle deletion of a note
  const handleDeleteNote = (id) => {
    fetch(`${API_URL}?id=${id}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then(() => {
        fetchNotes(); // Reload layout cleanly on success
      })
      .catch((err) => console.error('Error deleting note:', err));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📌 QuickNotes Board</h1>
        <p className="subtitle">INTERNBOOT Full Stack Web Dev Project</p>
      </header>

      <main className="app-content">
        <section className="form-container">
          <NoteForm onNoteAdded={fetchNotes} />
        </section>

        <section className="notes-display-section">
          <h2>Your Sticky Notes</h2>
          {notes.length === 0 ? (
            <p className="no-notes">No notes available. Start creating some above!</p>
          ) : (
            <div className="notes-grid">
              {notes.map((note) => (
                <NoteCard key={note.id} note={note} onDelete={handleDeleteNote} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;