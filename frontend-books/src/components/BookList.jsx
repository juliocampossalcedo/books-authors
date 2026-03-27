import BookCard from './BookCard';

export default function BookList({ books }) {
  if (books.length === 0) {
    return <p className="empty-state">No se encontraron libros</p>;
  }

  return (
    <section className="books-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}