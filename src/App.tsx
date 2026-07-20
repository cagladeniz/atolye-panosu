import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { WorkshopListPage } from "./pages/WorkshopListPage";
import { WorkshopDetailPage } from "./pages/WorkshopDetailPage";
import { EditWorkshopPage } from "./pages/EditWorkshopPage";
import { AddWorkshopPage } from "./pages/AddWorkshopPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/workshops" element={<WorkshopListPage />} />
        <Route path="/workshops/:id" element={<WorkshopDetailPage />} />
        <Route path="/workshops/:id/duzenle" element={<EditWorkshopPage />} />
        <Route path="/ekle" element={<AddWorkshopPage />} />
      </Routes>
    </BrowserRouter>
  );
}
