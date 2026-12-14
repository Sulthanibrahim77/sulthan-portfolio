
import { Code2, Users, ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="/" className="footer-logo">
          SULTHAN<span>.</span>
        </a>

        <p>
          Building intelligent digital experiences with technology.
        </p>

        <div className="footer-socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <Code2 />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <Users />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Sulthan Ibrahim. All rights reserved.
        </span>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to Top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
