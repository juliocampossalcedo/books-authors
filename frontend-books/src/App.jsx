import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BookList from './components/BookList';
import SearchBar from './components/SearchBar';
import {
  fetchLibraryData,
  selectBooksWithAuthors,
  setSearchTerm,
} from './features/library/librarySlice';
import './App.css';

export default function App() {
  const dispatch = useDispatch();
  const books = useSelector(selectBooksWithAuthors);
  const { status, error, searchTerm } = useSelector((state) => state.library);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchLibraryData());
    }
  }, [dispatch, status]);

  return (
    <main className="page">
      <div className="container">
        <header className="hero">
          <h1 className="hero-title">Best sellers all times</h1>
          <SearchBar
            value={searchTerm}
            onChange={(value) => dispatch(setSearchTerm(value))}
          />
        </header>

        {status === 'loading' && (
          <p className="status-message">Cargando libros...</p>
        )}

        {status === 'failed' && (
          <p className="status-message error-message">{error}</p>
        )}

        {status === 'succeeded' && <BookList books={books} />}
      </div>
    </main>
  );
}