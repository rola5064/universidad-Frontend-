import { useState } from "react";
import { ChartNoAxesCombined, Maximize2 } from "lucide-react";

export default function ChartCard({ chart }) {
  const [missing, setMissing] = useState(false);

  return (
    <article className="chart-card">
      <div className="chart-header">
        <div>
          <span className="chart-type">{chart.type}</span>
          <h3>{chart.title}</h3>
        </div>

        {!missing && (
          <a
            href={chart.image}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ampliar ${chart.title}`}
          >
            <Maximize2 size={18} />
          </a>
        )}
      </div>

      <div className="chart-image">
        {missing ? (
          <div className="chart-placeholder">
            <ChartNoAxesCombined size={42} />
            <strong>Gráfico pendiente</strong>
            <span>Esperando resultados de Colab</span>
          </div>
        ) : (
          <img
            src={chart.image}
            alt={chart.title}
            onError={() => setMissing(true)}
          />
        )}
      </div>

      <p>{chart.description}</p>
    </article>
  );
}