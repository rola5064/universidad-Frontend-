import { Menu, GraduationCap } from "lucide-react";
import ServerStatus from "./ServerStatus";

export default function Header({ title, onMenu }) {
  return (
    <header className="topbar">
      <div className="header-left">
        <button
          className="menu-toggle"
          onClick={onMenu}
          aria-label="Abrir menú"
        >
          <Menu size={24} />
        </button>

        <div>
          <h2>{title}</h2>
          <span>Plataforma de Machine Learning</span>
        </div>
      </div>

      <div className="header-right">
        <ServerStatus />

        <div className="header-profile">
          <div className="avatar">
            <GraduationCap size={22} />
          </div>

          <div>
            <strong>Equipo de desarrollo</strong>
            <small>Ingeniería de Software</small>
          </div>
        </div>
      </div>
    </header>
  );
}