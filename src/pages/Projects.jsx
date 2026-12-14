
import { motion } from "framer-motion";
import {
  Code2,
  ExternalLink,
  GraduationCap,
  Users,
  Search
} from "lucide-react";

import "../styles/Projects.css";

const projects = [
  {
    number: "01",
    title: "Learn Hub",
    category: "EDUCATION PLATFORM",
    description:
      "A collaborative learning platform designed to make knowledge sharing easier. Users can explore learning resources, develop new skills, and connect with others to enhance their learning experience.",
    tech: ["React.js", "Node.js", "PostgreSQL"],
    icon: GraduationCap,
    link: ""
  },
  {
    number: "02",
    title: "Student Management System",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A smart student management solution designed to simplify academic administration. It helps manage student information, maintain records, and organize essential academic activities efficiently.",
    tech: ["React.js", "Node.js", "PostgreSQL"],
    icon: Users,
    link: ""
  },
  {
    number: "03",
    title: "Smart Lost Finder",
    category: "SMART WEB APPLICATION",
    description:
      "A digital platform designed to help people report lost belongings and find misplaced items. It connects users through an organized system for reporting, searching, and recovering lost items.",
    tech: ["React.js", "Node.js", "PostgreSQL"],
    icon: Search,
    link: ""
  }
];

function Projects() {
  return (
    <section className="section projects-section">

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-label">MY RECENT WORK</p>

        <h1 className="section-heading">
          Featured <span className="gradient-text">Projects.</span>
        </h1>

        <p className="projects-intro">
          Turning creative ideas into practical digital
          solutions through technology, innovation, and code.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="projects-grid">

        {projects.map((project, index) => {
          const ProjectIcon = project.icon;

          return (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10 }}
            >

              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <ProjectIcon size={30} />
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              {/* Technologies */}
              <div className="project-tech">
                {project.tech.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project Link */}
              <div className="project-links">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-placeholder"
                  >
                    <ExternalLink size={17} />
                    View Project
                  </a>
                ) : (
                  <span className="project-placeholder">
                    <Code2 size={17} />
                    Project Showcase
                  </span>
                )}
              </div>

            </motion.article>
          );
        })}

      </div>
    </section>
  );
}

export default Projects;
