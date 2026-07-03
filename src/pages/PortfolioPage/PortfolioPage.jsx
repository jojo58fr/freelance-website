/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeftLong,
  faArrowRightLong,
  faRotateLeft,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import ProjectRichContent from "../../components/ProjectRichContent/ProjectRichContent";
import styles from "./PortfolioPage.module.scss";

const MODAL_EXIT_DURATION = 240;

function PortfolioPage({ projects }) {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [selectedTags, setSelectedTags] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [isClosingModal, setIsClosingModal] = useState(false);
  const closeTimeoutRef = useRef(null);

  const categories = ["Tous", ...new Set(projects.map((project) => project.category))];
  const availableTags = [...new Set(projects.flatMap((project) => project.tags))].sort((a, b) =>
    a.localeCompare(b, "fr")
  );

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "Tous" || project.category === activeCategory;
    const matchesTags = selectedTags.every((tag) => project.tags.includes(tag));

    return matchesCategory && matchesTags;
  });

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

  const toggleTag = (tag) => {
    setSelectedTags((currentTags) =>
      currentTags.includes(tag)
        ? currentTags.filter((currentTag) => currentTag !== tag)
        : [...currentTags, tag]
    );
  };

  const resetFilters = () => {
    setActiveCategory("Tous");
    setSelectedTags([]);
  };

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
    <section className={styles.page} aria-labelledby="portfolio-page-title">
      <div className={styles.hero}>
        <Link to="/#realisations" className={styles.backLink}>
          <FontAwesomeIcon icon={faArrowLeftLong} />
          <span>Retour à l&apos;accueil</span>
        </Link>

        <p className={styles.kicker}>Réalisations complètes</p>
        <h1 className={styles.title} id="portfolio-page-title" data-animated-title="true">
          Découvrez des <span className={styles.highlight}>références concrètes</span> selon
          vos <span className={styles.highlight}>besoins</span>.
        </h1>
        <p className={styles.description}>
          Parcourez les projets par type de mission, domaine ou technologie pour voir rapidement
          les réalisations les plus proches de votre contexte.
        </p>
      </div>

      <div className={styles.filtersPanel}>
        <div className={styles.filtersHeader}>
          <div>
            <p className={styles.filterLabel}>Catégories</p>
            <div className={styles.filterRow}>
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`${styles.filterChip} ${
                    activeCategory === category ? styles.filterChipActive : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={styles.resetButton}
            onClick={resetFilters}
            disabled={activeCategory === "Tous" && !selectedTags.length}
          >
            <FontAwesomeIcon icon={faRotateLeft} />
            <span>Réinitialiser</span>
          </button>
        </div>

        <div>
          <p className={styles.filterLabel}>Tags</p>
          <div className={styles.filterRow}>
            {availableTags.map((tag) => (
              <button
                type="button"
                key={tag}
                className={`${styles.filterChip} ${
                  selectedTags.includes(tag) ? styles.filterChipActive : ""
                }`}
                onClick={() => toggleTag(tag)}
                aria-pressed={selectedTags.includes(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <p className={styles.resultsCount}>
          {filteredProjects.length} projet{filteredProjects.length > 1 ? "s" : ""} affiché
          {filteredProjects.length > 1 ? "s" : ""}
          {selectedTags.length ? ` pour ${selectedTags.join(", ")}` : ""}.
        </p>
      </div>

      {filteredProjects.length ? (
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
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
                <h2>{project.title}</h2>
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
      ) : (
        <div className={styles.emptyState}>
          <p>Aucun projet ne correspond aux filtres sélectionnés.</p>
          <button type="button" className={styles.emptyStateButton} onClick={resetFilters}>
            Revenir à tous les projets
          </button>
        </div>
      )}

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
            aria-labelledby="portfolio-project-modal-title"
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
              <h2 className={styles.modalTitle} id="portfolio-project-modal-title">
                {activeProject.title}
              </h2>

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

export default PortfolioPage;
