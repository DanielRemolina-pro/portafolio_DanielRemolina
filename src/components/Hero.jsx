
import {
  Code2,
  Mail,
  ArrowDown,
  Download,
  ArrowUpRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Navegación */}
      <nav className="navbar">
        <a href="#home" className="logo">
          DR<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">Sobre mí</a>
          <a href="#skills">Habilidades</a>
          <a href="#projects">Proyectos</a>
          <a href="#contact">Contacto</a>
        </div>

        <a href="#contact" className="nav-button">
          Hablemos <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* Presentación principal */}
      <div className="hero-content">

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

          {/* Botones */}
          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Ver proyectos
              <ArrowDown size={18} />
            </a>

            <a
              href="/cv/Daniel-Remolina-CV.pdf"
              className="secondary-button"
              download
            >
              Descargar CV
              <Download size={18} />
            </a>

          </div>

          {/* Redes sociales */}
          <div className="social-links">

            <a
              href="https://github.com/DanielRemolina-pro"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:danielremo3214@gmail.com"
              aria-label="Enviar correo"
            >
              <Mail />
            </a>

          </div>

        </div>

        {/* Fotografía */}
        <div className="hero-image">

          <div className="image-glow"></div>

          <div className="photo-container">
            <img
              src="/images/profile.webp"
              alt="Daniel Remolina - Software Developer"
              className="profile-photo"
            />
          </div>

          <div className="floating-card">
            <Code2 size={20} />
            <div>
              <strong>Developer</strong>
              <span>Building digital solutions</span>
            </div>
          </div>

        </div>

      </div>

      {/* Indicador inferior */}
      <div className="scroll-indicator">
        <span></span>
        Desliza para conocer más
      </div>

    </section>
  );
}

export default Hero;
