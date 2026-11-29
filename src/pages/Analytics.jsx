import { useState } from "react";
import ChartCard from "../components/ChartCard";
import { charts, projectInfo } from "../data/projectData";

export default function Analytics() {
  const [filter, setFilter] = useState("Todos");

  const types = ["Todos", ...new Set(charts.map((c) => c.type))];

  const filteredCharts =
    filter === "Todos"
      ? charts
      : charts.filter((chart) => chart.type === filter);

  return (
    <div className="page-content">
      <section className="section-heading">
        <div>
          <h2>Análisis estadístico</h2>
          <p>Explora los gráficos generados mediante Matplotlib.</p>
        </div>
      </section>

      <section className="content-card">
        <h3>Contexto del problema</h3>
        <p>{projectInfo.problem}</p>
      </section>

      <div className="filters">
        {types.map((type) => (
          <button
            key={type}
            className={`filter-button ${filter === type ? "selected" : ""}`}
            onClick={() => setFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <section className="charts-grid">
        {filteredCharts.map((chart) => (
          <ChartCard key={chart.id} chart={chart} />
        ))}
      </section>
    </div>
  );
}

