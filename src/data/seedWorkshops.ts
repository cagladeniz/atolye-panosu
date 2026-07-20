import { Workshop } from "../interfaces/Workshop";

export const seedWorkshops: Workshop[] = [
  {
    id: "seed-1",
    title: "Sıfırdan React ile Web Uygulaması",
    category: "Yazılım",
    instructor: "Elif Kaya",
    date: "2026-08-10",
    location: "Kadıköy Ortak Çalışma Alanı",
    description:
      "Component mantığını, state yönetimini ve routing'i canlı kod ile öğrenin. Önkoşul yok.",
  },
  {
    id: "seed-2",
    title: "Çini Sanatına Giriş",
    category: "Sanat",
    instructor: "Nihal Aydemir",
    date: "2026-08-16",
    location: "Balat Atölye",
    description:
      "Geleneksel motifleri seramik üzerine aktarma teknikleri. Tüm malzemeler dahildir.",
  },
  {
    id: "seed-3",
    title: "Ev Yapımı Ekşi Maya Ekmeği",
    category: "Yemek",
    instructor: "Barış Uslu",
    date: "2026-08-22",
    location: "Beşiktaş Mutfak Stüdyosu",
    description:
      "Maya kültürü oluşturmadan pişirmeye kadar tüm süreç, tadım eşliğinde.",
  },
  {
    id: "seed-4",
    title: "Girişimcilik için Yalın Model Kurgusu",
    category: "Girişimcilik",
    instructor: "Selin Demirtaş",
    date: "2026-09-02",
    location: "Levent İş Merkezi",
    description:
      "Fikrinizi bir hafta içinde test edilebilir bir modele dönüştürme atölyesi.",
  },
];
