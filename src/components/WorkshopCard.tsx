import { Link } from "react-router-dom";
import { Workshop } from "../interfaces/Workshop";

interface Props {
  workshop: Workshop;
  onDelete: (id: string) => void;
  rotate?: boolean;
}

const categoryTone: Record<string, string> = {
  Yazılım: "border-teal text-teal",
  Sanat: "border-clay text-clay",
  Yemek: "border-mustard text-mustard",
  Müzik: "border-teal text-teal",
  Fotoğrafçılık: "border-clay text-clay",
  Girişimcilik: "border-mustard text-mustard",
};

const formatter = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "long",
});

export function WorkshopCard({ workshop, onDelete, rotate = false }: Props) {
  const tone = categoryTone[workshop.category] ?? "border-teal text-teal";

  return (
    <div
      className={`relative bg-paper rounded-sm shadow-pin p-5 pt-6 pin-dot ${
        rotate ? "rotate-[-1.2deg] hover:rotate-0" : ""
      } transition-transform`}
    >
      <span
        className={`inline-block text-[11px] uppercase tracking-wider font-semibold border rounded-full px-2 py-0.5 mb-3 ${tone}`}
      >
        {workshop.category}
      </span>

      <h3 className="font-display font-semibold text-ink text-lg leading-snug mb-1">
        {workshop.title}
      </h3>

      <p className="text-xs text-ink/60 mb-3">
        {workshop.instructor} · {formatter.format(new Date(workshop.date))} ·{" "}
        {workshop.location}
      </p>

      <p className="text-sm text-ink/80 leading-relaxed mb-4 line-clamp-3">
        {workshop.description}
      </p>

      <div className="flex items-center justify-between">
        <Link
          to={`/workshops/${workshop.id}`}
          className="text-sm font-medium text-ink underline decoration-mustard decoration-2 underline-offset-4 hover:decoration-clay"
        >
          Detayları gör
        </Link>
        <button
          onClick={() => onDelete(workshop.id)}
          aria-label={`${workshop.title} atölyesini sil`}
          className="text-xs text-ink/40 hover:text-clay transition-colors"
        >
          Sil
        </button>
      </div>
    </div>
  );
}
