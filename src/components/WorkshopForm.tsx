import { FormEvent, useState } from "react";
import { WORKSHOP_CATEGORIES, Workshop, WorkshopCategory } from "../interfaces/Workshop";

const inputClass =
  "w-full bg-inkLight border border-line rounded-lg px-4 py-2.5 text-paper placeholder:text-paper/40 focus:border-mustard outline-none";

const labelClass = "block text-sm font-medium text-paper/70 mb-1.5";

interface Props {
  initial?: Omit<Workshop, "id">;
  submitLabel: string;
  onSubmit: (data: Omit<Workshop, "id">) => void;
  onCancel: () => void;
}

const emptyValues: Omit<Workshop, "id"> = {
  title: "",
  category: "Yazılım",
  instructor: "",
  date: "",
  location: "",
  description: "",
};

export function WorkshopForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? emptyValues.title);
  const [category, setCategory] = useState<WorkshopCategory>(
    initial?.category ?? emptyValues.category
  );
  const [instructor, setInstructor] = useState(
    initial?.instructor ?? emptyValues.instructor
  );
  const [date, setDate] = useState(initial?.date ?? emptyValues.date);
  const [location, setLocation] = useState(
    initial?.location ?? emptyValues.location
  );
  const [description, setDescription] = useState(
    initial?.description ?? emptyValues.description
  );
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !instructor.trim() || !date || !location.trim()) {
      setError("Lütfen zorunlu alanları doldur.");
      return;
    }
    onSubmit({
      title: title.trim(),
      category,
      instructor: instructor.trim(),
      date,
      location: location.trim(),
      description: description.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>Atölye başlığı *</label>
        <input
          className={inputClass}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Örn. Sıfırdan React ile Web Uygulaması"
        />
      </div>

      <div>
        <label className={labelClass}>Alan *</label>
        <select
          className={inputClass}
          value={category}
          onChange={(e) => setCategory(e.target.value as WorkshopCategory)}
        >
          {WORKSHOP_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Eğitmen *</label>
          <input
            className={inputClass}
            value={instructor}
            onChange={(e) => setInstructor(e.target.value)}
            placeholder="Ad Soyad"
          />
        </div>
        <div>
          <label className={labelClass}>Tarih *</label>
          <input
            type="date"
            className={inputClass}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Konum *</label>
        <input
          className={inputClass}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Örn. Kadıköy Ortak Çalışma Alanı"
        />
      </div>

      <div>
        <label className={labelClass}>Açıklama</label>
        <textarea
          className={`${inputClass} min-h-[110px] resize-y`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Katılımcılar bu atölyede neler öğrenecek?"
        />
      </div>

      {error && <p className="text-clay text-sm">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-mustard text-ink font-medium px-5 py-2.5 rounded-full hover:brightness-95 transition"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="border border-line text-paper px-5 py-2.5 rounded-full hover:border-paper/40 transition"
        >
          Vazgeç
        </button>
      </div>
    </form>
  );
}
