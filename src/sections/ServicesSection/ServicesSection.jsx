import Lamp from "../../assets/lamp1x.png";
import StartingamesImage from "../../assets/startingames.png";
import StartingamesLogoText from "../../assets/logo_text_startingames.png";
import ContactImage from "../../assets/contact-image.png";
import MapLeaflet from "../../components/MapLeaflet/MapLeaflet";
import styles from "./ServicesSection.module.scss";

// Les cartes simples sont décrites par données pour éviter de dupliquer
// du JSX et pour simplifier l'ajout de nouveaux services.
const serviceCards = [
  {
    id: "softwareDevelopment",
    title: "Développement d'applications multiplateformes & embarquées",
  },
  {
    id: "design",
    title: "Design UI/UX",
  },
  {
    id: "development",
    title: "Développement Web",
  },
  {
    id: "video",
    title: "Montage vidéo, motion design",
  },
  {
    id: "streaming",
    title: (
      <>
        Solutions de
        <br />
        Streaming (Multi-stream, Widgets...)
      </>
    ),
  },
  {
    id: "gaming",
    title: "Serious-games, réalité virtuelle ou AR",
  },
];

/**
 * Hero secondaire et grille de services principale.
 */
function ServicesSection() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="services-hero-title">
        <h2 className={styles.heroTitle} id="services-hero-title" data-animated-title="true">
          Je transforme <span className={styles.highlight}>vos idées en solutions</span>
        </h2>
        <img
          src={Lamp}
          alt=""
          aria-hidden="true"
          className={styles.lamp}
          loading="lazy"
          decoding="async"
        />
      </section>

      <section className={styles.grid} id="services" aria-label="Services freelance proposés">
        {serviceCards.map((card) => (
          <article className={`${styles.card} ${styles[card.id]}`} key={card.id}>
            <h2 className={styles.cardTitle} data-animated-title="true">
              {card.title}
            </h2>
          </article>
        ))}

        <article className={`${styles.card} ${styles.startingames}`}>
          <h2 className={styles.startingamesTitle} data-animated-title="true">
            Avez-vous besoin de plus d&apos;accompagnement pour un projet ou une équipe ?
          </h2>
          <h3 className={styles.startingamesSubtitle}>
            Nous nous engageons à offrir des prestations de qualité et pouvons
            constituer une équipe dédiée à votre projet.
          </h3>
          <img
            src={StartingamesLogoText}
            alt="Logo Startingames"
            className={styles.startingamesLogo}
            loading="lazy"
            decoding="async"
          />
          <img
            src={StartingamesImage}
            alt="Equipe Startingames"
            className={styles.startingamesImage}
            loading="lazy"
            decoding="async"
          />
        </article>

        <article className={`${styles.card} ${styles.contactShowcase}`}>
          <img
            src={ContactImage}
            alt="Aperçu d'un poste de travail"
            className={styles.contactImage}
            loading="lazy"
            decoding="async"
          />
          <svg
            viewBox="0 0 1040 228"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.contactShape}
          >
            <path
              d="M491.5 68.9999C229.5 -54.2001 45 17.6666 -14.5 68.9999V79.5V306L1044 299.5V43C971 103.667 753.5 192.2 491.5 68.9999Z"
              fill="currentColor"
            />
          </svg>
        </article>

        <article className={`${styles.card} ${styles.map}`}>
          <MapLeaflet />
        </article>
      </section>
    </>
  );
}

export default ServicesSection;
