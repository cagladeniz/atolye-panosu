import { useEffect, useState } from "react";
import { Workshop } from "../interfaces/Workshop";
import { seedWorkshops } from "../data/seedWorkshops";

const STORAGE_KEY = "atolye-panosu-workshops";

function readFromStorage(): Workshop[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as Workshop[];
    } catch {
      return seedWorkshops;
    }
  }
  return seedWorkshops;
}

export function useWorkshops() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);

  useEffect(() => {
    setWorkshops(readFromStorage());
  }, []);

  const persist = (next: Workshop[]) => {
    setWorkshops(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const addWorkshop = (workshop: Omit<Workshop, "id">) => {
    const withId: Workshop = { ...workshop, id: crypto.randomUUID() };
    persist([withId, ...workshops]);
    return withId;
  };

  const deleteWorkshop = (id: string) => {
    persist(workshops.filter((w) => w.id !== id));
  };

  const updateWorkshop = (id: string, data: Omit<Workshop, "id">) => {
    persist(workshops.map((w) => (w.id === id ? { ...data, id } : w)));
  };

  const getWorkshop = (id: string) => workshops.find((w) => w.id === id);

  return {
    workshops,
    addWorkshop,
    deleteWorkshop,
    updateWorkshop,
    getWorkshop,
  };
}
