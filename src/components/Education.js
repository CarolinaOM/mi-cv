import { GraduationCap } from 'lucide-react';
import './Education.css';

export default function Education({ language }) {
  const content = {
    es: {
      title: 'Educación',
      degree: 'Ingeniería de Sistemas',
      university: 'Universidad Bicentenaria de Aragua\u00A0—\u00A02016',
      homologation: 'Homologado a Grado en Tecnologías de la Información y la Comunicación',
    },
    en: {
      treeLabel: 'Tech Skill Tree',
      title: 'Education',
      degree: 'Systems Engineering',
      university: 'Bicentennial University of Aragua\u00A0—\u00A02016',
      homologation: 'Validated as a Bachelor’s Degree in Information and Communication Technologies',
    },
  };

  const selected = content[language] || content['es'];

  return (
    <div className="education-wrapper">
      <div className="skill-tree-header" aria-hidden="true">
        <span className="skill-tree-line" />
        <span className="skill-tree-label">{selected.treeLabel}</span>
        <span className="skill-tree-line" />
      </div>

      <section className="education-section" id="education">
        <h2 className="education-title">
          <GraduationCap className="education-icon" stroke="white" />
          <span>{selected.title}</span>
        </h2>

        <div className="education-entry">
          <strong className="education-degree">{selected.degree}</strong>
          <span className="education-line">{selected.university}</span>
          <span className="education-line">{selected.homologation}</span>
        </div>
      </section>
    </div>
  );
}