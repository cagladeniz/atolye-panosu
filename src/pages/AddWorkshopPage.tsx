import { useNavigate } from "react-router-dom";
import { useWorkshops } from "../hooks/useWorkshops";
import { WorkshopForm } from "../components/WorkshopForm";

export function AddWorkshopPage() {
  const { addWorkshop } = useWorkshops();
  const navigate = useNavigate();

  return (
    <main className="board-texture min-h-[calc(100vh-73px)]">
      <div className="max-w-xl mx-auto px-6 pt-12 pb-24">
        <h1 className="font-display font-semibold text-paper text-3xl mb-2">
          Panoya Atölye Ekle
        </h1>
        <p className="text-paper/50 mb-8">
          Bilgileri gir, atölyen anında panoda görünsün.
        </p>

        <WorkshopForm
          submitLabel="Panoya As"
          onCancel={() => navigate(-1)}
          onSubmit={(data) => {
            const created = addWorkshop(data);
            navigate(`/workshops/${created.id}`);
          }}
        />
      </div>
    </main>
  );
}
