/* eslint-disable react/prop-types */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import Rocket from "../../assets/rocket1x.png";
import styles from "./PortfolioSection.module.scss";

/**
 * Mise en avant de quelques réalisations avec cartes pilotées par données.
 */
function PortfolioSection({ featuredProjects }) {
  return (
    <section className={styles.section} id="realisations" aria-labelledby="portfolio-title">
      <h2 className={styles.title} id="portfolio-title" data-animated-title="true">
        Propulsez votre <span className={styles.highlight}>présence digitale</span>{" "}
        avec des <span className={styles.highlight}>expériences créatives !</span>
      </h2>

      <div className={styles.grid}>
        {featuredProjects.map((project) => (
          <article className={styles.card} key={project.title}>
            <img
              src={project.image}
              alt={project.alt}
              className={styles.cardImage}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.cardOverlay}>
              <h3>{project.title}</h3>
              <p>{project.category}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span className={styles.tag} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <a href="#contact" className={styles.cta}>
        <span>En découvrir plus</span>
        <FontAwesomeIcon icon={faArrowRightLong} />
      </a>

      <img
        src={Rocket}
        alt=""
        aria-hidden="true"
        className={styles.rocket}
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}

export default PortfolioSection;
