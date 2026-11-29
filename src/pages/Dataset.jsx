import { Database } from "lucide-react";

export default function Dataset() {
  return (
    <div className="page-content">
      <section className="section-heading">
        <div>
          <h2>Dataset del proyecto</h2>
          <p>Información sobre el conjunto de datos utilizado.</p>
        </div>
      </section>

      <section className="content-card empty-state">
        <Database size={60} />
        <h2>Dataset pendiente</h2>
        <p>
          Aquí se presentará la fuente, cantidad de registros
          y características del conjunto de datos de la fase 1.
        </p>
      </section>
    </div>
  );
}