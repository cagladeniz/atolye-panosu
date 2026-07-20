import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWorkshops } from "../hooks/useWorkshops";
import { WorkshopCard } from "../components/WorkshopCard";
import { FilterBar } from "../components/FilterBar";
import { EmptyState } from "../components/EmptyState";
import { WorkshopCategory } from "../interfaces/Workshop";

export function WorkshopListPage() {
  const { workshops, deleteWorkshop } = useWorkshops();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<WorkshopCategory | "Tümü">("Tümü");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return workshops.filter((w) => {
      const matchesCategory = category === "Tümü" || w.category === category;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        query === "" ||
        w.title.toLowerCase().includes(query) ||
        w.instructor.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [workshops, search, category]);

  return (
    <main className="board-texture min-h-[calc(100vh-73px)]">
      <div className="max-w-5xl mx-auto px-6 pt-12 pb-24">
        <h1 className="font-display font-semibold text-paper text-3xl mb-2">
          Tüm Atölyeler
        </h1>
        <p className="text-paper/50 mb-8">
          {workshops.length} atölye panoda asılı. Alana veya isme göre filtrele.
        </p>

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          activeCategory={category}
          onCategoryChange={setCategory}
        />

        {filtered.length === 0 ? (
          <EmptyState
            message="Aramanla eşleşen bir atölye bulunamadı."
            actionLabel="Yeni Atölye Ekle"
            onAction={() => navigate("/ekle")}
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((w, i) => (
              <WorkshopCard
                key={w.id}
                workshop={w}
                onDelete={deleteWorkshop}
                rotate={i % 2 === 0}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
