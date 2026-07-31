import "./Skills.css";

import {
  FaReact,
  FaJava,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiDjango,
  SiFlask,
  SiMysql,
  SiSqlite,
  SiPostman,
} from "react-icons/si";

function Skills() {
  return (
    <section className="skills" id="skills">

      <h2 className="section-title">Skills</h2>

      <p className="skills-subtitle">
        Technologies and tools I use to build scalable, modern, and efficient applications.
      </p>

      <div className="skills-container">

        {/* Frontend */}

        <div className="skill-card">

          <h3>Frontend Development</h3>

          <div className="skill-item">
            <FaReact />
            <span>React.js</span>
          </div>

          <div className="skill-item">
            <FaJs />
            <span>JavaScript</span>
          </div>

          <div className="skill-item">
            <FaHtml5 />
            <span>HTML5</span>
          </div>

          <div className="skill-item">
            <FaCss3Alt />
            <span>CSS3</span>
          </div>

        </div>

        {/* Backend */}

        <div className="skill-card">

          <h3>Backend Development</h3>

          <div className="skill-item">
            <FaJava />
            <span>Java</span>
          </div>

          <div className="skill-item">
            <SiSpringboot />
            <span>Spring Boot</span>
          </div>

          <div className="skill-item">
            <FaPython />
            <span>Python</span>
          </div>

          <div className="skill-item">
            <SiDjango />
            <span>Django</span>
          </div>

          <div className="skill-item">
            <SiFlask />
            <span>Flask</span>
          </div>

        </div>

        {/* Database */}

        <div className="skill-card">

          <h3>Databases</h3>

          <div className="skill-item">
            <SiMysql />
            <span>MySQL</span>
          </div>

          <div className="skill-item">
            <SiSqlite />
            <span>SQLite</span>
          </div>

        </div>

        {/* Tools */}

        <div className="skill-card">

          <h3>Tools & Platforms</h3>

          <div className="skill-item">
            <FaGitAlt />
            <span>Git</span>
          </div>

          <div className="skill-item">
            <FaGithub />
            <span>GitHub</span>
          </div>

          <div className="skill-item">
            <SiPostman />
            <span>Postman</span>
          </div>

        </div>

        {/* Core CS */}

        <div className="skill-card">

          <h3>Core Computer Science</h3>

          <div className="skill-item">
            <FaDatabase />
            <span>Data Structures & Algorithms</span>
          </div>

          <div className="skill-item">
            <FaDatabase />
            <span>Object-Oriented Programming</span>
          </div>

          <div className="skill-item">
            <FaDatabase />
            <span>DBMS</span>
          </div>

          <div className="skill-item">
            <FaDatabase />
            <span>Operating Systems</span>
          </div>

          <div className="skill-item">
            <FaDatabase />
            <span>REST APIs</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;