import {
  BrainCircuit,
  LayoutDashboard,
  ChartNoAxesCombined,
  Database,
  Info,
  GraduationCap,
  X,
} from "lucide-react";

const menu = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "analytics", label: "Análisis estadístico", icon: ChartNoAxesCombined },
  { id: "prediction", label: "Modelo de IA", icon: BrainCircuit },
  { id: "dataset", label: "Dataset", icon: Database },
  { id: "about", label: "Sobre el proyecto", icon: Info },
];

export default function Sidebar({ active, onNavigate, open, onClose }) {
  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-icon">
          <BrainCircuit size={27} />
        </div>
        <div>
          <h2>ML Analytics</h2>
          <span>Intelligence Platform</span>
        </div>
        <button
          className="mobile-close"
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <X />
        </button>
      </div>

      <div className="menu-label">MENÚ PRINCIPAL</div>

      <nav className="navigation">
        {menu.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${active === id ? "active" : ""}`}
            aria-current={active === id ? "page" : undefined}
            onClick={() => {
              onNavigate(id);
              onClose();
            }}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <GraduationCap size={25} />
        <div>
          <strong>SENATI</strong>
          <small>Proyecto final · 2026</small>
        </div>
      </div>
    </aside>
  );
}
