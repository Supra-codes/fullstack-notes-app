import React, { useState } from 'react';

const NoteForm = ({ onNoteAdded }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('#2e4057'); // Default dark slate color

  // Pre-defined color palette matching the sleek dashboard look
  const colors = [
    { name: 'Blue', value: '#2e4057' },
    { name: 'Teal', value: '#048a81' },
    { name: 'Green', value: '#06d6a0' },
    { name: 'Coral', value: '#e07a5f' },
    { name: 'Purple', value: '#54478c' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) {
      alert('Please fill out both Title and Content!');
      return;
    }

    const newNote = { title, content, color };

    fetch('http://localhost:80/quicknotes-api/api.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newNote),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.id) {
          onNoteAdded(); // Refresh notes list
          setTitle('');
          setContent('');
        } else {
          alert('Error saving note.');
        }
      })
      .catch((err) => console.error('Error posting data:', err));
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>Create New Note</h2>
      <input
        type="text"
        placeholder="Note Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength="50"
      />
      <textarea
        placeholder="Write note contents here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="4"
      ></textarea>

      <div className="color-picker-section">
        <label>Select Card Color: </label>
        <div className="color-options">
          {colors.map((c) => (
            <button
              key={c.value}
              type="button"
              className={`color-dot ${color === c.value ? 'active' : ''}`}
              style={{ backgroundColor: c.value }}
              onClick={() => setColor(c.value)}
              title={c.name}
            />
          ))}
        </div>
      </div>

      <button type="submit" className="submit-btn">Add Note to Board</button>
    </form>
  );
};

export default NoteForm;