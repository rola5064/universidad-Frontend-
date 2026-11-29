export const projectInfo = {
  name: "ML Analytics",
  institution: "SENATI",
  course: "Taller de Desarrollo de Aplicaciones con Machine Learning",
  title: "Análisis de programas universitarios del Perú",
  description:
    "Plataforma de análisis estadístico de la oferta académica universitaria, licenciamiento y distribución geográfica en el Perú.",
  problem:
    "La distribución de los programas universitarios varía según la región, el tipo de gestión y el nivel académico. Analizar estos datos permite comprender la oferta educativa del país.",
  objective:
    "Analizar la distribución de los programas universitarios del Perú mediante herramientas de ciencia de datos y visualización estadística.",
  records: 8065,
  columns: 24,
};

export const charts = [
  {
    id: 1,
    title: "Programas licenciados por año",
    type: "Líneas",
    description:
      "Distribución de registros según el año de inicio del licenciamiento, entre 2016 y 2024.",
  },
  {
    id: 2,
    title: "Programas según tipo de gestión",
    type: "Anillos",
    description:
      "Distribución porcentual de los programas según el tipo de gestión universitaria.",
  },
  {
    id: 3,
    title: "Top 10 departamentos con más programas",
    type: "Barras",
    description:
      "Comparación de los diez departamentos con mayor cantidad de registros de programas universitarios.",
  },
  {
    id: 4,
    title: "Programas por nivel académico",
    type: "Barras",
    description:
      "Distribución de los programas según su nivel académico.",
  },
  {
    id: 5,
    title: "Ubicación de los locales universitarios",
    type: "Dispersión",
    description:
      "Distribución geográfica de los locales mediante coordenadas de latitud y longitud.",
  },
  {
    id: 6,
    title: "Programas por universidad",
    type: "Histograma",
    description:
      "Distribución de la cantidad de registros de programas por universidad.",
  },

  {
  id: 7,
  title: "Universidades con más programas",
  type: "Barras",
  description:
    "Comparación de las diez universidades con mayor cantidad de registros de programas.",
},
{
  id: 8,
  title: "Principales clases de programas",
  type: "Barras",
  description:
    "Distribución de las diez clases de programas con mayor cantidad de registros.",
},
{
  id: 9,
  title: "Pregrado y posgrado",
  type: "Barras",
  description:
    "El dataset contiene 3548 registros de pregrado y 4517 de posgrado.",
},
{
  id: 10,
  title: "Periodos de licenciamiento",
  type: "Barras",
  description:
    "Distribución de registros según periodos de licenciamiento de 6, 8 y 10 años.",
},
].map((chart) => ({
  ...chart,
  image: `/graficos/grafico-${chart.id}.png`,
}));