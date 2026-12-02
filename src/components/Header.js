import './Header.css';
import { Mail, MapPin, Linkedin, Github, X } from 'lucide-react';
import LanguageToggle from './LanguageToggle';

function Header({ language, onLanguageChange }) {
  return (
    <header className="header-container">
      <div className="header-blob-left" aria-hidden="true" />
      <div className="header-blob-right" aria-hidden="true" />

      <div className="header-left">
        <div className="name-row">
          <h1>Carolina Ordoñez</h1>
          <span className="title-sparkles" aria-hidden="true">✦✦</span>
        </div>

        <div className="role-row">
          <span className="role-spark" aria-hidden="true">✦</span>
          <h2 className="developer-text">
            {language === 'es' ? 'DESARROLLADORA FRONTEND' : 'FRONTEND DEVELOPER'}
          </h2>
          <span className="role-code">&lt;/&gt;</span>
        </div>
      </div>

      <div className="header-right">
        <div className="flags-tab">
          <LanguageToggle onLanguageChange={onLanguageChange} language={language} />
        </div>

        <div className="console-window">
          <div className="console-topbar">
            <span className="console-dots" aria-hidden="true">
              <i className="dot-red" />
              <i className="dot-yellow" />
              <i className="dot-green" />
            </span>
            <span className="console-title">
              {language === 'es' ? 'Contacto' : 'Contact'}
            </span>
          </div>

          <div className="console-body">
            <p className="contact-email">
              <Mail className="icon email" size={16} width={16} height={16} />
              <span>carolinaisabelom@gmail.com</span>
            </p>

            <p className="contact-location">
              <MapPin className="icon location" size={16} width={16} height={16} />
              <span>{language === 'es' ? 'Tenerife, España' : 'Tenerife, Spain'}</span>
            </p>

            <div className="social-links-row">
              <a
                href="https://www.linkedin.com/in/carolina-ordo%C3%B1ez-morales/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="icon linkedin" size={15} width={15} height={15} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/CarolinaOM"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="icon github" size={15} width={15} height={15} />
                <span>GitHub</span>
              </a>

              <a
                href="https://x.com/CarolinaIsa13"
                target="_blank"
                rel="noopener noreferrer"
              >
                <X className="icon x-icon" size={15} width={15} height={15} />
                <span>X (Twitter)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="desk-scene" aria-hidden="true">
          <svg
            className="desk-svg"
            viewBox="0 0 260 140"
            role="presentation"
          >
            <path
              className="desk-backdrop"
              d="M35 85 C25 40, 80 12, 145 18 C205 24, 238 58, 222 98 C210 124, 60 128, 35 85 Z"
              fill="#fef3c7"
            />

            <g className="sparkle-group">
              <path d="M122 18 L124 23 L129 25 L124 27 L122 32 L120 27 L115 25 L120 23 Z" fill="#312e81" />
              <circle cx="206" cy="24" r="3" fill="#2dd4bf" />
              <circle cx="48" cy="44" r="2.5" fill="#8b5cf6" />
            </g>

            <polygon
              className="shape-triangle"
              points="52,82 86,44 92,90"
              fill="#f59e0b"
              stroke="#312e81"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            <rect
              className="shape-square"
              x="180"
              y="34"
              width="34"
              height="34"
              rx="6"
              fill="#2dd4bf"
              stroke="#312e81"
              strokeWidth="2.5"
            />

            <g className="shape-orb">
              <circle
                cx="198"
                cy="84"
                r="16"
                fill="#fb923c"
                stroke="#312e81"
                strokeWidth="2.5"
              />
              <circle cx="193" cy="82" r="1.6" fill="#312e81" />
              <circle cx="203" cy="82" r="1.6" fill="#312e81" />
              <path
                d="M194 87 Q198 91 202 87"
                fill="none"
                stroke="#312e81"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>

            <g className="desk-plant">
              <path
                d="M84 82 Q78 70 84 64 Q89 72 86 82 Z"
                fill="#2dd4bf"
                stroke="#312e81"
                strokeWidth="2"
              />
              <path
                d="M86 82 Q93 69 98 73 Q92 80 88 82 Z"
                fill="#14b8a6"
                stroke="#312e81"
                strokeWidth="2"
              />
              <polygon
                points="78,82 94,82 92,96 80,96"
                fill="#e2e8f0"
                stroke="#312e81"
                strokeWidth="2.2"
              />
            </g>

            <g className="pc-monitor-group">
              <rect
                x="124"
                y="92"
                width="14"
                height="8"
                fill="#cbd5e1"
                stroke="#312e81"
                strokeWidth="2.2"
              />
              <rect
                x="116"
                y="100"
                width="30"
                height="4"
                rx="2"
                fill="#94a3b8"
                stroke="#312e81"
                strokeWidth="2"
              />
              <rect
                x="98"
                y="42"
                width="66"
                height="50"
                rx="7"
                fill="#94a3b8"
                stroke="#312e81"
                strokeWidth="2.5"
              />
              <rect
                x="103"
                y="47"
                width="56"
                height="38"
                rx="4"
                fill="#fef3c7"
                stroke="#312e81"
                strokeWidth="2"
              />
              <path
                className="pc-eye-left"
                d="M117 63 Q120 59 123 63"
                fill="none"
                stroke="#312e81"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                className="pc-eye-right"
                d="M139 63 Q142 59 145 63"
                fill="none"
                stroke="#312e81"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <ellipse cx="114" cy="68" rx="3.5" ry="2" fill="#fda4af" />
              <ellipse cx="148" cy="68" rx="3.5" ry="2" fill="#fda4af" />
              <path
                className="pc-smile"
                d="M125 68 Q131 76 137 68 Z"
                fill="#fb7185"
                stroke="#312e81"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>

            <rect
              x="54"
              y="104"
              width="156"
              height="8"
              rx="3"
              fill="#d97706"
              stroke="#312e81"
              strokeWidth="2.4"
            />
            <rect
              x="64"
              y="112"
              width="34"
              height="22"
              fill="#f59e0b"
              stroke="#312e81"
              strokeWidth="2.2"
            />
            <line x1="75" y1="119" x2="87" y2="119" stroke="#312e81" strokeWidth="2" strokeLinecap="round" />
            <line x1="75" y1="127" x2="87" y2="127" stroke="#312e81" strokeWidth="2" strokeLinecap="round" />
            <rect
              x="64"
              y="134"
              width="6"
              height="5"
              fill="#b45309"
              stroke="#312e81"
              strokeWidth="2"
            />
            <rect
              x="196"
              y="112"
              width="6"
              height="27"
              fill="#b45309"
              stroke="#312e81"
              strokeWidth="2"
            />
            <ellipse
              cx="176"
              cy="124"
              rx="13"
              ry="11"
              fill="#8b5cf6"
              stroke="#312e81"
              strokeWidth="2.2"
            />
            <line
              x1="44"
              y1="139"
              x2="218"
              y2="139"
              stroke="#312e81"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}

export default Header;