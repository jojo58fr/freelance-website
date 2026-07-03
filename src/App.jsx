/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Header from "./components/Header/Header";
import ScrollToTopButton from "./components/ScrollToTopButton/ScrollToTopButton";
import BrandsSection from "./sections/BrandsSection/BrandsSection";
import ContactSection from "./sections/ContactSection/ContactSection";
import IntroSection from "./sections/IntroSection/IntroSection";
import PortfolioSection from "./sections/PortfolioSection/PortfolioSection";
import ServicesSection from "./sections/ServicesSection/ServicesSection";
import PortfolioPage from "./pages/PortfolioPage/PortfolioPage";
import { brandLogos } from "./data/siteContent";
import { allProjects, featuredProjects } from "./data/projectContent";
import { recruiterProfile, siteMetadata } from "./data/profileData";
import styles from "./App.module.scss";

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    if (!location.hash) {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
      return undefined;
    }

    const targetId = decodeURIComponent(location.hash.slice(1));

    const scrollToTarget = () => {
      if (targetId === "top") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }

      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          block: "start",
          behavior: "smooth",
        });
      }
    };

    const frameId = window.requestAnimationFrame(scrollToTarget);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [location.hash, location.pathname]);

  return null;
}

function HomePage({ contactEmail, isEmailCopied, onCopyEmail }) {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <IntroSection />
        <section className="sr-only" aria-labelledby="ats-signals-title">
          <h2 id="ats-signals-title">{recruiterProfile.title}</h2>
          <p>{recruiterProfile.summary}</p>

          <h3>Intitulés de poste</h3>
          <ul>
            {recruiterProfile.atsJobTitles.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>

          <h3>Compétences clés</h3>
          <ul>
            {recruiterProfile.coreSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          <h3>Modes de collaboration</h3>
          <ul>
            {recruiterProfile.collaborationModes.map((mode) => (
              <li key={mode}>{mode}</li>
            ))}
          </ul>

          <p>Mots-clés: {recruiterProfile.targetKeywords.join(", ")}</p>
        </section>
        <BrandsSection brands={brandLogos} />
        <ServicesSection />
        <PortfolioSection featuredProjects={featuredProjects} />
        <ContactSection
          contactEmail={contactEmail}
          isEmailCopied={isEmailCopied}
          onCopyEmail={onCopyEmail}
        />
      </main>
    </>
  );
}

/**
 * Compose l'application et centralise les comportements transverses:
 * thème, animations d'apparition, parallax et actions globales.
 */
function App() {
  const contactEmail = siteMetadata.email;
  const appRef = useRef(null);
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    const savedTheme = window.localStorage.getItem("theme");

    if (savedTheme) {
      return savedTheme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const [isScrollTopVisible, setIsScrollTopVisible] = useState(false);

  const copyEmailToClipboard = async () => {
    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contactEmail);
      } else {
        const tempTextArea = document.createElement("textarea");
        tempTextArea.value = contactEmail;
        tempTextArea.setAttribute("readonly", "");
        tempTextArea.style.position = "absolute";
        tempTextArea.style.left = "-9999px";

        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        document.execCommand("copy");
        document.body.removeChild(tempTextArea);
      }

      setIsEmailCopied(true);
      window.setTimeout(() => setIsEmailCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy email", error);
    }
  };

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [isDarkMode]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    // Les titres annotés sont révélés une seule fois lorsqu'ils entrent dans le viewport.
    const animatedTitles = document.querySelectorAll("[data-animated-title]");

    if (!animatedTitles.length) {
      return undefined;
    }

    animatedTitles.forEach((title) => title.removeAttribute("data-visible"));

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotionQuery.matches) {
      animatedTitles.forEach((title) => title.setAttribute("data-visible", "true"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    animatedTitles.forEach((title, index) => {
      title.style.setProperty("--title-delay", `${Math.min(index * 60, 240)}ms`);
      observer.observe(title);
    });

    return () => {
      observer.disconnect();
    };
  }, [location.pathname]);

  useEffect(() => {
    if (typeof window === "undefined" || !appRef.current) {
      return undefined;
    }

    // Le parallax n'est activé que pour les pointeurs précis afin d'éviter
    // un comportement inutile sur mobile et pour respecter reduced-motion.
    const appElement = appRef.current;
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      return undefined;
    }

    let frameId = 0;

    const resetParallax = () => {
      appElement.style.setProperty("--parallax-x", "0");
      appElement.style.setProperty("--parallax-y", "0");
    };

    const updateParallax = (clientX, clientY) => {
      const normalizedX = ((clientX / window.innerWidth) - 0.5) * 2;
      const normalizedY = ((clientY / window.innerHeight) - 0.5) * 2;

      appElement.style.setProperty("--parallax-x", normalizedX.toFixed(4));
      appElement.style.setProperty("--parallax-y", normalizedY.toFixed(4));
    };

    const handlePointerMove = ({ clientX, clientY }) => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      frameId = window.requestAnimationFrame(() => {
        updateParallax(clientX, clientY);
        frameId = 0;
      });
    };

    resetParallax();

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("blur", resetParallax);
    document.documentElement.addEventListener("mouseleave", resetParallax);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", resetParallax);
      document.documentElement.removeEventListener("mouseleave", resetParallax);
      resetParallax();
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    // Le bouton de retour en haut apparaît uniquement après un certain scroll.
    const handleScroll = () => {
      setIsScrollTopVisible(window.scrollY > 480);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={styles.app} ref={appRef} id="top">
      <ScrollManager />
      <a href="#main-content" className={styles.skipLink}>
        Aller au contenu principal
      </a>
      <Navbar
        isDarkMode={isDarkMode}
        onThemeToggle={() => setIsDarkMode((currentTheme) => !currentTheme)}
      />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              contactEmail={contactEmail}
              isEmailCopied={isEmailCopied}
              onCopyEmail={copyEmailToClipboard}
            />
          }
        />
        <Route
          path="/portfolio"
          element={
            <main id="main-content" className={styles.main}>
              <PortfolioPage projects={allProjects} />
            </main>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScrollToTopButton isVisible={isScrollTopVisible} onClick={scrollToTop} />
    </div>
  );
}

export default App;
