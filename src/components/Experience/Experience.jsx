import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">

      <h2 className="section-title">Experience</h2>

      <p className="experience-subtitle">
        My professional journey and hands-on experience in software development.
      </p>

      <div className="timeline">

        {/* Harvtech */}

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="timeline-date">Present</span>

            <h3>Software & Web Development Intern</h3>

            <h4>Harvtech Pvt. Ltd.</h4>

            <p>
              Developing mobile and web applications using Kotlin,
              FastAPI, SQLite, and REST APIs. Working on IoT-based
              solutions involving GPS integration, device monitoring,
              backend services, and real-time application features.
            </p>

          </div>

        </div>

        {/* Velandev Trainee */}

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="timeline-date">
              Aug 2025 – Oct 2025
            </span>

            <h3>Web Development Trainee</h3>

            <h4>Velandev Solutions</h4>

            <p>
              Received intensive training in React.js, component-based
              architecture, Hooks, state management, props, routing,
              and responsive UI development through practical projects.
            </p>

          </div>

        </div>

        {/* Velandev Intern */}

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="timeline-date">
              Jun 2025 – Jul 2025
            </span>

            <h3>Web Development Intern (Team Lead)</h3>

            <h4>Velandev Solutions</h4>

            <p>
              Led a development team while building real-world web
              applications using HTML, CSS, JavaScript, Python,
              Django, Git, and GitHub. Coordinated development
              tasks and ensured timely project delivery.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;