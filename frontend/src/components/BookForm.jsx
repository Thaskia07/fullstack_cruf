import React, { useEffect, useState } from 'react';

export default function BookForm({ API, onSaved, editing, setEditing }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '');
      setAuthor(editing.author || '');
      setYear(editing.published_year || '');
    } else {
      setTitle('');
      setAuthor('');
      setYear('');
    }
  }, [editing]);

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = { title, author, published_year: year ? Number(year) : null };

    if (editing) {
      await fetch(`${API}/books/${editing.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setEditing(null);
    } else {
      await fetch(`${API}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    onSaved();
    setTitle('');
    setAuthor('');
    setYear('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editing ? 'Edit Book' : 'Add Book'}</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />
      <input
        placeholder="Published Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        required
      />
      <button type="submit">{editing ? 'Update' : 'Create'}</button>
      {editing && (
        <button type="button" onClick={() => setEditing(null)}>
          Cancel
        </button>
      )}
    </form>
  );
}
