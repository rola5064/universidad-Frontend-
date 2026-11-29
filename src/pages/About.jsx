import { projectInfo } from "../data/projectData";

export default function About() {
  return (
    <div className="page-content">
      <section className="section-heading">
        <div>
          <h2>Sobre el proyecto</h2>
          <p>Información académica y objetivos.</p>
        </div>
      </section>

      <section className="content-card">
        <h3>Institución</h3>
        <p>{projectInfo.institution}</p>

        <h3>Curso</h3>
        <p>{projectInfo.course}</p>

        <h3>Objetivo</h3>
        <p>{projectInfo.objective}</p>

        <h3>Tecnologías utilizadas</h3>
        <div className="technology-list">
          {["React", "Vite", "JavaScript", "Bootstrap", "GitHub"].map(
            (tech) => <span key={tech}>{tech}</span>
          )}
        </div>
      </section>
    </div>
  );
}