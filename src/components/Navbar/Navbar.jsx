/* eslint-disable react/prop-types */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.scss";

function SectionLink({ href, label, onClick }) {
  const location = useLocation();
  const isSectionLink = href.startsWith("#");

  if (!isSectionLink || location.pathname === "/") {
    return (
      <a href={href} className={styles.link} onClick={onClick}>
        {label}
      </a>
    );
  }

  return (
    <Link to={`/${href}`} className={styles.link} onClick={onClick}>
      {label}
    </Link>
  );
}

/**
 * Navigation principale avec mode mobile et bascule de thème.
 */
function Navbar({ isDarkMode, onThemeToggle }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems =
    location.pathname === "/portfolio"
      ? [
          { href: "/", label: "Accueil" },
          { href: "#services", label: "Services" },
          { href: "/portfolio", label: "Réalisations" },
          { href: "#contact", label: "Contact" },
        ]
      : [
          { href: "#top", label: "Accueil" },
          { href: "#services", label: "Services" },
          { href: "/portfolio", label: "Réalisations" },
          { href: "#contact", label: "Contact" },
        ];

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    // Le menu mobile est refermé automatiquement lors d'un retour desktop
    // ou lorsque l'utilisateur appuie sur Echap.
    const handleResize = () => {
      if (window.innerWidth > 970) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={`${styles.actions} ${isMenuOpen ? styles.actionsOpen : ""}`}>
          {location.pathname === "/" ? (
            <a href="#top" className={styles.brand}>
              Joachim Miens
            </a>
          ) : (
            <Link to="/" className={styles.brand}>
              Joachim Miens
            </Link>
          )}

          <button
            type="button"
            className={`${styles.menuToggle} ${isMenuOpen ? styles.menuToggleOpen : ""}`}
            onClick={() => setIsMenuOpen((currentState) => !currentState)}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span className={styles.menuToggleLine}></span>
            <span className={styles.menuToggleLine}></span>
            <span className={styles.menuToggleLine}></span>
          </button>

          <div className={styles.links} id="primary-navigation">
            {navItems.map((item) => (
              <div className={styles.linkWrapper} key={item.label}>
                {item.href.startsWith("/") ? (
                  <Link to={item.href} className={styles.link} onClick={() => setIsMenuOpen(false)}>
                    {item.label}
                  </Link>
                ) : (
                  <SectionLink
                    href={item.href}
                    label={item.label}
                    onClick={() => setIsMenuOpen(false)}
                  />
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            className={styles.themeToggle}
            onClick={onThemeToggle}
            aria-pressed={isDarkMode}
            aria-label="Basculer le thème sombre"
          >
            <span className={styles.themeTrack} aria-hidden="true">
              <span className={styles.themeThumb}></span>
            </span>
            <span className={styles.themeLabel} aria-hidden="true">
              <FontAwesomeIcon
                icon={isDarkMode ? faMoon : faSun}
                className={styles.themeIcon}
              />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
