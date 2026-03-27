const express = require('express');
const cors = require('cors');
const app = express();

const bookRoutes = require('./routes/book.routes');
const authorRoutes = require('./routes/author.routes');

app.use(cors());
app.use(express.json());

app.use('/books', bookRoutes);
app.use('/authors', authorRoutes);

app.listen(3000, () => {
    console.log('Servidor corriendo en 3000');
})

