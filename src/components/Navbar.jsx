
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useState } from "react";
import "../styles/Navbar.css";

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        SULTHAN<span>.</span>
      </Link>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        {[
          ["Home", "/"],
          ["About", "/about"],
          ["Skills", "/skills"],
          ["Projects", "/projects"],
          ["Education", "/education"],
          ["Contact", "/contact"],
        ].map(([name, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={closeMenu}
          >
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;