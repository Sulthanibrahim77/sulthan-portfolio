
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Database,
  BrainCircuit,
  Mail
} from "lucide-react";

import { Link } from "react-router-dom";
import "../styles/Home.css";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7
    }
  }
};

function Home() {
  return (
    <section className="hero section" id="home">

      {/* BACKGROUND EFFECTS */}
      <div className="hero-bg-glow"></div>
      <div className="hero-grid"></div>

      {/* HERO CONTENT */}
      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate="visible"
      >

        <motion.div variants={item} className="availability">
          <span className="status-dot"></span>
          AI & SOFTWARE DEVELOPMENT
        </motion.div>

        <motion.p variants={item} className="hero-greeting">
          HELLO, I'M
        </motion.p>

        <motion.h1 variants={item}>
          Sulthan{" "}
          <span className="gradient-text">Ibrahim.</span>
        </motion.h1>

        <motion.h2 variants={item}>
          AI-Integrated <br />
          <span className="gradient-text">
            Software Engineer
          </span>
        </motion.h2>

        <motion.p
          variants={item}
          className="hero-description"
        >
          Designing the future, one application at a time.
          I build responsive digital experiences that blend
          innovation, performance, and intelligent technology.
        </motion.p>

        {/* BUTTONS */}
        <motion.div variants={item} className="hero-buttons">
          <Link to="/projects" className="hero-btn primary-btn">
            Explore My Work
            <ArrowUpRight size={18} />
          </Link>

          <Link to="/contact" className="hero-btn secondary-btn">
            Let's Connect
          </Link>
        </motion.div>

        {/* SOCIAL LINKS */}
        <motion.div
          variants={item}
          className="hero-socials"
        >
          <a
            href="mailto:sulthanibrahimpakeer@gmail.com"
            aria-label="Email"
            title="Email"
          >
            <Mail size={17} />
            Email ↗
          </a>

          <a
            href="https://github.com/Sulthanibrahim77"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/SULTHAN IBRAHIM N"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn ↗
          </a>
        </motion.div>

      </motion.div>

      {/* AI ANIMATION SECTION */}
      <motion.div
        className="hero-visual"
        initial={{
          opacity: 0,
          scale: 0.7,
          rotate: -8
        }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: 0
        }}
        transition={{
          duration: 1,
          delay: 0.3
        }}
      >

        {/* ROTATING ORBITS */}
        <motion.div
          className="orbit orbit-one"
          animate={{ rotate: 360 }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        <motion.div
          className="orbit orbit-two"
          animate={{ rotate: -360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* CENTRAL AI ICON */}
        <motion.div
          className="ai-center"
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity
          }}
        >
          <BrainCircuit size={85} strokeWidth={1.3} />
          <span>AI POWERED</span>
        </motion.div>

        {/* FLOATING TECHNOLOGY CARDS */}
        <motion.div
          className="tech-float tech-react"
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity
          }}
        >
          ✨ React.js
        </motion.div>

        <motion.div
          className="tech-float tech-node"
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity
          }}
        >
          <Sparkles size={20} />
          Node.js
        </motion.div>

        <motion.div
          className="tech-float tech-db"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity
          }}
        >
          <Database size={20} />
          PostgreSQL
        </motion.div>

      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="hero-scroll"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity
        }}
      >
        SCROLL TO EXPLORE ↓
      </motion.div>

    </section>
  );
}

export default Home;
