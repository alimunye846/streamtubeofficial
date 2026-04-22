export function CategoryPills({
  categories,
  active = 'All',
  onSelect,
}: {
  categories: string[];
  active?: string;
  onSelect?: (category: string) => void;
}) {
  return (
    <div className="pills">
      {categories.map((category) => (
        <button key={category} className={`pill ${active === category ? 'active' : ''}`} onClick={() => onSelect?.(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}
