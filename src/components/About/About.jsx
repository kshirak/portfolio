import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <h2 className="section-title">About Me</h2>

        <div className="about-grid">

          <div className="card">
            <h3>Education</h3>
            <p>BE Computer Science Engineering</p>
          </div>

          <div className="card">
            <h3>Current Role</h3>
            <p>Android app development Intern</p>
            <p>Harvtech Pvt. Ltd.</p>
          </div>

          <div className="card">
            <h3>College</h3>
            <p>Saveetha Engineering College</p>
          </div>

          <div className="card">
            <h3>Location</h3>
            <p>Chennai, India</p>
          </div>

        </div>

        <div className="tech-stack">

          <h3>Tech I'm Working With</h3>

          <div className="tech-list">
            <span>React</span>
            <span>Java</span>
            <span>Spring Boot</span>
            <span>Python</span>
            <span>Kotlin</span>
            <span>Django</span>
            <span>Flask</span>
            <span>SQL</span>
            <span>REST APIs</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;