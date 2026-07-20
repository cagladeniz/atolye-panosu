import { Link, useNavigate, useParams } from "react-router-dom";
import { useWorkshops } from "../hooks/useWorkshops";
import { WorkshopForm } from "../components/WorkshopForm";

export function EditWorkshopPage() {
  const { id } = useParams<{ id: string }>();
  const { getWorkshop, updateWorkshop } = useWorkshops();
  const navigate = useNavigate();
  const workshop = id ? getWorkshop(id) : undefined;

  if (!workshop) {
    return (
      <main className="board-texture min-h-[calc(100vh-73px)]">
        <div className="max-w-2xl mx-auto px-6 pt-24 text-center">
          <p className="text-paper/60 mb-4">
            Düzenlenecek atölye bulunamadı.
          </p>
          <Link to="/workshops" className="text-mustard underline underline-offset-4">
            Tüm atölyelere dön
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="board-texture min-h-[calc(100vh-73px)]">
      <div className="max-w-xl mx-auto px-6 pt-12 pb-24">
        <h1 className="font-display font-semibold text-paper text-3xl mb-2">
          Atölyeyi Düzenle
        </h1>
        <p className="text-paper/50 mb-8">
          Bilgileri güncelle, değişiklikler anında panoya yansısın.
        </p>

        <WorkshopForm
          initial={workshop}
          submitLabel="Değişiklikleri Kaydet"
          onCancel={() => navigate(`/workshops/${workshop.id}`)}
          onSubmit={(data) => {
            updateWorkshop(workshop.id, data);
            navigate(`/workshops/${workshop.id}`);
          }}
        />
      </div>
    </main>
  );
}
