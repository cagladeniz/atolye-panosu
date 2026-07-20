export type WorkshopCategory =
  | "Yazılım"
  | "Sanat"
  | "Yemek"
  | "Müzik"
  | "Fotoğrafçılık"
  | "Girişimcilik";

export interface Workshop {
  id: string;
  title: string;
  category: WorkshopCategory;
  instructor: string;
  date: string; // ISO date string, e.g. "2026-08-14"
  location: string;
  description: string;
}

export const WORKSHOP_CATEGORIES: WorkshopCategory[] = [
  "Yazılım",
  "Sanat",
  "Yemek",
  "Müzik",
  "Fotoğrafçılık",
  "Girişimcilik",
];
