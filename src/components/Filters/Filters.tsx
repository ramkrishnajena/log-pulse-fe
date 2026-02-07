import type { IFiltersProps } from "../../common/components/filter.interface";

export default function Filters({ level, onLevelChange }: IFiltersProps) {
  return (
    <select value={level} onChange={(e) => onLevelChange(e.target.value)}>
      <option value="">All Levels</option>
      <option value="error">Error</option>
      <option value="warn">Warn</option>
      <option value="info">Info</option>
    </select>
  );
}
