import React from 'react';
import { Briefcase, Calendar, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import LanguageToggle from './LanguageToggle';
import './ExperiencePage.css';

export default function ExperiencePage({ language, onLanguageChange }) {
  const content = {
    es: {
      pageTitle: 'Experiencia Profesional',
      logLabel: 'Registro de búsqueda profesional',
      subtitle: 'Mi recorrido profesional, proyectos desarrollados y evolución en entornos digitales.',
      backButton: '← Volver al CV',
      entries: [
        {
          title: 'Programadora – CENIT',
          link: 'https://www.cenitcon.com/',
          dates: 'Diciembre 2025 – Agosto 2026',
          details: [
            'Mantenimiento de portales web desarrollados con Liferay.',
            'Implementación de funcionalidades para una aplicación web de agrometeorología.'
          ],
        },
        {
          title: 'Programadora Frontend – INTRASOFT',
          dates: 'Marzo 2023 – Julio 2024',
          details: [
            'Desarrollo de interfaces web dinámicas con Vue.js y JavaScript.',
            'Coordinación con equipos UX/UI para experiencias de usuario atractivas.',
            'Optimización del rendimiento de las aplicaciones en un 20%.',
          ],
        },
        {
          title: 'Programadora Web – Repuestos Uruguay',
          link: 'https://repuestosuruguay.es/',
          dates: 'Febrero 2022 – Marzo 2023',
          details: [
            'Diseño y desarrollo de una página web corporativa.',
            'Implementación de aplicaciones móviles para logística y reparto.',
            'Mejora de la presencia digital y atención al cliente.',
          ],
        },
        {
          title: 'Docente de Ingeniería Informática – TECH Universidad Tecnológica',
          link: 'https://www.techtitute.com/',
          dates: 'Abril 2020 – Octubre 2021',
          details: [
            'Creación de material didáctico para asignaturas de grado.',
            'Desarrollo de recursos interactivos y actualización de contenidos técnicos.',
            'Mejora de la experiencia de aprendizaje online.',
          ],
        },
        {
          title: 'Grabadora de Datos – Servicios Estadísticos de Canarias',
          link: 'https://serviciosestadisticos.es/',
          dates: 'Junio 2018 – Julio 2018',
          details: [
            'Digitalización de encuestas de alumnos y representantes.',
            'Garantía de precisión y organización de los datos recopilados.',
          ],
        },
        {
          title: 'Administrador de Aplicaciones de Escritorio – Alcaldía Municipio Los Salias',
          link: 'https://www.alcaldialossalias.gob.ve/',
          dates: 'Abril 2016 – Julio 2017',
          details: [
            'Desarrollo y mantenimiento de aplicaciones administrativas internas.',
            'Asistencia técnica y resolución de incidencias informáticas.',
            'Mejoras en procesos de inventario y digitalización documental.',
          ],
        },
        {
          title: 'Soporte Técnico – Alcaldía Municipio Los Salias',
          link: 'https://www.alcaldialossalias.gob.ve/',
          dates: 'Febrero 2015 – Abril 2015',
          details: [
            'Desarrollo de sistema de inventario con mejora del 30% en eficiencia.',
            'Soporte técnico y mantenimiento de sistemas informáticos.',
          ],
        },
        {
          title: 'Prácticas en Gestión de Riesgos – CITIBANK',
          link: 'https://www.citi.com/',
          dates: 'Octubre 2015 – Marzo 2016',
          details: [
            'Verificación y consulta de bases de datos para control de riesgos.',
          ],
        },
        {
          title: 'Secretaria Administrativa – Proyecto Arquitectura',
          dates: 'Enero 2009 – Diciembre 2011',
          details: [
            'Gestión de informes, correspondencias y atención telefónica.',
            'Organización documental y archivo.',
          ],
        },
      ],
    },
    en: {
      pageTitle: 'My Full Professional Experience',
      logLabel: 'Career Quest Log',
      subtitle: 'My career path, built projects, and growth across digital environments.',
      backButton: '← Back to CV',
      entries: [
        {
          title: 'Developer – CENIT',
          link: 'https://www.cenitcon.com/',
          dates: 'December 2025 – August 2026',
          details: [
            'Maintenance of websites developed with Liferay.',
            'Implementation of features for a web application about agrometeorology.'
          ],
        },
        {
          title: 'Frontend Developer – INTRASOFT',
          dates: 'March 2023 – July 2024',
          details: [
            'Development of dynamic web interfaces using Vue.js and JavaScript.',
            'Coordination with UX/UI teams for engaging user experiences.',
            'Optimized application performance by 20%.',
          ],
        },
        {
          title: 'Web Developer – Repuestos Uruguay',
          link: 'https://repuestosuruguay.es/',
          dates: 'February 2022 – March 2023',
          details: [
            'Designed and developed a corporate website.',
            'Implemented mobile apps for logistics and delivery.',
            'Improved digital presence and customer service.',
          ],
        },
        {
          title: 'Computer Science Lecturer – TECH Technological University',
          link: 'https://www.techtitute.com/',
          dates: 'April 2020 – October 2021',
          details: [
            'Created educational materials for undergraduate courses.',
            'Developed interactive resources and updated technical content.',
            'Enhanced online learning experience.',
          ],
        },
        {
          title: 'Data Entry Clerk – Statistical Services of Canarias',
          link: 'https://serviciosestadisticos.es/',
          dates: 'June 2018 – July 2018',
          details: [
            'Digitized surveys from students and representatives.',
            'Ensured accuracy and organization of collected data.',
          ],
        },
        {
          title: 'Desktop Application Administrator – Los Salias Municipality',
          link: 'https://www.alcaldialossalias.gob.ve/',
          dates: 'April 2016 – July 2017',
          details: [
            'Developed and maintained internal administrative applications.',
            'Provided technical support and resolved IT issues.',
            'Improved inventory processes and document digitization.',
          ],
        },
        {
          title: 'Technical Support – Los Salias Municipality',
          link: 'https://www.alcaldialossalias.gob.ve/',
          dates: 'February 2015 – April 2015',
          details: [
            'Developed inventory system with 30% efficiency improvement.',
            'Provided technical support and system maintenance.',
          ],
        },
        {
          title: 'Risk Management Intern – CITIBANK',
          link: 'https://www.citi.com/',
          dates: 'October 2015 – March 2016',
          details: [
            'Verified and consulted databases for risk control.',
          ],
        },
        {
          title: 'Administrative Secretary – Architecture Project',
          dates: 'January 2009 – December 2011',
          details: [
            'Managed reports, correspondence, and phone calls.',
            'Document organization and archiving.',
          ],
        },
      ],
    },
  };

  const selected = content[language] || content['es'];

  return (
    <div className="experience-page-container">
      <div className="experience-inner">
        <div className="page-header">
          <Link to="/" className="back-button">
            {selected.backButton}
          </Link>

          <div className="language-box">
            <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
          </div>
        </div>

        <header className="experience-hero">
          <div className="experience-hero-tag">
            <Briefcase size={15} aria-hidden="true" />
            <span>{selected.logLabel}</span>
          </div>
          <h1 className="experience-page-title">{selected.pageTitle}</h1>
          <p className="experience-page-subtitle">{selected.subtitle}</p>
        </header>

        <div className="experience-body">
          {selected.entries.map((entry, index) => (
            <article className="experience-entry" key={index}>
              <div className="experience-entry-top">
                <div className="experience-title-group">
                  <span className="experience-index" aria-hidden="true">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="experience-job-title">
                    <span>{entry.title}</span>
                    {entry.link && (
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="company-icon-link"
                        aria-label={entry.title}
                      >
                        <Globe className="company-icon" size={17} />
                      </a>
                    )}
                  </h3>
                </div>

                <span className="experience-job-dates">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{entry.dates}</span>
                </span>
              </div>

              <ul className="experience-job-details">
                {entry.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}