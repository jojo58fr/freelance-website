/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightLong,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import ProjectRichContent from "../../components/ProjectRichContent/ProjectRichContent";
import Rocket from "../../assets/rocket1x.png";
import styles from "./PortfolioSection.module.scss";

const MODAL_EXIT_DURATION = 240;

/**
 * Mise en avant de quelques réalisations avec cartes pilotées par données.
 */
function PortfolioSection({ featuredProjects }) {
  const [activeProject, setActiveProject] = useState(null);
  const [isClosingModal, setIsClosingModal] = useState(false);
  const closeTimeoutRef = useRef(null);
  const visibleProjects = featuredProjects.slice(0, 3);
  const hasMoreProjects = featuredProjects.length > 3;

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const handleOpenProject = (project) => {
    clearCloseTimeout();
    setIsClosingModal(false);
    setActiveProject(project);
  };

  const handleCloseProject = useCallback(() => {
    if (!activeProject || isClosingModal) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clearCloseTimeout();
      setIsClosingModal(false);
      setActiveProject(null);
      return;
    }

    setIsClosingModal(true);
    clearCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveProject(null);
      setIsClosingModal(false);
      closeTimeoutRef.current = null;
    }, MODAL_EXIT_DURATION);
  }, [activeProject, clearCloseTimeout, isClosingModal]);

  useEffect(() => {
    if (!activeProject) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleCloseProject();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject, handleCloseProject]);

  useEffect(() => () => {
    clearCloseTimeout();
  }, [clearCloseTimeout]);

  return (
    <section className={styles.section} id="realisations" aria-labelledby="portfolio-title">
      <h2 className={styles.title} id="portfolio-title" data-animated-title="true">
        Propulsez votre <span className={styles.highlight}>présence digitale</span>{" "}
        avec des <span className={styles.highlight}>expériences créatives !</span>
      </h2>

      <div className={styles.grid}>
        {visibleProjects.map((project) => (
          <article className={styles.card} key={project.slug}>
            <img
              src={project.cover}
              alt={project.alt}
              className={styles.cardImage}
              loading="lazy"
              decoding="async"
            />
            <button
              type="button"
              className={styles.cardOverlay}
              onClick={() => handleOpenProject(project)}
              aria-label={`Ouvrir le projet ${project.title}`}
            >
              <h3>{project.title}</h3>
              <p>{project.category}</p>
              <div className={styles.overlayTags}>
                {project.tags.map((tag) => (
                  <span className={styles.overlayTag} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <span className={styles.cardAction}>
                <span>Voir le projet</span>
                <span className={styles.cardActionIcon}>
                  <FontAwesomeIcon icon={faArrowRightLong} />
                </span>
              </span>
            </button>
          </article>
        ))}
      </div>

      {hasMoreProjects ? (
        <Link to="/portfolio" className={styles.cta}>
          <span>En découvrir plus</span>
          <FontAwesomeIcon icon={faArrowRightLong} />
        </Link>
      ) : null}

      <img
        src={Rocket}
        alt=""
        aria-hidden="true"
          className={styles.rocket}
          loading="lazy"
          decoding="async"
        />

      {activeProject ? (
        <div
          className={`${styles.modalBackdrop} ${
            isClosingModal ? styles.modalBackdropClosing : ""
          }`}
          onClick={handleCloseProject}
          role="presentation"
        >
          <div
            className={`${styles.modal} ${isClosingModal ? styles.modalClosing : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={handleCloseProject}
              aria-label="Fermer le projet"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>

            <div className={styles.modalCoverWrap}>
              <img
                src={activeProject.cover}
                alt={activeProject.alt}
                className={styles.modalCover}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className={styles.modalBody}>
              <p className={styles.modalCategory}>{activeProject.category}</p>
              <h3 className={styles.modalTitle} id="project-modal-title">
                {activeProject.title}
              </h3>

              {activeProject.excerpt ? (
                <p className={styles.modalExcerpt}>{activeProject.excerpt}</p>
              ) : null}

              {activeProject.client || activeProject.year ? (
                <div className={styles.modalMeta}>
                  {activeProject.client ? (
                    <span className={styles.modalMetaItem}>
                      <span className={styles.modalMetaLabel}>Client</span>
                      <span className={styles.modalMetaValue}>{activeProject.client}</span>
                    </span>
                  ) : null}
                  {activeProject.year ? (
                    <span className={styles.modalMetaItem}>
                      <span className={styles.modalMetaLabel}>Année</span>
                      <span className={styles.modalMetaValue}>{activeProject.year}</span>
                    </span>
                  ) : null}
                </div>
              ) : null}

              <div className={styles.modalTags}>
                {activeProject.tags.map((tag) => (
                  <span className={styles.modalTag} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <ProjectRichContent blocks={activeProject.content} />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default PortfolioSection;
