import { Link } from "react-router-dom";
import { useWorkshops } from "../hooks/useWorkshops";
import { WorkshopCard } from "../components/WorkshopCard";

export function HomePage() {
  const { workshops, deleteWorkshop } = useWorkshops();
  const featured = workshops.slice(0, 3);

  return (
    <main className="board-texture min-h-[calc(100vh-73px)]">
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <p className="font-display text-mustard text-sm tracking-[0.2em] uppercase mb-4">
          Alan tanımıyor, sadece ilgi tanıyor
        </p>
        <h1 className="font-display font-semibold text-paper text-4xl sm:text-5xl leading-tight max-w-2xl mb-6">
          Yazılımdan seramiğe, mutfaktan sahneye — bulunduğun şehirdeki
          atölyeler tek panoda.
        </h1>
        <p className="text-paper/60 max-w-xl mb-8 leading-relaxed">
          Atölye Panosu, farklı disiplinlerden eğitmenlerin düzenlediği
          uygulamalı atölyeleri bir araya getirir. Katıl, düzenle, keşfet.
        </p>
        <div className="flex gap-3">
          <Link
            to="/workshops"
            className="bg-mustard text-ink font-medium px-5 py-2.5 rounded-full hover:brightness-95 transition"
          >
            Atölyeleri Keşfet
          </Link>
          <Link
            to="/ekle"
            className="border border-line text-paper px-5 py-2.5 rounded-full hover:border-paper/40 transition"
          >
            Atölye Ekle
          </Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-display font-semibold text-paper text-xl">
            Panoya yeni asılanlar
          </h2>
          <Link to="/workshops" className="text-sm text-paper/50 hover:text-paper">
            tümünü gör →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((w, i) => (
            <WorkshopCard
              key={w.id}
              workshop={w}
              onDelete={deleteWorkshop}
              rotate={i % 2 === 0}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
