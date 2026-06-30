import styles from "./IntroSection.module.scss";

/**
 * Présentation courte du profil et de la proposition de valeur.
 */
function IntroSection() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <h2 className="sr-only" id="about-title">
        Profil freelance full-stack et disponibilités remote
      </h2>
      <p className={styles.copy}>
        Je suis concepteur/développeur fullstack, créateur de{" "}
        <span className={styles.emphasis}>
          solutions web, d&apos;applications modernes et systèmes embarqués.
        </span>{" "}
        Polyvalent, passionné et créatif, je souhaite amener mes compétences web,
        de design et la gestion de la présence en ligne au service de votre société,
        afin de relever une variété de défis stimulants.
      </p>
    </section>
  );
}

export default IntroSection;
