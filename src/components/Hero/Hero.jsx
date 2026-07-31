import "./Hero.css";
import profile from "../../assets/images/pp.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <h3>Hello, I'm</h3>

        <h1>Kshira K</h1>

        <h2>Prefinal Year CSE Student | Full Stack Developer</h2>

        <p>
          A prefinal-year Computer Science Engineering student passionate about
          building scalable web applications and solving real-world problems
          through modern technologies. Currently working as a Software & Web
          Development Intern while continuously expanding my expertise in React,
          Kotlin, Java, Python, and Cloud Computing.
        </p>

        <div className="hero-buttons">
        <a href="#projects" className="btn-primary">
          View Projects
        </a>

        <a
          href="public/resume.pdf"
          download="Resume.pdf"
          className="btn-secondary"
        >
          Download Resume
        </a>
        </div>

      </div>

      <div className="hero-image">

        <img
          src={profile}
          alt="Kshira"
        />

      </div>

    </section>
  );
}

export default Hero;