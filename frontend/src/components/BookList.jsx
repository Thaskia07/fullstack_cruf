import React from 'react';

export default function BookList({ books, onEdit, onDelete, API }) {
  if (!Array.isArray(books)) {
    return <p>Data buku tidak tersedia atau format salah.</p>;
  }

  async function handleDelete(id) {
    if (!confirm('Hapus buku ini?')) return;
await fetch(`${API}/books/${id}`, { method: 'DELETE' });
    onDelete();
  }

  return (
    <div>
      <h2>Book List</h2>
      {books.length === 0 ? (
        <p>Tidak ada data buku.</p>
      ) : (
        <table>
          <thead>
            <tr><th>ID</th><th>Title</th><th>Author</th><th>Year</th><th>Aksi</th></tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.published_year}</td>
                <td>
                  <button onClick={() => onEdit(b)}>Edit</button>
                  <button onClick={() => handleDelete(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}



