import { WorkshopCategory, WORKSHOP_CATEGORIES } from "../interfaces/Workshop";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  activeCategory: WorkshopCategory | "Tümü";
  onCategoryChange: (category: WorkshopCategory | "Tümü") => void;
}

export function FilterBar({
  search,
  onSearchChange,
  activeCategory,
  onCategoryChange,
}: Props) {
  const categories: (WorkshopCategory | "Tümü")[] = ["Tümü", ...WORKSHOP_CATEGORIES];

  return (
    <div className="flex flex-col gap-4 mb-8">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Atölye veya eğitmen ara..."
        className="w-full bg-inkLight border border-line rounded-lg px-4 py-2.5 text-paper placeholder:text-paper/40 focus:border-mustard outline-none"
      />
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
              activeCategory === cat
                ? "bg-mustard border-mustard text-ink font-medium"
                : "border-line text-paper/70 hover:border-paper/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
