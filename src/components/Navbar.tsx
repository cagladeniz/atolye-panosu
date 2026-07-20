import { NavLink } from "react-router-dom";

const linkBase =
  "px-3 py-1.5 text-sm rounded-full transition-colors font-medium";

export function Navbar() {
  return (
    <header className="border-b border-line bg-ink/90 backdrop-blur sticky top-0 z-10">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="w-2.5 h-2.5 rounded-full bg-mustard group-hover:scale-125 transition-transform" />
          <span className="font-display font-semibold text-paper text-lg tracking-tight">
            Atölye Panosu
          </span>
        </NavLink>
        <nav className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${
                isActive
                  ? "bg-paper text-ink"
                  : "text-paper/70 hover:text-paper"
              }`
            }
          >
            Ana Sayfa
          </NavLink>
          <NavLink
            to="/workshops"
            className={({ isActive }) =>
              `${linkBase} ${
                isActive
                  ? "bg-paper text-ink"
                  : "text-paper/70 hover:text-paper"
              }`
            }
          >
            Tüm Atölyeler
          </NavLink>
          <NavLink
            to="/ekle"
            className={({ isActive }) =>
              `${linkBase} ${
                isActive ? "bg-mustard text-ink" : "bg-mustard/90 text-ink hover:bg-mustard"
              }`
            }
          >
            + Atölye Ekle
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
