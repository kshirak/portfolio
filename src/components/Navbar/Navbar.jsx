import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Kshira K</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

        <a
          href="public/resume.pdf"
          download="Resume.pdf"
          className="btn-secondary"
        >
          Download Resume
        </a>
    </nav>
  );
}

export default Navbar;