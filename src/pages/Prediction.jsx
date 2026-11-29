import { BrainCircuit } from "lucide-react";

export default function Prediction() {
  return (
    <div className="page-content">
      <section className="section-heading">
        <div>
          <h2>Modelo de inteligencia artificial</h2>
          <p>Interfaz de integración con Machine Learning.</p>
        </div>
      </section>

      <section className="content-card empty-state">
        <BrainCircuit size={65} />
        <h2>Modelo pendiente de integración</h2>
        <p>
          Esta sección se habilitará cuando esté disponible
          el modelo de inteligencia artificial y su formato de entrada.
        </p>
      </section>
    </div>
  );
}