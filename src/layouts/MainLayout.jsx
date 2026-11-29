import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function MainLayout({
  active,
  onNavigate,
  title,
  children,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="app-layout">
      {open && (
        <button
          className="sidebar-overlay"
          onClick={() => setOpen(false)}
          aria-label="Cerrar navegación"
        />
      )}

      <Sidebar
        active={active}
        onNavigate={onNavigate}
        open={open}
        onClose={() => setOpen(false)}
      />

      <main className="main-content">
        <Header title={title} onMenu={() => setOpen(true)} />
        {children}
        <footer className="main-footer">
          © 2026 ML Analytics · Proyecto académico SENATI
        </footer>
      </main>
    </div>
  );
}