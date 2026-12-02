import { User } from 'lucide-react';
import './About.css';

export default function About({ language }) {
  const content = {
    es: {
      title: 'Acerca de mí',
      description: `Soy una profesional del desarrollo con una sólida base en ingeniería y experiencia en entornos digitales. 
      Me apasiona crear soluciones que no solo funcionen bien, sino que generen una experiencia positiva para las personas que las usan. 
      Me caracterizo por la curiosidad constante, el trabajo colaborativo, y una mentalidad de mejora continua. 
      Busco aportar en equipos que valoren el diseño con propósito, la eficiencia, y el impacto real en los proyectos.`,
    },
    en: {
      title: 'About Me',
      description: `I’m a development professional with a strong engineering background and experience in digital environments. 
      I’m passionate about creating solutions that not only work well but also deliver a positive experience for the people who use them. 
      I’m known for constant curiosity, collaborative work, and a mindset of continuous improvement. 
      I aim to contribute to teams that value purposeful design, efficiency, and real impact in their projects.`,
    },
  };

  const selected = content[language] || content['es'];

  return (
    <section className="cv-section about-section" id="about">
      <div className="about-layout">
        <div className="dev-doll-wrapper" aria-hidden="true">
          <svg
            className="dev-doll-svg"
            viewBox="0 0 160 176"
            role="presentation"
          >
            <circle cx="80" cy="92" r="58" fill="#ede9fe" opacity="0.75" />

            <g className="doll-wave-marks" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round">
              <line x1="124" y1="24" x2="124" y2="38" />
              <line x1="133" y1="28" x2="138" y2="25" />
              <line x1="135" y1="36" x2="141" y2="36" />
            </g>

            <path
              d="M46 66 C44 30, 116 30, 114 66 C119 88, 115 106, 108 112 L52 112 C45 106, 41 88, 46 66 Z"
              fill="#6b442a"
              stroke="#1e1b4b"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />

            <g>
              <rect
                x="63"
                y="132"
                width="13"
                height="22"
                rx="4"
                fill="#475569"
                stroke="#1e1b4b"
                strokeWidth="3"
              />
              <rect
                x="84"
                y="132"
                width="13"
                height="22"
                rx="4"
                fill="#475569"
                stroke="#1e1b4b"
                strokeWidth="3"
              />
              <path
                d="M59 152 H77 V158 H59 C57 158 56 156 56 155 C56 153 57 152 59 152 Z"
                fill="#1e1b4b"
              />
              <path
                d="M83 152 H101 C103 152 104 153 104 155 C104 156 103 158 101 158 H83 Z"
                fill="#1e1b4b"
              />
            </g>

            <g>
              <path
                d="M57 104 L43 122 L52 128 L64 112 Z"
                fill="#a5b4fc"
                stroke="#1e1b4b"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle
                cx="46"
                cy="128"
                r="6"
                fill="#f3c69f"
                stroke="#1e1b4b"
                strokeWidth="2.8"
              />
            </g>

            <g className="doll-wave-arm">
              <path
                d="M103 104 L121 82 L129 89 L111 112 Z"
                fill="#a5b4fc"
                stroke="#1e1b4b"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle
                cx="127"
                cy="82"
                r="6.5"
                fill="#f3c69f"
                stroke="#1e1b4b"
                strokeWidth="2.8"
              />
            </g>

            <g>
              <rect
                x="57"
                y="100"
                width="46"
                height="34"
                rx="7"
                fill="#18181b"
                stroke="#1e1b4b"
                strokeWidth="3"
              />
              <path
                d="M57 100 H72 V134 H57 Z"
                fill="#a5b4fc"
                stroke="#1e1b4b"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M88 100 H103 V134 H88 Z"
                fill="#a5b4fc"
                stroke="#1e1b4b"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>

            <g className="doll-head">
              <rect
                x="52"
                y="46"
                width="56"
                height="50"
                rx="14"
                fill="#f3c69f"
                stroke="#1e1b4b"
                strokeWidth="3.2"
              />

              <path
                d="M52 62 C54 44, 106 44, 108 62 C99 54, 88 53, 80 61 C72 54, 61 55, 52 62 Z"
                fill="#6b442a"
                stroke="#1e1b4b"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              <ellipse cx="63" cy="77" rx="5" ry="3" fill="#f4978e" opacity="0.7" />
              <ellipse cx="97" cy="77" rx="5" ry="3" fill="#f4978e" opacity="0.7" />

              <rect className="doll-eye" x="67" y="67" width="5" height="8" rx="2.5" fill="#1e1b4b" />
              <rect className="doll-eye" x="88" y="67" width="5" height="8" rx="2.5" fill="#1e1b4b" />

              <path
                d="M74 80 Q80 86 86 80"
                fill="none"
                stroke="#4a2518"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        <div className="about-card-shell">
          <span className="about-deco about-deco--top-star" aria-hidden="true">✦</span>
          <span className="about-deco about-deco--top-cross" aria-hidden="true">+</span>
          <span className="about-deco about-deco--right-spark" aria-hidden="true">✦</span>
          <span className="about-deco about-deco--right-dot" aria-hidden="true" />
          <span className="about-deco about-deco--bottom-star" aria-hidden="true">✦</span>
          <span className="about-deco about-deco--bottom-dot" aria-hidden="true" />

          <div className="cv-section about-card">
            <h2 className="section-title about-title">
              <User className="icon-gray about-icon" />
              <span>{selected.title}</span>
            </h2>
            <p className="section-body about-body">
              {selected.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}