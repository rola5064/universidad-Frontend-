import { useState } from "react";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Prediction from "./pages/Prediction";
import Dataset from "./pages/Dataset";
import About from "./pages/About";

import "./App.css";

const titles = {
  dashboard: "Dashboard",
  analytics: "Análisis estadístico",
  prediction: "Modelo de IA",
  dataset: "Dataset",
  about: "Sobre el proyecto",
};

export default function App() {
  const [active, setActive] = useState("dashboard");

  const navigate = (page) => {
    setActive(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MainLayout
      active={active}
      onNavigate={navigate}
      title={titles[active]}
    >
      {active === "dashboard" && <Dashboard onNavigate={navigate} />}
      {active === "analytics" && <Analytics />}
      {active === "prediction" && <Prediction />}
      {active === "dataset" && <Dataset />}
      {active === "about" && <About />}
    </MainLayout>
  );
}