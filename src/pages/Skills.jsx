
import { motion } from "framer-motion";
import {
  Code2, Server, Database, Send,
  BrainCircuit, Monitor} from "lucide-react";
import "../styles/Skills.css";

const skills = [
  {
    name: "React.js",
    type: "Frontend Development",
    icon: <Code2 />,
    color: "#61DAFB"
  },
  {
    name: "Node.js",
    type: "Backend Development",
    icon: <Server />,
    color: "#68A063"
  },
  {
    name: "PostgreSQL",
    type: "Database",
    icon: <Database />,
    color: "#6699CC"
  },
  {
    name: "Postman",
    type: "API Testing",
    icon: <Send />,
    color: "#FF6C37"
  },
  {
    name: "AI Integration",
    type: "AI Technologies",
    icon: <BrainCircuit />,
    color: "#A78BFA"
  },
  {
    name: "VS Code",
    type: "Development Environment",
    icon: <Monitor />,
    color: "#38BDF8"
  }
];

function Skills() {
  return (
    <section className="section skills-section">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-label">MY EXPERTISE</p>
        <h1 className="section-heading">
          Technical <span className="gradient-text">Skills.</span>
        </h1>
        <p className="skills-intro">
          Technologies and tools I use to build modern
          digital experiences.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.name}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.03 }}
          >
            <div
              className="skill-icon"
              style={{ color: skill.color }}
            >
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>
            <p>{skill.type}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
