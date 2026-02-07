import type { ISearchBarProps } from "../../common/components/searchbar.interface";

export default function SearchBar({
  value,
  onChange,
  onSearch,
}: ISearchBarProps) {
  return (
    <div style={{ marginBottom: 12 }}>
      <input
        placeholder="Search Query..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}
