import React, { useEffect, useState } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';

const API = import.meta.env.VITE_API_URL ||
'http://localhost:5000';

export default function App(){
    const [books,setBooks] = useState([]);
    const [editing,setEditing] = useState(null);

    async function fetchBooks() {
        try{
        const res = await fetch(`${API}/books`);
            const data =await res.json();
            setBooks(Array.isArray(data) ? data :[]);
        } catch (err){
            console.error('Error fetching books:', err);
            setBooks([]);
        }    
    }
    useEffect(()=> {fetchBooks()},[]);

    return(
        <div className="container">
            <h1>Books CRUD (FULLSTACK CRUD)</h1>
            <BookForm API={API} onSaved={fetchBooks} editing={editing} setEditing={setEditing}/>
            <BookList books={books} onEdit={setEditing} onDeleted={fetchBooks} API={API}/>
        </div>
    );
}