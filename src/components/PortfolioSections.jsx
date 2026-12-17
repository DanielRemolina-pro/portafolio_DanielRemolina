import {
  UserRound,
  Code2,
  Database,
  BarChart3,
  Globe,
  GraduationCap,
  Mail,
  ArrowUpRight,
  FileCode2,
  BriefcaseBusiness,
  BrainCircuit,
  Server,
  MapPin,
  Award,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function PortfolioSections() {
  const skills = [
    {
      title: "Desarrollo",
      icon: <Code2 />,
      items: ["Python", "Java", "JavaScript", "React", "HTML", "CSS"]
    },
    {
      title: "Bases de datos",
      icon: <Database />,
      items: ["PostgreSQL", "SQL", "Modelado de datos", "Consultas SQL"]
    },
    {
      title: "Data Analytics",
      icon: <BarChart3 />,
      items: ["Pandas", "NumPy", "Matplotlib", "Limpieza de datos", "Visualización"]
    },
    {
      title: "Herramientas",
      icon: <BrainCircuit />,
      items: ["Git", "GitHub", "VS Code", "Power BI"]
    }
  ];

  const projects = [
    {
      number: "01",
      title: "Inmobiliaria Remolina",
      category: "Desarrollo web",
      description:
        "Plataforma web para consultar y administrar propiedades inmobiliarias: API REST con autenticación de usuarios, favoritos, filtros por tipo, ciudad y precio, y gestión del catálogo para administradores. Desarrollada con metodología Scrum.",
      technologies: ["Python", "Django REST", "JavaScript", "PostgreSQL"],
      github: "https://github.com/DanielRemolina-pro/Inmobiliaria-Remolina",
      icon: <Globe />
    },
    {
      number: "02",
      title: "Tamales y Lechona",
      category: "Backend / API REST",
      description:
  "Proyecto en equipo: sistema de gestión para una distribuidora de tamales y lechona. API REST con autenticación JWT para productos, pedidos, proveedores, usuarios y movimientos, documentada con OpenAPI y lista para desplegar con Docker.",
      technologies: ["Java", "Spring Boot", "MongoDB", "JWT", "Docker"],
      github: "https://github.com/Azardep00/Distribuidoras---Tamales-y-Lechona",
      icon: <Server />
    },
    {
      number: "03",
      title: "Portafolio profesional",
      category: "Frontend",
      description:
        "Este mismo sitio: diseño oscuro y responsive, secciones de perfil, habilidades y proyectos, y selector de descarga para mis dos hojas de vida (Software Developer y Data Analyst).",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      github: "https://github.com/DanielRemolina-pro/portafolio_DanielRemolina",
      icon: <FileCode2 />
    }
  ];

  return (
    <>
      {/* SOBRE MI */}
      <section className="section about-section" id="about">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">CONÓCEME</span>
            <h2>Sobre <span>mí.</span></h2>
            <p>Un poco de mi historia y lo que me apasiona.</p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <div className="about-icon">
                <UserRound />
              </div>

              <h3>Hola, soy Daniel.</h3>

              <p>
                Soy estudiante de Ingeniería de Sistemas de la
                Universidad de Ibagué, apasionado por la tecnología,
                el desarrollo de software y el análisis de datos.
              </p>

              <p>
                Me interesa crear soluciones digitales que resuelvan
                problemas reales. Disfruto aprender nuevas tecnologías,
                enfrentar retos y convertir ideas en proyectos.
              </p>

              <p>
                Actualmente estoy enfocado en fortalecer mis habilidades
                técnicas y adquirir experiencia profesional en el
                mundo del desarrollo y los datos.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <Code2 />
                <h3>Software</h3>
                <p>Desarrollo de soluciones digitales.</p>
              </div>

              <div className="stat-card">
                <Database />
                <h3>Data Analytics</h3>
                <p>Exploración y análisis de información.</p>
              </div>

              <div className="stat-card">
                <BrainCircuit />
                <h3>Aprendizaje</h3>
                <p>Siempre buscando nuevos desafíos.</p>
              </div>

              <div className="stat-card">
                <BriefcaseBusiness />
                <h3>Proyección</h3>
                <p>En búsqueda de oportunidades profesionales.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* HABILIDADES */}
      <section className="section skills-section" id="skills">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">TECNOLOGÍAS</span>
            <h2>Mis <span>habilidades.</span></h2>
            <p>Herramientas y conocimientos que utilizo.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={index}>
                <div className="skill-title">
                  <div className="skill-icon">{skill.icon}</div>
                  <h3>{skill.title}</h3>
                </div>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROYECTOS */}
      <section className="section projects-section" id="projects">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">MI TRABAJO</span>
            <h2>Proyectos <span>destacados.</span></h2>
            <p>Algunos de los proyectos que quiero compartir.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>

                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <div className="project-icon">{project.icon}</div>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub size={17} /> GitHub
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ver demo <ArrowUpRight size={17} />
                    </a>
                  )}
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* EDUCACION */}
      <section className="section education-section" id="education">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">MI FORMACIÓN</span>
            <h2>Educación y <span>aprendizaje.</span></h2>
            <p>Mi camino de formación profesional.</p>
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap />
            </div>

            <div className="education-info">
              <span className="education-date">FORMACIÓN ACADÉMICA</span>
              <h3>Ingeniería de Sistemas</h3>
              <h4>Universidad de Ibagué</h4>

              <p>
                Formación en programación, desarrollo de software,
                bases de datos, matemáticas y tecnologías de la información.
              </p>

              <span className="education-status">
                <span></span> En curso
              </span>
            </div>
          </div>

          <div className="education-note">
            <Award />
            <p>
              También puedes encontrar mis certificaciones y cursos
              complementarios en mi perfil profesional.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACTO */}
      <section className="section contact-section" id="contact">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">HABLEMOS</span>
            <h2>Construyamos algo <span>juntos.</span></h2>

            <p>
              Estoy interesado en conocer nuevas oportunidades,
              colaborar en proyectos y seguir creciendo profesionalmente.
            </p>
          </div>

          <div className="contact-card">
            <h3>¿Tienes una oportunidad para mí?</h3>

            <p>
              Si buscas un desarrollador junior, un perfil de análisis
              de datos o simplemente quieres conversar sobre tecnología,
              estaré encantado de escucharte.
            </p>

            <a
              href="mailto:danielremo3214@gmail.com"
              className="contact-button"
            >
              <Mail size={18} />
              Enviarme un correo
              <ArrowUpRight size={18} />
            </a>

            <div className="contact-details">
              <div>
                <MapPin />
                <span>Ibagué, Colombia</span>
              </div>

              <div>
                <Mail />
                <span>danielremo3214@gmail.com</span>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/DanielRemolina-pro"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/daniel-david-remolina-pinzon-0443a63ab"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Daniel Remolina.
          Todos los derechos reservados.
        </p>

        <a href="#home">Volver arriba ↑</a>
      </footer>
    </>
  );
}

export default PortfolioSections;