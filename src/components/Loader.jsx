
import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="loader-screen">
      <motion.div
        className="loader-logo"
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        SULTHAN<span>.</span>
      </motion.div>

      <div className="loader-track">
        <motion.div
          className="loader-progress"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <p>INITIALIZING EXPERIENCE...</p>
    </div>
  );
}

export default Loader;
