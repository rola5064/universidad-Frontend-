import { Database } from "lucide-react";

export default function Dataset() {
  return (
    <div className="page-content">
      <section className="section-heading">
        <div>
          <h2>Dataset de universidades del Perú</h2>
          <p>Información del conjunto de datos analizado.</p>
        </div>
      </section>

      <section className="content-card">
        <Database size={40} color="#2563eb" />

        <h3>Programas de universidades</h3>

        <p>
          Archivo original: Programas de Universidades_9.csv
        </p>

        <h3>Características del dataset</h3>

        <table className="table table-striped">
          <tbody>
            <tr>
              <td>Registros</td>
              <td>8,065</td>
            </tr>
            <tr>
              <td>Columnas originales</td>
              <td>27</td>
            </tr>
            <tr>
              <td>Columnas procesadas</td>
              <td>24</td>
            </tr>
            <tr>
              <td>Registros duplicados originales</td>
              <td>0</td>
            </tr>
            <tr>
              <td>Fecha de corte</td>
              <td>28/08/2024</td>
            </tr>
            <tr>
              <td>Herramientas de análisis</td>
              <td>Pandas y Matplotlib</td>
            </tr>
          </tbody>
        </table>

        <h3>Procesamiento de datos</h3>

        <p>
          Se eliminaron columnas innecesarias, se
          normalizaron los textos, se convirtieron las
          fechas y se generó una variable correspondiente
          al año de licenciamiento.
        </p>
      </section>
    </div>
  );
}