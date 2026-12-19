import { useEffect, useRef, useState } from "react";

import {
  Code2,
  Mail,
  ArrowUpRight,
  ArrowDown,
  Download,
  ChartNoAxesCombined,
  Menu,
  X,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Hero() {
  const [cvOpen, setCvOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cvRef = useRef(null);

  // Cierra el selector de CV al hacer clic fuera o presionar Escape
  useEffect(() => {
    if (!cvOpen) return;

    const handleClickOutside = (event) => {
      if (cvRef.current && !cvRef.current.contains(event.target)) {
        setCvOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setCvOpen(false);
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [cvOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <section className="hero" id="home">

      {/* NAVBAR */}
      <nav className="navbar">

        <a href="#home" className="logo">
          DR<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
          <a href="#about" onClick={closeMenu}>Sobre mí</a>
          <a href="#skills" onClick={closeMenu}>Habilidades</a>
          <a href="#projects" onClick={closeMenu}>Proyectos</a>
          <a href="#education" onClick={closeMenu}>Educación</a>
          <a href="#contact" onClick={closeMenu}>Contacto</a>
        </div>

        <a href="#contact" className="nav-button">
          Hablemos <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </nav>

      {/* HERO CONTENT */}
      <div className="hero-content">

        {/* TEXT */}
        <div className="hero-text">

          <span className="availability">
            <span className="status-dot"></span>
            Disponible para oportunidades
          </span>

          <p className="greeting">
            HOLA, SOY
          </p>

          <h1>
            Daniel <span>Remolina.</span>
          </h1>

          <h2>
            Software Developer <span>&</span> Data Analyst
          </h2>

          <p className="description">
            Soy un apasionado por la tecnología, el desarrollo
            de software y el análisis de datos. Me gusta
            transformar ideas en soluciones digitales,
            aprender constantemente y crear proyectos
            que generen valor.
          </p>

          {/* BUTTONS */}
          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Ver proyectos
              <ArrowDown size={18} />
            </a>

            {/* CV DROPDOWN */}
            <div
              className={`cv-dropdown ${cvOpen ? "open" : ""}`}
              ref={cvRef}
            >

              <button
                type="button"
                className="secondary-button cv-trigger"
                aria-label="Seleccionar hoja de vida"
                aria-expanded={cvOpen}
                aria-controls="cv-options"
                onClick={() => setCvOpen((open) => !open)}
              >
                Descargar CV
                <Download size={18} />
              </button>

              <div className="cv-options" id="cv-options">

                <a
                  href="/cv/CV_Daniel_Remolina.pdf"
                  download="CV-Daniel-Remolina-Desarrollador.pdf"
                  onClick={() => setCvOpen(false)}
                >
                  <Code2 size={18} />

                  <span>
                    Desarrollador de Software
                  </span>

                  <Download size={16} />
                </a>

                <a
                  href="/cv/CV%20Daniel%20Remolina%20%E2%80%93%20Data%20Analyst.pdf"
                  download="CV-Daniel-Remolina-Data-Analyst.pdf"
                  onClick={() => setCvOpen(false)}
                >
                  <ChartNoAxesCombined size={18} />

                  <span>
                    Data Analyst
                  </span>

                  <Download size={16} />
                </a>

              </div>

            </div>

          </div>

          {/* SOCIAL LINKS */}
          <div className="social-links">

            <a
              href="https://github.com/DanielRemolina-pro"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/daniel-david-remolina-pinzon-0443a63ab"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={19} />
            </a>

            <a
              href="mailto:danielremo3214@gmail.com"
              aria-label="Correo electrónico"
            >
              <Mail size={20} />
            </a>

          </div>

        </div>

        {/* PROFILE IMAGE */}
        <div className="hero-image">

          <div className="image-glow"></div>

          <div className="photo-container">

            <img
              src="/images/profile.webp"
              alt="Daniel Remolina - Software Developer"
              className="profile-photo"
            />

          </div>

          {/* DEVELOPER BADGE */}
          <div className="developer-badge">

            <div className="developer-icon">
              <Code2 size={21} />
            </div>

            <div className="developer-info">
              <strong>Developer</strong>
              <span>Building digital solutions</span>
            </div>

            <span className="developer-status"></span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;