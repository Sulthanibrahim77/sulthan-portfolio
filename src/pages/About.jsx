
import { motion } from "framer-motion";
import { Code2, BrainCircuit, Rocket, Target } from "lucide-react";
import "../styles/About.css";

const features = [
  {
    icon: <Code2 />,
    title: "Software Development",
    description: "Creating modern and responsive web applications."
  },
  {
    icon: <BrainCircuit />,
    title: "AI Integration",
    description: "Exploring intelligent solutions through AI-powered technologies."
  },
  {
    icon: <Rocket />,
    title: "Modern Technology",
    description: "Working with modern frontend and backend tools."
  },
  {
    icon: <Target />,
    title: "Continuous Learning",
    description: "Improving technical knowledge and development skills."
  }
];

function About() {
  return (
    <section className="section about-section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">GET TO KNOW ME</p>
        <h1 className="section-heading">
          About <span className="gradient-text">Me.</span>
        </h1>

        <p className="about-intro">
          I'm Sulthan Ibrahim — a developer driven by innovation, creativity, and the endless possibilities of technology.
          I turn ambitious ideas into powerful digital experiences.
        </p>

        <p className="about-description">
          I turn complex ideas into elegant digital solutions.
          From designing interactive interfaces to developing powerful backend systems.
          I enjoy building technology-driven experiences that are efficient, scalable, and ready for the future.
        </p>
      </motion.div>

      <div className="about-grid">
        {features.map((feature, index) => (
          <motion.div
            className="about-card"
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ y: -8 }}
          >
            <div className="about-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default About;
