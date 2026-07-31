import "./Projects.css";

import mela from "../../assets/projects/crowd.png";
import roadsos from "../../assets/projects/traffic.png";
import projectx from "../../assets/projects/band.png";
import mental from "../../assets/projects/mental.png";
import finops from "../../assets/projects/smart.png";
import scamshield from "../../assets/projects/scamshield.png";

import {
  FaGithub,
  FaArrowRight,
  FaAndroid,
  FaBluetooth,
  FaPython,
  FaCloud,
  FaShieldAlt,
  FaWifi,
} from "react-icons/fa";

import {
  SiFlask,
  SiSqlite,
} from "react-icons/si";

const projects = [
  {
    id: 1,
    title: "Clew2Crew",
    subtitle: "Offline Missing Person Reunification System",
    image: mela,
    status: "In Development",
    statusClass: "development",

    description:
      "Offline-first platform that reconnects missing individuals during large public gatherings using mesh communication without internet access.",

    highlights: [
      "Mesh Networking",
      "Offline Messaging",
      "Public Safety",
    ],

    tech: [
      { icon: <FaAndroid />, name: "Android" },
      { icon: <FaBluetooth />, name: "Bluetooth" },
      { icon: <FaWifi />, name: "WiFi Direct" },
      { icon: null, name: "Mesh" },
    ],

    github: "#",
    demo: "#",
  },

  {
    id: 2,
    title: "RoadSOS",
    subtitle: "Emergency Road Accident Response Platform",
    image: roadsos,
    status: "Prototype",
    statusClass: "development",

    description:
      "Accident response platform that sends instant SOS alerts, shares live GPS location and notifies emergency contacts.",

    highlights: [
      "Live GPS",
      "Emergency Alerts",
      "Location Sharing",
    ],

    tech: [
      { icon: <FaAndroid />, name: "React" },
      { icon: <FaCloud />, name: "FastAPI" },
      { icon: null, name: "GPS" },
      { icon: null, name: "Maps API" },
    ],

    github: "#",
    demo: "#",
  },

  {
    id: 3,
    title: "Project X",
    subtitle: "Wearable Personal Safety Ecosystem",
    image: projectx,
    status: "Research",
    statusClass: "research",

    description:
      "IoT-enabled wearable ecosystem featuring silent SOS, GPS tracking and emergency response for personal safety.",

    highlights: [
      "Silent SOS",
      "GPS Tracking",
      "IoT Integration",
    ],

    tech: [
      { icon: <FaShieldAlt />, name: "IoT" },
      { icon: null, name: "GPS" },
      { icon: <FaCloud />, name: "Cloud" },
      { icon: <FaAndroid />, name: "Android" },
    ],

    github: "#",
    demo: "#",
  },
  {
    id: 4,
    title: "Mental Wellness AI",
    subtitle: "AI-Powered Mental Wellness Assistant",
    image: mental,
    status: "Completed",
    statusClass: "completed",

    description:
      "Conversational AI assistant that provides personalized emotional support, intelligent recommendations and wellness guidance using Generative AI.",

    highlights: [
      "Vertex AI",
      "AI Chat",
      "Emotion Analysis",
    ],

    tech: [
      { icon: <FaPython />, name: "Python" },
      { icon: <SiFlask />, name: "Flask" },
      { icon: <FaCloud />, name: "Vertex AI" },
      { icon: null, name: "Firebase" },
    ],

    github: "#",
    demo: "#",
  },

  {
    id: 5,
    title: "Smart FinOps",
    subtitle: "Financial Governance Platform",
    image: finops,
    status: "Completed",
    statusClass: "completed",

    description:
      "Enterprise financial governance platform featuring secure authentication, approval workflows, role-based access control and audit logging.",

    highlights: [
      "RBAC",
      "Approval Workflow",
      "Audit Logs",
    ],

    tech: [
      { icon: <FaPython />, name: "Python" },
      { icon: <SiFlask />, name: "Flask" },
      { icon: <SiSqlite />, name: "SQLite" },
      { icon: null, name: "REST API" },
    ],

    github: "#",
    demo: "#",
  },

  {
    id: 6,
    title: "ScamShield",
    subtitle: "AI-Powered Scam Detection System",
    image: scamshield,
    status: "Completed",
    statusClass: "completed",

    description:
      "AI-powered cybersecurity solution that analyzes suspicious activities and helps users identify online scams using intelligent prediction models.",

    highlights: [
      "Fraud Detection",
      "AI Analysis",
      "Cybersecurity",
    ],

    tech: [
      { icon: <FaPython />, name: "Python" },
      { icon: <FaShieldAlt />, name: "AI/ML" },
      { icon: <FaCloud />, name: "IBM Z" },
      { icon: null, name: "Analytics" },
    ],

    github: "#",
    demo: "#",
  },
];
function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-heading">

        <h2>Featured Projects</h2>

        <p>
          Building innovative software solutions that solve
          real-world problems through modern technologies.
        </p>

      </div>

      <div className="projects-container">

        {projects.map((project) => (

          <div
            className={`project-card ${project.statusClass}`}
            key={project.id}
          >

            {/* Project Image */}

            <div className="project-image">

              <img
                src={project.image}
                alt={project.title}
              />

            </div>

            {/* Project Content */}

            <div className="project-content">

              {/* Header */}

              <div className="project-top">

                <div>

                  <h3>{project.title}</h3>

                  <p className="project-subtitle">
                    {project.subtitle}
                  </p>

                </div>

                <span
                  className={`project-status ${project.statusClass}`}
                >
                  {project.status}
                </span>

              </div>

              {/* Description */}

              <p className="project-description">
                {project.description}
              </p>

              {/* Highlights */}

              <div className="project-highlights">

                {project.highlights.map((item, index) => (

                  <span
                    key={index}
                    className="highlight"
                  >
                    ✓ {item}
                  </span>

                ))}

              </div>

              {/* Tech Stack */}

              <div className="tech-stack">

                {project.tech.map((tech, index) => (

                  <span
                    className="tech"
                    key={index}
                  >

                    {tech.icon && (
                      <span className="tech-icon">
                        {tech.icon}
                      </span>
                    )}

                    {tech.name}

                  </span>

                ))}

              </div>

              {/* Footer */}

              <div className="project-footer">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="details"
                >
                  View Project
                  <FaArrowRight />
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;