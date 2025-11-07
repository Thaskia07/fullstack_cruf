const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const booksRouter= require('./routes/books');

dotenv.config();
const app=express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/books', booksRouter);

app.get('/', (req,res)=>{
    res.send('Fullstack demo backend is running');
})

app.listen(PORT,()=>{
console.log(`Server running on http://localhost:${PORT}`);
});