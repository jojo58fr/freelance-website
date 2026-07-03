import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import Lamp from "../../assets/lamp1x.png";
import StartingamesImage from "../../assets/startingames.png";
import StartingamesLogoText from "../../assets/logo_text_startingames.png";
import ContactImage from "../../assets/contact-image.png";
import QtLogo from "../../assets/software_icons/Qt_logo_2016.svg 1.png";
import ElectronLogo from "../../assets/software_icons/Electron_Software_Framework_Logo 1.png";
import FigmaLogo from "../../assets/software_icons/image 8.png";
import PhoneImage from "../../assets/software_icons/image 6.png";
import ReactLogo from "../../assets/software_icons/React-icon.svg 1.png";
import LaravelLogo from "../../assets/software_icons/laravel-mark-red-type-black_w1280 1.png";
import WordPressLogo from "../../assets/software_icons/wordpress-logo-wordpress-icon-transparent-free-png 1.png";
import DaVinciLogo from "../../assets/software_icons/DaVinci_Resolve_Studio 1.png";
import AdobeCreativeCloudLogo from "../../assets/software_icons/Adobe_Creative_Cloud_rainbow_icon.svg 1.png";
import DiscordLogo from "../../assets/software_icons/discord 1.png";
import StreamElementsLogo from "../../assets/software_icons/StreamElements 1.png";
import StreamerbotLogo from "../../assets/software_icons/logo 1.png";
import UnityLogo from "../../assets/software_icons/Unity-Logo 1.png";
import UnrealLogo from "../../assets/software_icons/Unreal_Engine_Logo.svg 1.png";
import GodotLogo from "../../assets/software_icons/Godot_icon.svg 1.png";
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
            {card.id === "softwareDevelopment" ? (
              <div className={styles.softwareVisuals} aria-hidden="true">
                <img src={QtLogo} alt="" className={styles.qtImage} loading="lazy" decoding="async" />
                <img
                  src={ElectronLogo}
                  alt=""
                  className={styles.electronImage}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : null}
            {card.id === "design" ? (
              <div className={styles.softwareVisuals} aria-hidden="true">
                <img src={FigmaLogo} alt="" className={styles.figmaImage} loading="lazy" decoding="async" />
                <img src={PhoneImage} alt="" className={styles.phoneImage} loading="lazy" decoding="async" />
              </div>
            ) : null}
            {card.id === "development" ? (
              <div className={styles.softwareVisuals} aria-hidden="true">
                <img src={ReactLogo} alt="" className={styles.reactImage} loading="lazy" decoding="async" />
                <img src={LaravelLogo} alt="" className={styles.laravelImage} loading="lazy" decoding="async" />
                <img
                  src={WordPressLogo}
                  alt=""
                  className={styles.wordpressImage}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : null}
            {card.id === "video" ? (
              <div className={styles.softwareVisuals} aria-hidden="true">
                <img src={DaVinciLogo} alt="" className={styles.davinciImage} loading="lazy" decoding="async" />
                <img
                  src={AdobeCreativeCloudLogo}
                  alt=""
                  className={styles.adobeImage}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : null}
            {card.id === "streaming" ? (
              <div className={styles.softwareVisuals} aria-hidden="true">
                <img
                  src={DiscordLogo}
                  alt=""
                  className={styles.discordImage}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={StreamElementsLogo}
                  alt=""
                  className={styles.streamElementsImage}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={StreamerbotLogo}
                  alt=""
                  className={styles.streamerbotImage}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : null}
            {card.id === "gaming" ? (
              <div className={styles.softwareVisuals} aria-hidden="true">
                <img src={UnityLogo} alt="" className={styles.unityImage} loading="lazy" decoding="async" />
                <img src={UnrealLogo} alt="" className={styles.unrealImage} loading="lazy" decoding="async" />
                <img src={GodotLogo} alt="" className={styles.godotImage} loading="lazy" decoding="async" />
              </div>
            ) : null}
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
          <a href="#contact" className={styles.contactCta}>
            <span>Contactez-moi et collaborons !</span>
            <FontAwesomeIcon icon={faPaperPlane} />
          </a>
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
