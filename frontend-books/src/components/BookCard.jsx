import { useState } from 'react';

export default function BookCard({ book }) {
  const [expanded, setExpanded] = useState(false);

  const shortDescription =
    book.descripcion.length > 220
      ? `${book.descripcion.slice(0, 220)}...`
      : book.descripcion;

  return (
    <article className="book-card">
      <div className="book-card__top">
        <div>
          <h2 className="book-title">{book.titulo}</h2>
          <h3 className="book-author">{book.authorName}</h3>
        </div>
        <span className="author-badge">AUTHORID: {book.autor_id}</span>
      </div>

      <p className="book-description">
        {expanded ? book.descripcion : shortDescription}
      </p>

      <div className="book-card__actions">
        <button
          className="show-book-button"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? 'HIDE BOOK' : 'SHOW BOOK'}
        </button>
      </div>
    </article>
  );
}