import { Link } from 'react-router-dom';
import './Experience.css';

function RocketBadgeIcon() {
  return (
    <svg
      className="experience-icon-svg"
      viewBox="0 0 28 28"
      width="26"
      height="26"
      aria-hidden="true"
    >
      {/* Estela */}
      <path d="M5 23 L9 19 L11 21 L7 25 Z" fill="#fb923c" />
      {/* Cuerpo del cohete */}
      <path
        d="M17 5 C21 5 23 7 23 11 C23 15 18 19 14 21 L9 16 C11 12 15 7 17 5 Z"
        fill="#f8fafc"
        stroke="#1e1b4b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Punta */}
      <path d="M18 5 C21 5 23 7 23 10 L19 10 L18 6 Z" fill="#ef4444" />
      {/* Ventana */}
      <circle cx="17" cy="11" r="2.4" fill="#38bdf8" stroke="#1e1b4b" strokeWidth="1.6" />
      {/* Aletas */}
      <polygon points="12,14 8,13 10,18" fill="#ef4444" stroke="#1e1b4b" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="14,16 15,20 10,18" fill="#ef4444" stroke="#1e1b4b" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function Experience({ language }) {
  const content = {
    es: {
      title: 'Experiencia Profesional',
      intro: `Explora mi trayectoria laboral, proyectos clave y logros. Haz clic en el botón para ver todos los detalles.`,
      buttonText: 'Ver Experiencia Completa',
    },
    en: {
      title: 'Professional Experience',
      intro: `Explore my work history, key projects, and achievements. Click the button to see all the details.`,
      buttonText: 'View Complete Experience',
    },
  };

  const selected = content[language] || content['es'];

  return (
    <section className="cv-section experience-section" id="experience">
      <div className="experience-divider" aria-hidden="true">
        <span className="experience-line experience-line--warm" />
        <span className="experience-line experience-line--teal" />
      </div>

      <h2 className="section-title experience-title">
        <RocketBadgeIcon />
        <span>{selected.title}</span>
      </h2>

      <p className="section-body experience-intro">
        {selected.intro}
      </p>

      <div className="experience-cta-wrap">
        <Link
          to="/experience-full"
          className="unified-button purple-gradient experience-cta-button"
        >
          {selected.buttonText}
        </Link>
        <span className="experience-sparkle" aria-hidden="true">✦</span>
      </div>
    </section>
  );
}