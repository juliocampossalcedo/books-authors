import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:3000';

export const fetchLibraryData = createAsyncThunk(
  'library/fetchLibraryData',
  async (_, thunkAPI) => {
    try {
      const [booksResponse, authorsResponse] = await Promise.all([
        fetch(`${API_URL}/books`),
        fetch(`${API_URL}/authors`),
      ]);

      if (!booksResponse.ok || !authorsResponse.ok) {
        throw new Error('Error al obtener datos del servidor');
      }

      const books = await booksResponse.json();
      const authors = await authorsResponse.json();

      return { books, authors };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  books: [],
  authors: [],
  searchTerm: '',
  status: 'idle',
  error: null,
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLibraryData.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchLibraryData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.books = action.payload.books;
        state.authors = action.payload.authors;
      })
      .addCase(fetchLibraryData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Ocurrió un error';
      });
  },
});

export const { setSearchTerm } = librarySlice.actions;

export const selectBooksWithAuthors = (state) => {
  const { books, authors, searchTerm } = state.library;

  return books
    .map((book) => {
      const authorFound = authors.find((author) => author.id === book.autor_id);

      return {
        id: book.id,
        titulo: book.titulo,
        descripcion: book.descripcion,
        autor_id: book.autor_id,
        authorName: authorFound ? authorFound.nombres : 'Autor no encontrado',
      };
    })
    .filter((book) => {
      const text = `${book.titulo} ${book.descripcion} ${book.authorName}`.toLowerCase();
      return text.includes(searchTerm.toLowerCase());
    });
};

export default librarySlice.reducer;