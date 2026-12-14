
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import "../styles/Education.css";
function Education() {
  return (
    <section className="section education-section">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-label">MY BACKGROUND</p>
        <h1 className="section-heading">
          Education <span className="gradient-text">& Learning.</span>
        </h1>
        <p className="education-intro">
          My Academic Journey and Continuous Learning in Technology.
        </p>
      </motion.div>

      <motion.div
        className="education-card"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="education-icon">
          <GraduationCap size={35} />
        </div>

        <div>
          <span className="education-tag">ACADEMIC BACKGROUND</span>
          <h2>B.E-Computer Science Engineering</h2>
          <p>Sathyabama Institute of Science and Technology</p>
          <span className="education-date">2024-2028</span>
        </div>
      </motion.div>

      <div className="education-extra">
        <motion.div
          whileHover={{ y: -6 }}
          className="education-small-card"
        >
          <BookOpen size={28} />
          <h3>Continuous Learning</h3>
          <p>Learning modern technologies and software development.</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -6 }}
          className="education-small-card"
        >
          <Award size={28} />
          <h3>Certifications</h3>
          <p>Add your completed certifications and achievements here.</p>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;
