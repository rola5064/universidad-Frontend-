import {
  ChartNoAxesCombined,
  Database,
  BrainCircuit,
  Layers,
  ArrowRight,
} from "lucide-react";

import ChartCard from "../components/ChartCard";
import { projectInfo, charts } from "../data/projectData";

const stats = [
  {
    label: "Gráficos disponibles",
    value: charts.length,
    icon: ChartNoAxesCombined,
    color: "blue",
  },
  {
    label: "Registros analizados",
    value: "8,065",
    icon: Database,
    color: "green",
  },
  {
    label: "Variables del dataset",
    value: "24",
    icon: BrainCircuit,
    color: "purple",
  },
  {
    label: "Fase del proyecto",
    value: "02",
    icon: Layers,
    color: "orange",
  },
];

export default function Dashboard({ onNavigate }) {
  return (
    <div className="page-content">
      <section className="hero-banner">
        <div>
          <span className="hero-tag">PROYECTO MACHINE LEARNING</span>
          <h1>{projectInfo.title}</h1>
          <p>{projectInfo.description}</p>

          <button
            className="hero-button"
            onClick={() => onNavigate("analytics")}
          >
            Explorar análisis <ArrowRight size={18} />
          </button>
        </div>

        <BrainCircuit className="hero-decoration" size={180} />
      </section>

      <section className="stats-grid">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <article className="stat-card" key={label}>
            <div className={`stat-icon ${color}`}>
              <Icon size={23} />
            </div>
            <span>{label}</span>
            <h2>{value}</h2>
          </article>
        ))}
      </section>

      <section className="section-heading">
        <div>
          <h2>Dashboard de contexto</h2>
          <p>Visualización de resultados obtenidos en Google Colab.</p>
        </div>

        <button
          className="outline-button"
          onClick={() => onNavigate("analytics")}
        >
          Ver todos los gráficos
        </button>
      </section>

      <section className="charts-grid">
        {charts.slice(0, 4).map((chart) => (
          <ChartCard key={chart.id} chart={chart} />
        ))}
      </section>
    </div>
  );
}
