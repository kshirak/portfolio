import "./Achievements.css";

import {
  FaTrophy,
  FaUsers,
  FaMedal,
  FaCertificate,
  FaLaptopCode,
  FaAws,
} from "react-icons/fa";

const achievements = [
  {
    id: 1,
    icon: <FaTrophy />,
    title: "Smart India Hackathon 2025",
    subtitle: "Top 50 Shortlisted Team",

    description:
      "Selected among the Top 50 teams in Smart India Hackathon 2025 for proposing an innovative technology-driven solution to solve a real-world problem.",
  },

  {
    id: 2,
    icon: <FaMedal />,
    title: "IBM Z Datathon 2025",
    subtitle: "ScamShield",

    description:
      "Designed and developed ScamShield, an AI-powered scam detection solution focused on improving cybersecurity awareness and fraud prevention.",
  },

  {
    id: 3,
    icon: <FaAws />,
    title: "AWS Student Club",
    subtitle: "Technical Lead",

    description:
      "Leading the technical team by organizing workshops, mentoring members and building technical projects within the AWS Student Club.",
  },

  {
    id: 4,
    icon: <FaLaptopCode />,
    title: "Hackathons",

    subtitle: "Innovation & Development",

    description:
      "Actively participated in multiple national hackathons including AWS AI-DLC, GenAI Hackathon, IBM Datathon and IIT Madras Hackathon.",
  },

  {
    id: 5,
    icon: <FaCertificate />,
    title: "Certifications",

    subtitle: "Continuous Learning",

    description:
      "Earned certifications across Cloud Computing, Artificial Intelligence, Full Stack Development and Software Engineering.",
  },

  {
    id: 6,
    icon: <FaUsers />,
    title: "Leadership",

    subtitle: "Team Collaboration",

    description:
      "Led development teams during internships and student communities while collaborating on innovative software and AI projects.",
  },
];

function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <div className="achievements-heading">
        <h2>Achievements</h2>

        <p>
          Milestones, leadership experiences and accomplishments throughout my
          academic and professional journey.
        </p>
      </div>

      <div className="achievements-grid">
        {achievements.map((item) => (
          <div className="achievement-card" key={item.id}>
            <div className="achievement-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <span>{item.subtitle}</span>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;