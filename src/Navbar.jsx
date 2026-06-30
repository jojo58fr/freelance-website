/* eslint-disable react/prop-types */
import "./Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

function Navbar({ isDarkMode, onThemeToggle }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-actions">
          <div className="nav-links">
            <div className="nav-link-wrapper">
              <a href="#" className="nav-link">Accueil</a>
            </div>
            <div className="nav-link-wrapper">
              <a href="#" className="nav-link">Services</a>
            </div>
            <div className="nav-link-wrapper">
              <a href="#" className="nav-link">Réalisations</a>
            </div>
            <div className="nav-link-wrapper">
              <a href="#" className="nav-link">Contact</a>
            </div>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={onThemeToggle}
            aria-pressed={isDarkMode}
            aria-label="Basculer le theme sombre"
          >
            <span className="theme-toggle-track" aria-hidden="true">
              <span className="theme-toggle-thumb"></span>
            </span>
            <span className="theme-toggle-label" aria-hidden="true">
              <FontAwesomeIcon
                icon={isDarkMode ? faMoon : faSun}
                className="theme-toggle-icon"
              />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
