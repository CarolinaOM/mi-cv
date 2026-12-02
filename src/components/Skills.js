import {
  Code,
  Boxes,
  Database,
  Wrench,
  Monitor,
  Lightbulb,
} from 'lucide-react';
import './Skills.css';

export default function Skills({ language }) {
  const content = {
    es: {
      title: 'Habilidades',
      categories: [
        { icon: <Code className="icon-skill" />, label: 'Lenguajes', value: 'JavaScript, HTML, CSS, PHP, Java', compact: false },
        { icon: <Boxes className="icon-skill" />, label: 'Frameworks', value: 'Vue.js, Node.js, WordPress, React, Flutter, Liferay, Spring Boot', compact: false },
        { icon: <Database className="icon-skill" />, label: 'Bases de datos', value: 'SQL, Access', compact: true },
        { icon: <Wrench className="icon-skill" />, label: 'Herramientas', value: 'Git, Canva', compact: true },
        { icon: <Monitor className="icon-skill" />, label: 'Sistemas operativos', value: 'Windows, Linux', compact: false },
      ],
    },
    en: {
      inventoryLabel: 'Front-End Inventory',
      title: 'Skills',
      categories: [
        { icon: <Code className="icon-skill" />, label: 'Languages', value: 'JavaScript, HTML, CSS, PHP, Java', compact: false },
        { icon: <Boxes className="icon-skill" />, label: 'Frameworks', value: 'Vue.js, Node.js, WordPress, React, Flutter, Liferay, Spring Boot', compact: false },
        { icon: <Database className="icon-skill" />, label: 'Databases', value: 'SQL, Access', compact: true },
        { icon: <Wrench className="icon-skill" />, label: 'Tools', value: 'Git, Canva', compact: true },
        { icon: <Monitor className="icon-skill" />, label: 'Operating Systems', value: 'Windows, Linux', compact: false },
      ],
    },
  };

  const selected = content[language] || content['es'];

  return (
    <div className="skills-wrapper">
      <div className="inventory-header" aria-hidden="true">
        <span className="inventory-line" />
        <span className="inventory-label">{selected.inventoryLabel}</span>
        <span className="inventory-line" />
      </div>

      <section className="skills-section" id="skills">
        <div className="skills-top-bar">
          <h2 className="skills-title">
            <Lightbulb className="skills-icon" stroke="white" />
            <span>{selected.title}</span>
          </h2>

          <div className="skills-window-dots" aria-hidden="true">
            <i className="skills-dot dot-coral" />
            <i className="skills-dot dot-amber" />
            <i className="skills-dot dot-indigo" />
          </div>
        </div>

        <div className="skills-box">
          {selected.categories.map((cat, index) => (
            <div
              className={`skills-category ${cat.compact ? 'skills-category--compact' : ''}`}
              key={index}
            >
              {cat.icon}
              <span className="skills-text">
                <strong>{cat.label}:</strong> {cat.value}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}