import { Link } from 'react-router-dom';
import './Proyect.css';

function PaintPaletteIcon() {
  return (
    <svg
      className="projects-icon-svg"
      viewBox="0 0 28 28"
      width="26"
      height="26"
      aria-hidden="true"
    >
      <path
        d="M14 4 C8.2 4 4 8.2 4 13.5 C4 18.8 8.2 22 12.2 22 C13.8 22 14.5 21 14.5 19.8 C14.5 18.9 14 18.2 14 17.4 C14 16.2 15 15.3 16.3 15.3 H19.5 C22.2 15.3 24 13.4 24 10.8 C24 6.8 19.5 4 14 4 Z"
        fill="#f3c69f"
        stroke="#1e1b4b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="10.5" cy="9.5" r="1.7" fill="#ef4444" />
      <circle cx="15.5" cy="8.5" r="1.7" fill="#3b82f6" />
      <circle cx="19.2" cy="11.2" r="1.7" fill="#22c55e" />
      <circle cx="8.8" cy="14.2" r="1.7" fill="#facc15" />
    </svg>
  );
}

export default function Proyect({ language }) {
  const content = {
    es: {
      title: 'Proyectos',
      intro: `Aquí te muestro algunos de los proyectos que he realizado durante mi formación y experiencia como desarrolladora. Cada uno refleja mi evolución, creatividad y compromiso con el aprendizaje constante.`,
      buttonText: 'Ver todos los proyectos',
    },
    en: {
      title: 'Projects',
      intro: `Here are some of the projects I’ve completed during my training and experience as a developer. Each one reflects my growth, creativity, and commitment to continuous learning.`,
      buttonText: 'View all projects',
    },
  };

  const selected = content[language] || content['es'];

  return (
    <section className="cv-section projects-section" id="projects">
      <div className="projects-divider" aria-hidden="true">
        <span className="projects-line projects-line--teal" />
        <span className="projects-line projects-line--purple" />
      </div>

      <h2 className="section-title projects-title">
        <PaintPaletteIcon />
        <span>{selected.title}</span>
      </h2>

      <p className="section-body about-body projects-intro">
        {selected.intro}
      </p>

      <div className="projects-cta-wrap">
        <Link
          to="/projects-full"
          className="unified-button green-gradient projects-cta-button"
        >
          {selected.buttonText}
        </Link>
        <span className="projects-sparkle" aria-hidden="true">✦</span>
        <span className="projects-wave" aria-hidden="true">)))</span>
      </div>
    </section>
  );
}