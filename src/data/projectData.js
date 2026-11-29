export const projectInfo = {
  name: "ML Analytics",
  institution: "SENATI",
  course: "Taller de Desarrollo de Aplicaciones con Machine Learning",
  title: "Análisis inteligente de datos",
  description:
    "Plataforma de visualización y análisis de datos mediante técnicas de Machine Learning.",
  problem: "Pendiente de definir según la investigación de la fase 1.",
  objective:
    "Facilitar la interpretación de datos mediante gráficos estadísticos y modelos de inteligencia artificial.",
};

export const charts = [
  { id: 1, title: "Gráfico de líneas", type: "Líneas" },
  { id: 2, title: "Gráfico de anillos", type: "Anillos" },
  { id: 3, title: "Barras horizontales", type: "Barras" },
  { id: 4, title: "Barras verticales", type: "Barras" },
  { id: 5, title: "Gráfico de dispersión", type: "Dispersión" },
  { id: 6, title: "Histograma", type: "Histograma" },
  { id: 7, title: "Análisis estadístico 7", type: "Estadístico" },
  { id: 8, title: "Análisis estadístico 8", type: "Estadístico" },
  { id: 9, title: "Análisis estadístico 9", type: "Estadístico" },
  { id: 10, title: "Análisis estadístico 10", type: "Estadístico" },
].map((chart) => ({
  ...chart,
  image: `/graficos/grafico-${chart.id}.png`,
  description: "Pendiente de incorporar los resultados de Google Colab.",
}));
