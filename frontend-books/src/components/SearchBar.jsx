export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="write something to search..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}