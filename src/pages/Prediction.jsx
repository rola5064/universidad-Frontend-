
import { useState } from "react";
import { BrainCircuit, Sparkles } from "lucide-react";

const API_URL =
  "https://universidad-backend-phi.vercel.app";

export default function Prediction() {
  const [form, setForm] = useState({
    TIPO_GESTION: "PÚBLICO",
    DEPARTAMENTO_LOCAL: "LIMA",
    DENOMINACION_PROGRAMA: "",
  });

  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const departamentos = [
    "AMAZONAS", "ÁNCASH", "APURÍMAC", "AREQUIPA",
    "AYACUCHO", "CAJAMARCA", "CALLAO", "CUSCO",
    "HUANCAVELICA", "HUÁNUCO", "ICA", "JUNÍN",
    "LA LIBERTAD", "LAMBAYEQUE", "LIMA", "LORETO",
    "MADRE DE DIOS", "MOQUEGUA", "PASCO", "PIURA",
    "PUNO", "SAN MARTÍN", "TACNA", "TUMBES", "UCAYALI"
  ];

  const cambiar = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setResultado(null);
  };

  const predecir = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResultado(null);

    try {
      const response = await fetch(
        `${API_URL}/api/model/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            DENOMINACION_PROGRAMA:
              form.DENOMINACION_PROGRAMA.trim().toUpperCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error("No se pudo realizar la predicción.");
      }

      const prediccion = data.data ?? data;

      if (!prediccion.prediction) {
        throw new Error("Formato de respuesta inesperado.");
      }

      setResultado(prediccion);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "15px",
    marginTop: "8px",
    boxSizing: "border-box",
    background: "#fff",
    color: "#0f172a",
  };

  return (
    <div className="page-content">
      <section className="section-heading">
        <div>
          <h2>Modelo de inteligencia artificial</h2>
          <p>Clasificación de programas universitarios del Perú.</p>
        </div>
      </section>

      <section
        className="content-card"
        style={{ padding: "30px" }}
      >
        <BrainCircuit size={42} color="#2563eb" />

        <h2>Clasificación inteligente</h2>
        <p>
          Ingresa los datos del programa universitario
          para determinar su nivel académico.
        </p>

        <form
          onSubmit={predecir}
          style={{
            display: "grid",
            gap: "22px",
            marginTop: "25px",
          }}
        >
          <label>
            Tipo de gestión
            <select
              name="TIPO_GESTION"
              value={form.TIPO_GESTION}
              onChange={cambiar}
              style={inputStyle}
            >
              <option value="PÚBLICO">Público</option>
              <option value="PRIVADO">Privado</option>
            </select>
          </label>

          <label>
            Departamento
            <select
              name="DEPARTAMENTO_LOCAL"
              value={form.DEPARTAMENTO_LOCAL}
              onChange={cambiar}
              style={inputStyle}
            >
              {departamentos.map((dep) => (
                <option key={dep} value={dep}>
                  {dep}
                </option>
              ))}
            </select>
          </label>

          <label>
            Denominación del programa universitario
            <input
              name="DENOMINACION_PROGRAMA"
              value={form.DENOMINACION_PROGRAMA}
              onChange={cambiar}
              placeholder="Ej. Ingeniería de Sistemas"
              style={inputStyle}
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "15px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              cursor: loading ? "wait" : "pointer",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              opacity: loading ? 0.7 : 1,
            }}
          >
            <Sparkles size={20} />
            {loading
              ? "Analizando programa..."
              : "Realizar predicción"}
          </button>
        </form>

        {error && (
          <p style={{ color: "#dc2626", marginTop: "20px" }}>
            {error}
          </p>
        )}

        {resultado && (
          <div
            style={{
              marginTop: "30px",
              padding: "25px",
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              borderRadius: "12px",
              color: "#166534",
            }}
          >
            <p>Resultado de la predicción</p>

            <h1 style={{ fontSize: "32px" }}>
              {resultado.prediction}
            </h1>

            <p>
              Confianza estimada:{" "}
              {(resultado.confidence * 100).toFixed(2)}%
            </p>

            {Object.entries(
              resultado.probabilities || {}
            ).map(([clase, valor]) => (
              <div key={clase} style={{ marginTop: "15px" }}>
                <p>
                  {clase}: {(valor * 100).toFixed(2)}%
                </p>

                <div
                  style={{
                    height: "10px",
                    background: "#dcfce7",
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${valor * 100}%`,
                      height: "100%",
                      background: "#16a34a",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section
        className="content-card"
        style={{ padding: "25px", marginTop: "20px" }}
      >
        <h3>Información del modelo</h3>
        <p>Dataset original: 8,065 registros.</p>
        <p>Exactitud en evaluación: 74.35%.</p>
        <p>Clases: PREGRADO y POSGRADO.</p>
        <p>Entrenamiento: Google Colab y Scikit-learn.</p>
        <p>Servicio de predicción: FastAPI y Render.</p>
      </section>
    </div>
  );
}
