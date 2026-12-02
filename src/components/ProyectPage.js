import React, { useState } from 'react';
import { Globe, Github, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import LanguageToggle from './LanguageToggle';
import './ProyectPage.css';

import snakeGameImg from '../assets/images/snake-game.png';
import rpsGameImg from '../assets/images/piedra-papel-tijera-game.png';
import latableduchefImg from '../assets/images/La Table Du Chef.png';
import repuestosuruguayImg from '../assets/images/Repuestos Uruguay.png';
import femautoImg from '../assets/images/Femauto.png';
import disneyImg from '../assets/images/Disney.png';
import princessPeachImg from '../assets/images/Princess-Peach.png';
import lamiradadetualmaImg from '../assets/images/La-Mirada-De-Tu-Alma.png';
import taskImg from '../assets/images/task-app.png';
import macarmideliImg from '../assets/images/macarmideli.png';
import movieHubImg from '../assets/images/peliculas.png';
import lejosDeCasaImg from '../assets/images/lejos-de-casa.png';
import ClimaImg from '../assets/images/Clima.png';
import CafeteriaImg from '../assets/images/cafeteria.png';
import StockTrackerImg from '../assets/images/proyecto.png';
import proyectoFlowImg from '../assets/images/proyectoFlow.png';

function VibrantProjectsIcon() {
  return (
    <svg
      className="project-hero-icon-svg"
      viewBox="0 0 32 32"
      width="32"
      height="32"
      aria-hidden="true"
    >
      <path
        d="M16 4 C9.2 4 4 9 4 15.2 C4 21.5 9.2 25.5 14 25.5 C16 25.5 17 24.2 17 22.8 C17 21.7 16.3 20.8 16.3 19.8 C16.3 18.4 17.5 17.3 19 17.3 H22.8 C26 17.3 28 15.1 28 12 C28 7.4 22.5 4 16 4 Z"
        fill="#fde68a"
        stroke="#1e1b4b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="11.5" cy="10.8" r="2.1" fill="#fb7185" />
      <circle cx="17.2" cy="9.6" r="2.1" fill="#38bdf8" />
      <circle cx="22" cy="12.6" r="2.1" fill="#34d399" />
      <circle cx="9.8" cy="16.2" r="2.1" fill="#f59e0b" />
      <path
        d="M25.5 4.5 L26.4 6.8 L28.7 7.7 L26.4 8.6 L25.5 10.9 L24.6 8.6 L22.3 7.7 L24.6 6.8 Z"
        fill="#5eead4"
      />
    </svg>
  );
}

function GuideMascot({ bubbleText }) {
  return (
    <div className="guide-mascot-box" role="status" aria-live="polite">
      <div className="guide-mascot-avatar" aria-hidden="true">
        <svg viewBox="0 0 96 96" width="76" height="76">
          <circle cx="48" cy="52" r="34" fill="#ede9fe" />
          <path
            d="M27 36 C27 16, 69 16, 69 36 C72 50, 70 60, 65 64 L31 64 C26 60, 24 50, 27 36 Z"
            fill="#6b442a"
            stroke="#1e1b4b"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <rect
            x="31"
            y="26"
            width="34"
            height="30"
            rx="10"
            fill="#f3c69f"
            stroke="#1e1b4b"
            strokeWidth="2.6"
          />
          <path
            d="M31 35 C34 25, 62 25, 65 35 C58 30, 52 30, 48 35 C44 30, 38 30, 31 35 Z"
            fill="#6b442a"
            stroke="#1e1b4b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="41" cy="41" r="2.6" fill="#1e1b4b" />
          <circle cx="55" cy="41" r="2.6" fill="#1e1b4b" />
          <ellipse cx="37" cy="46" rx="3" ry="1.8" fill="#fb7185" opacity="0.7" />
          <ellipse cx="59" cy="46" rx="3" ry="1.8" fill="#fb7185" opacity="0.7" />
          <path
            d="M43 49 Q48 53 53 49"
            fill="none"
            stroke="#1e1b4b"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect
            x="33"
            y="58"
            width="30"
            height="20"
            rx="6"
            fill="#2dd4bf"
            stroke="#1e1b4b"
            strokeWidth="2.5"
          />
          <path
            className="guide-wave-arm"
            d="M62 63 L75 53 L79 58 L65 69 Z"
            fill="#f3c69f"
            stroke="#1e1b4b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="guide-speech-bubble">
        <span className="guide-sparkle" aria-hidden="true">✦</span>
        <p className="guide-speech-text">{bubbleText}</p>
      </div>
    </div>
  );
}

export default function ProyectPage({ language, onLanguageChange }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openQuestKeys, setOpenQuestKeys] = useState({
    personal: 0,
    professional: 0,
  });
  const [burstKey, setBurstKey] = useState(null);

  const content = {
    es: {
      pageTitle: 'Mis Proyectos ',
      levelPrefix: 'NIVEL',
      tapHint: '¡Pulsa el nodo para desplegar info!',
      subtitle: 'Explora mis creaciones, experimentos interactivos y desarrollos web.',
      backButton: '← Volver al CV',
      personalProjectsTitle: 'Proyectos Personales',
      professionalProjectsTitle: 'Proyectos Profesionales',
      buttonView: 'Ver proyecto',
      buttonCode: 'Código Fuente',
      guideMessages: {
        all: '¡Hola! Sigue las serpentitas de proyectos personales y profesionales: ¡pulsa cada nodo para hacer estallar su info!',
        personal: '¡Sigue la serpentita personal! Pulsa cada nivel para desplegar su captura, descripción y enlaces.',
        professional: '¡Sigue la serpentita profesional! Pulsa en el nombre de cada proyecto para ver sus detalles y enlace.',
      },
      filters: {
        all: 'Todos',
        personal: 'Personales',
        professional: 'Profesionales',
      },
      personalProjects: [
        {
          title: 'MacarmiDeli',
          description: `Sitio web oficial de pastelería artesanal, desarrollado con React, TypeScript y Tailwind CSS ademas se realizo la integración de formularios de contacto/pedidos.`,
          image: macarmideliImg,
          link: 'https://macarmideli.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/web-restaurante',
        },
        {
          title: 'La Mirada De Tu Alma',
          description: `Este es un componente de contacto en React, diseñado para la web de La Mirada de tu Alma. Combina una estética mística y moderna con ilustraciones y un formulario de contacto, creado con la potencia de React, Vite y la flexibilidad de Tailwind CSS.`,
          image: lamiradadetualmaImg,
          link: 'https://lamiradadetualma.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/la-mirada-de-tu-alma?tab=readme-ov-file',
        },
        {
          title: 'Snake Game',
          description: `Juego clásico de la serpiente desarrollado con React, JavaScript, HTML y CSS. Interactivo, rápido y perfecto para practicar lógica, eventos del teclado y manejo de estado.`,
          image: snakeGameImg,
          link: 'https://admirable-mousse-027031.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Juego-Snake',
        },
        {
          title: 'Piedra, Papel o Tijera',
          description: `Juego interactivo donde compites contra el sistema. Elige una figura y descubre si ganas, pierdes o empatas. ¡Juega tantas veces como quieras!`,
          image: rpsGameImg,
          link: 'https://rock-paper-scissors-arena.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Juego-piedra-papel-tijera',
        },
        {
          title: 'Princess Peach Showtime',
          description: `Página web informativa sobre el videojuego de Nintendo, Princess Peach Showtime. Creada con React, Vite y CSS, explora personajes, escenarios y la fecha de lanzamiento.`,
          image: princessPeachImg,
          link: 'https://peach-showtime-page.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/landing-react',
        },
        {
          title: 'Buscador Disney',
          description: `Un buscador interactivo donde al seleccionar una letra del abecedario, puedes descubrir si existen personajes de Disney que comiencen con esa letra. Si los hay, se muestra una foto y una breve descripción.`,
          image: disneyImg,
          link: 'https://genuine-biscochitos-a2635d.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Api-Disney',
        },
        {
          title: 'Task App',
          description: `Proyecto de lista de tareas completo, desarrollado con React y TypeScript. Demuestra habilidades en la gestión de estados con useReducer, el manejo de la API del navegador con useEffect y la creación de una interfaz de usuario limpia y responsiva.`,
          image: taskImg,
          link: 'https://my-list-task-app.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/tasks-app?tab=readme-ov-file#una-aplicaci%C3%B3n-de-lista-de-tareas-simple-y-eficiente-construida-con-react-y-typescript',
        },
        {
          title: 'MovieHub',
          description: `Simulación de cartelera de cine con un diseño moderno y oscuro, construida con React, TypeScript y Tailwind CSS. Muestra la cartelera completa con horarios y simulación de venta de boletos. Incluye página de detalle con tráiler integrado.`,
          image: movieHubImg,
          link: 'https://movie-hub-cartelera.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/movie-hub',
        },
        {
          title: 'Atmos',
          description: `Aplicación del clima moderna desarrollada con React y Vite que permite consultar el tiempo en tiempo real de cualquier ciudad. Incluye información detallada como temperatura, sensación térmica, humedad, viento y pronóstico, con una interfaz responsive y una experiencia de usuario intuitiva.`,
          image: ClimaImg,
          link: 'https://atmos-weather-app-ts.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Atmos',
        },
        {
          title: 'Coffee House',
          description: `Aplicación web moderna y elegante desarrollada para una cafetería artesanal. Cuenta con un menú interactivo en tiempo real conectado a una base de datos en la nube, galerías de imágenes y una interfaz completamente responsive diseñada con un enfoque en el rendimiento y la experiencia de usuario`,
          image: CafeteriaImg,
          link: 'https://coffeehouse-project.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/coffee-house',
        },
        {
          title: 'StockTracker',
          description: `Aplicación web moderna desarrollada para el seguimiento de activos. Cuenta con un sistema de consulta de cotizaciones y base de datos, métricas detalladas de mercado y una interfaz completamente responsive`,
          image: StockTrackerImg,
          link: 'https://stock-tracke-app.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/stock-tracker/tree/main',
        },
        {
          title: 'Proyecto Flow',
          description: `Herramienta para la organización de tareas distribuidas en columnas de Por Hacer, En Proceso y Hecho`,
          image: proyectoFlowImg,
          link: 'https://app-project-flow.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/project-flow',
        },
      ],
      professionalProjects: [
        /*
        {
          title: 'La Table Du Chef',
          description: `Desarrollo de una página web en WordPress para un centro de formación. Mi contribución fue la maquetación y publicación del sitio web.`,
          image: latableduchefImg,
          link: 'https://latableduchef.es/',
        },
        */
        {
          title: 'Asociacion Lejos De Casa',
          description: `Desarrollo de la web oficial para una organización sin fines de lucro, brindando apoyo a migrantes. Construida como una SPA utilizando React, Vite, TypeScript, y Tailwind CSS, con enfoque en la integración y la convivencia intercultural.`,
          image: lejosDeCasaImg,
          link: 'https://asociacionlejosdecasa.org/',
        },
        {
          title: 'Repuestos Uruguay',
          description: `Creación de la página web de la empresa utilizando HTML, CSS, JavaScript, Python y Bootstrap para mejorar la presencia digital y la interacción con los clientes.`,
          image: repuestosuruguayImg,
          link: 'https://repuestosuruguay.es/',
        },
        {
          title: `Taller Femauto`,
          description: `Realización de módulos y actualización de la web del taller utilizando HTML, CSS, Python y Bootstrap.`,
          image: femautoImg,
          link: 'https://www.tallerfemauto.es/',
        },
      ],
    },
    en: {
      pageTitle: 'My Projects',
      levelPrefix: 'LEVEL',
      tapHint: 'Tap the node to pop open info!',
      subtitle: 'Explore my creations, interactive experiments, and web builds.',
      backButton: '← Back to CV',
      personalProjectsTitle: 'Personal Projects',
      professionalProjectsTitle: 'Professional Projects',
      buttonView: 'View Project',
      buttonCode: 'Source Code',
      guideMessages: {
        all: 'Hi! Follow both the personal and professional snake trails: tap any node to pop open its info!',
        personal: 'Follow the personal snake trail! Tap any level to pop open its preview, details, and links.',
        professional: 'Follow the professional snake trail! Tap any project name to pop open its details and link.',
      },
      filters: {
        all: 'All',
        personal: 'Personal',
        professional: 'Professional',
      },
      personalProjects: [
        {
          title: 'MacarmiDeli',
          description: `Official website for artisanal pastry, developed with React, TypeScript and Tailwind CSS, and also integrated contact/order forms.`,
          image: macarmideliImg,
          link: 'https://macarmideli.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/web-restaurante',
        },
        {
          title: 'La Mirada De Tu Alma',
          description: `This is a contact component in React, designed for the "La Mirada de tu Alma" website. It combines a mystical and modern aesthetic with illustrations and a contact form, created with the power of React, Vite, and the flexibility of Tailwind CSS.`,
          image: lamiradadetualmaImg,
          link: 'https://lamiradadetualma.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/la-mirada-de-tu-alma?tab=readme-ov-file',
        },
        {
          title: 'Snake Game',
          description: `Classic snake game developed with React, JavaScript, HTML, and CSS. Interactive, fast, and perfect for practicing logic, keyboard events, and state management.`,
          image: snakeGameImg,
          link: 'https://admirable-mousse-027031.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Juego-Snake',
        },
        {
          title: 'Rock, Paper, Scissors',
          description: `Interactive game where you compete against the system. Choose a shape and see if you win, lose, or draw. Play as many times as you like!`,
          image: rpsGameImg,
          link: 'https://rock-paper-scissors-arena.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Juego-piedra-papel-tijera',
        },
        {
          title: 'Princess Peach Showtime',
          description: `An informative website about the Nintendo video game, Princess Peach Showtime. Created with React, Vite, and CSS, it explores characters, stages, and the release date.`,
          image: princessPeachImg,
          link: 'https://peach-showtime-page.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/landing-react',
        },
        {
          title: 'Disney Finder',
          description: `An interactive search tool where you can select a letter of the alphabet to discover if there are Disney characters whose names start with that letter. If so, a photo and a brief description are displayed.`,
          image: disneyImg,
          link: 'https://genuine-biscochitos-a2635d.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Api-Disney',
        },
        {
          title: 'Task App',
          description: `A complete to-do list project developed with React and TypeScript. This project demonstrates skills in state management using useReducer, handling browser APIs with useEffect, and creating a clean, responsive user interface.`,
          image: taskImg,
          link: 'https://my-list-task-app.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/tasks-app?tab=readme-ov-file#una-aplicaci%C3%B3n-de-lista-de-tareas-simple-y-eficiente-construida-con-react-y-typescript',
        },
        {
          title: 'MovieHub',
          description: `A movie billboard simulation web application built with React, TypeScript, and Tailwind CSS, featuring a modern, dark design and amber gold accents. It displays the full movie catalog with showtimes and ticket purchase simulation.`,
          image: movieHubImg,
          link: 'https://movie-hub-cartelera.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/movie-hub',
        },
        {
          title: 'Atmos',
          description: `Modern weather application built with React and Vite that allows users to check real-time weather conditions for any city. It provides detailed information such as temperature, feels-like temperature, humidity, wind speed, and weather forecasts, all presented through a responsive interface and an intuitive user experience.`,
          image: ClimaImg,
          link: 'https://atmos-weather-app-ts.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/Atmos',
        },
        {
          title: 'Coffee House',
          description: `A modern and elegant web application developed for an artisanal coffee shop. It features a real-time interactive menu connected to a cloud database, image galleries, and a fully responsive interface designed with a focus on performance and user experience.`,
          image: CafeteriaImg,
          link: 'https://coffeehouse-project.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/coffee-house',
        },
        {
          title: 'StockTracker',
          description: `Modern web application developed for asset tracking. It features a quote lookup system and database, detailed market metrics, and a fully responsive interface.`,
          image: StockTrackerImg,
          link: 'https://stock-tracke-app.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/stock-tracker/tree/main',
        },
        {
          title: 'Proyecto Flow',
          description: `Tool for organizing tasks into columns for To Do, In Progress, and Done`,
          image: proyectoFlowImg,
          link: 'https://app-project-flow.netlify.app/',
          codeLink: 'https://github.com/CarolinaOM/project-flow',
        },
      ],
      professionalProjects: [
        /*
        {
          title: 'La Table Du Chef',
          description: `WordPress website development for a training center. My contribution was the layout and publication of the page.`,
          image: latableduchefImg,
          link: 'https://latableduchef.es/',
        },
        */
        {
          title: 'Asociacion Lejos De Casa',
          description: `Official website development for a non-profit organization providing support to migrants. Built as an SPA using React, Vite, TypeScript, and Tailwind CSS, focusing on integration and intercultural coexistence.`,
          image: lejosDeCasaImg,
          link: 'https://asociacionlejosdecasa.org/',
        },
        {
          title: 'Repuestos Uruguay',
          description: `Creation of the company's website using HTML, CSS, JavaScript, Python, and Bootstrap to improve digital presence and customer interaction.`,
          image: repuestosuruguayImg,
          link: 'https://repuestosuruguay.es/',
        },
        {
          title: `Taller Femauto`,
          description: `Development of modules and updates for the workshop website using HTML, CSS, Python, and Bootstrap.`,
          image: femautoImg,
          link: 'https://www.tallerfemauto.es/',
        },
      ],
    },
  };

  const selected = content[language] || content['es'];

  const getButtonClass = (title) => {
    const blueProjects = [
      'Buscador Disney',
      'Disney Finder',
      'Snake Game',
      'La Table Du Chef',
      'La Mirada De Tu Alma',
      'Task App',
      'Repuestos Uruguay',
      'Atmos',
      'StockTracker',
    ];
    const greenProjects = [
      'Piedra, Papel o Tijera',
      'Rock, Paper, Scissors',
      'Princess Peach Showtime',
      'MacarmiDeli',
      'MovieHub',
      'Asociacion Lejos De Casa',
      'Taller Femauto',
      'Coffee House',
      'proyecto Flow',
      'Proyecto Flow',
    ];

    if (blueProjects.includes(title)) {
      return 'blue-gradient-button';
    }
    if (greenProjects.includes(title)) {
      return 'green-gradient-button';
    }
    return 'purple-gradient-button';
  };

  const handleToggleQuest = (sectionKey, index) => {
    const uniqueKey = `${sectionKey}-${index}`;
    setOpenQuestKeys((prev) => ({
      ...prev,
      [sectionKey]: prev[sectionKey] === index ? null : index,
    }));
    setBurstKey(uniqueKey);
    setTimeout(() => {
      setBurstKey((curr) => (curr === uniqueKey ? null : curr));
    }, 520);
  };

  const renderSnakeTrail = (projects, sectionKey) => {
    return (
      <div className={`snake-trail-wrapper snake-trail-wrapper--${sectionKey}`}>
        <svg
          className="snake-svg-path"
          viewBox="0 0 600 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M150 65 C360 65, 240 210, 450 210 C540 210, 480 355, 150 355"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="16 14"
          />
          <path
            d="M150 65 C360 65, 240 210, 450 210 C540 210, 480 355, 150 355"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="8 22"
          />
        </svg>

        <div className="snake-stops-list">
          {projects.map((project, index) => {
            const isOpen = openQuestKeys[sectionKey] === index;
            const isBurst = burstKey === `${sectionKey}-${index}`;
            const alignmentClass = index % 2 === 0 ? 'snake-stop--left' : 'snake-stop--right';

            return (
              <div className={`snake-stop ${alignmentClass}`} key={index}>
                <button
                  type="button"
                  className={`snake-node-btn ${isOpen ? 'is-open' : ''} ${isBurst ? 'is-burst' : ''}`}
                  onClick={() => handleToggleQuest(sectionKey, index)}
                  aria-expanded={isOpen}
                >
                  <span className="snake-burst-ring" aria-hidden="true">✦💥✦</span>
                  <span className="snake-node-badge">
                    {selected.levelPrefix} {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="snake-node-title">{project.title}</span>
                  <span className="snake-node-toggle" aria-hidden="true">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>

                {!isOpen && (
                  <span className="snake-tap-hint">{selected.tapHint}</span>
                )}

                {isOpen && (
                  <div className="snake-detail-panel">
                    <div className="snake-detail-inner">
                      <div className="snake-detail-media">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="snake-detail-img"
                        />
                      </div>

                      <div className="snake-detail-content">
                        <div className="snake-detail-header">
                          <Sparkles size={16} className="snake-detail-spark" aria-hidden="true" />
                          <h4 className="snake-detail-title">{project.title}</h4>
                        </div>
                        <p className="snake-detail-desc">{project.description}</p>
                        <div className="button-container snake-detail-actions">
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`project-button ${getButtonClass(project.title)}`}
                            >
                              <Globe size={17} className="project-btn-icon" />
                              <span>{selected.buttonView}</span>
                            </a>
                          )}
                          {project.codeLink && (
                            <a
                              href={project.codeLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`project-button ${getButtonClass(project.title)}`}
                            >
                              <Github size={17} className="project-btn-icon" />
                              <span>{selected.buttonCode}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="project-page-container">
      <div className="project-page-inner">
        <div className="page-header">
          <Link to="/" className="back-button green-gradient-button">
            {selected.backButton}
          </Link>

          <div className="project-lang-box">
            <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
          </div>
        </div>

        <header className="project-hero">
          <h1 className="project-page-title">
            <VibrantProjectsIcon />
            <span>{selected.pageTitle}</span>
          </h1>
          <p className="project-page-subtitle">{selected.subtitle}</p>

          <div className="project-filter-bar" role="group" aria-label="Project filter">
            <button
              type="button"
              className={`project-filter-btn ${activeFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              {selected.filters.all} ({selected.personalProjects.length + selected.professionalProjects.length})
            </button>
            <button
              type="button"
              className={`project-filter-btn ${activeFilter === 'personal' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('personal')}
            >
              {selected.filters.personal} ({selected.personalProjects.length})
            </button>
            <button
              type="button"
              className={`project-filter-btn ${activeFilter === 'professional' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('professional')}
            >
              {selected.filters.professional} ({selected.professionalProjects.length})
            </button>
          </div>

          <GuideMascot bubbleText={selected.guideMessages[activeFilter]} />
        </header>

        <div className="projects-body">
          {(activeFilter === 'all' || activeFilter === 'personal') && (
            <section className="project-group-section">
              <h2 className="section-subtitle">{selected.personalProjectsTitle}</h2>
              {renderSnakeTrail(selected.personalProjects, 'personal')}
            </section>
          )}

          {(activeFilter === 'all' || activeFilter === 'professional') && (
            <section className="project-group-section">
              <h2 className="section-subtitle">{selected.professionalProjectsTitle}</h2>
              {renderSnakeTrail(selected.professionalProjects, 'professional')}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}