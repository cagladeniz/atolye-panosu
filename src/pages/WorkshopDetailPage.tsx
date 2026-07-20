import { Link, useNavigate, useParams } from "react-router-dom";
import { useWorkshops } from "../hooks/useWorkshops";

const formatter = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

export function WorkshopDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getWorkshop, deleteWorkshop } = useWorkshops();
  const navigate = useNavigate();
  const workshop = id ? getWorkshop(id) : undefined;

  if (!workshop) {
    return (
      <main className="board-texture min-h-[calc(100vh-73px)]">
        <div className="max-w-2xl mx-auto px-6 pt-24 text-center">
          <p className="text-paper/60 mb-4">
            Bu atölye artık panoda değil ya da hiç asılmamış.
          </p>
          <Link to="/workshops" className="text-mustard underline underline-offset-4">
            Tüm atölyelere dön
          </Link>
        </div>
      </main>
    );
  }

  const handleDelete = () => {
    deleteWorkshop(workshop.id);
    navigate("/workshops");
  };

  return (
    <main className="board-texture min-h-[calc(100vh-73px)]">
      <div className="max-w-2xl mx-auto px-6 pt-12 pb-24">
        <Link
          to="/workshops"
          className="text-sm text-paper/50 hover:text-paper mb-6 inline-block"
        >
          ← Tüm atölyeler
        </Link>

        <div className="relative bg-paper rounded-sm shadow-pin p-8 pt-9 pin-dot">
          <span className="inline-block text-[11px] uppercase tracking-wider font-semibold border border-teal text-teal rounded-full px-2 py-0.5 mb-4">
            {workshop.category}
          </span>

          <h1 className="font-display font-semibold text-ink text-3xl mb-3 leading-snug">
            {workshop.title}
          </h1>

          <dl className="grid grid-cols-2 gap-y-2 text-sm text-ink/70 mb-6">
            <dt className="font-medium text-ink/50">Eğitmen</dt>
            <dd>{workshop.instructor}</dd>
            <dt className="font-medium text-ink/50">Tarih</dt>
            <dd>{formatter.format(new Date(workshop.date))}</dd>
            <dt className="font-medium text-ink/50">Konum</dt>
            <dd>{workshop.location}</dd>
          </dl>

          <p className="text-ink/80 leading-relaxed mb-8">
            {workshop.description}
          </p>

          <div className="flex gap-3">
            <Link
              to={`/workshops/${workshop.id}/duzenle`}
              className="text-sm text-ink border border-ink/30 px-4 py-2 rounded-full hover:bg-ink hover:text-paper transition-colors"
            >
              Düzenle
            </Link>
            <button
              onClick={handleDelete}
              className="text-sm text-clay border border-clay/40 px-4 py-2 rounded-full hover:bg-clay hover:text-paper transition-colors"
            >
              Bu atölyeyi panodan kaldır
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
