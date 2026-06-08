import React from 'react';

const NoteCard = ({ note, onDelete }) => {
  return (
    <div className="note-card" style={{ backgroundColor: note.color }}>
      <div className="note-header">
        <h3>{note.title}</h3>
        <button className="delete-btn" onClick={() => onDelete(note.id)}>×</button>
      </div>
      <div className="note-content">
        <p>{note.content}</p>
      </div>
    </div>
  );
};

export default NoteCard;