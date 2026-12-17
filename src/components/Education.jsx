
function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <div className="section-heading">
          <span className="section-tag">MI FORMACIÓN</span>
          <h2>
            Educación y <span>aprendizaje.</span>
          </h2>
          <p>
            Mi camino académico y mi compromiso con el
            aprendizaje continuo en el mundo tecnológico.
          </p>
        </div>

        <div className="education-grid">

          <article className="education-card">
            <div className="education-icon">
              <span>01</span>
            </div>

            <div className="education-info">
              <span className="education-label">
                FORMACIÓN UNIVERSITARIA
              </span>

              <h3>Ingeniería de Sistemas</h3>

              <h4>Universidad de Ibagué</h4>

              <p>
                Formación en desarrollo de software,
                programación, bases de datos, estructuras
                de datos y fundamentos de ingeniería.
              </p>

              <div className="education-footer">
                <span>Estudiante universitario</span>
                <span className="education-status">
                  En curso
                </span>
              </div>
            </div>
          </article>

          <article className="education-card learning-card">
            <div className="education-icon">
              <span>02</span>
            </div>

            <div className="education-info">
              <span className="education-label">
                FORMACIÓN COMPLEMENTARIA
              </span>

              <h3>Aprendizaje continuo</h3>

              <h4>Desarrollo y análisis de datos</h4>

              <p>
                Fortalecimiento de conocimientos mediante
                cursos, proyectos prácticos y aprendizaje
                autónomo en herramientas tecnológicas.
              </p>

              <div className="education-footer">
                <span>Formación independiente</span>
                <span className="education-status">
                  Continuo
                </span>
              </div>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}

export default Education;
