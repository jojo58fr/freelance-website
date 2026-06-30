import Navbar from "./Navbar";
import Header from "./Header";
import "./App.css";
import { useEffect, useState } from "react";

import MSInnov from './assets/brands/msinnov.png';
import Stromag from './assets/brands/stromag.png';
import SapeurPompier from './assets/brands/sapeur_pompier.png';
import Lamp from './assets/lamp1x.png';
import Rocket from './assets/rocket1x.png';
import Envelope from './assets/envelope1x.png';
import ContactImage from './assets/contact-image.png';
import StartingamesImage from './assets/startingames.png';
import TeamWorkImage from './assets/47dee861a166ade759ad12393ef9bc5c.png';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLinkedin, 
  faGithub, 
  faBehance, 
  faInstagram, 
  faYoutube 
} from '@fortawesome/free-brands-svg-icons';
import { faArrowRightLong, faCheck, faCopy, faTableCells } from "@fortawesome/free-solid-svg-icons";
import MapLeaflet from "./MapLeaflet";


function App() {
  const contactEmail = "CONTACT@JOACHIM-MIENS.COM";
  const featuredProjects = [
    {
      title: "Plateforme métier",
      category: "Produit web",
      tags: ["UX/UI Design", "React", "API métier"],
      image: ContactImage,
      alt: "Aperçu d'une interface applicative sur mesure",
    },
    {
      title: "Startingames",
      category: "Direction créative",
      tags: ["Branding", "Design System", "Motion"],
      image: StartingamesImage,
      alt: "Aperçu d'un projet de direction artistique",
    },
    {
      title: "Delivery collaboratif",
      category: "Accompagnement produit",
      tags: ["Ateliers", "Roadmap", "Pilotage"],
      image: TeamWorkImage,
      alt: "Aperçu d'un accompagnement d'équipe projet",
    },
  ];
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

  return (
    <div className="app">
      <Navbar
        isDarkMode={isDarkMode}
        onThemeToggle={() => setIsDarkMode((currentTheme) => !currentTheme)}
      />
      <Header />
      <main>
        <div className="revealing-show">Je suis concepteur/développeur fullstack, créateur de <span className="bold">solutions web, d’applications modernes et systèmes embarqués.</span> Polyvalent, passionné et créatif, je souhaites amener mes compétences web, de design et la gestion de la présence en ligne au service de votre société, afin de relever une variété de défis stimulants.</div>
        
        <section className="brands-work-section">
          <div className="brands-card">
            <h2 className="subTitle">Quelques marques & ORGANISMES avec qui j’ai pu collaborer:</h2>
            <div className="brands-carousel">
              <img src={Stromag} alt="ms-innov" className="brand-image"/>
              <img src={MSInnov} alt="stromag" className="brand-image"/>
              <img src={SapeurPompier} alt="Sapeur Pompier de la Guerche sur l'aubois" className="brand-image"/>
            </div>
          </div>
        </section>
        
        <section className="hero">
          <h1>Je transforme <span className="highlight">vos idées en solutions</span></h1>
          <img src={Lamp} alt="lamp" className="lamp"/>
        </section>

        <section className="bento-services">
          <div className="service-card software-development">
            <h2>Développement d’applications multiplateformes & embarquées</h2>
          </div>

          <div className="service-card design">
            <h2>Design UI/UX</h2>
          </div>
          
          <div className="service-card development">
            <h2>Développement Web</h2>
          </div>
          
          <div className="service-card video">
            <h2>Montage Vidéo, Motion design</h2>
          </div>
          
          <div className="service-card streaming">
            <h2>Solutions de<br/>Streaming (Multi-stream, Widgets...)</h2>
          </div>
          
          <div className="service-card gaming">
            <h2>Serious-games, réalité virtuelles ou AR</h2>
          </div>

          <div className="service-card startingames">
            <h2>Avez-vous besoin de plus d’accompagnement pour un projet ou une équipe ?</h2>
            <h3>Nous nous engageons à offrir des prestations de qualité et pouvons constituer une équipe dédiée à votre projet.</h3>
            <img src={StartingamesImage} alt="showcase-team" className="startingames-image"/>
            {/* <svg xmlns="http://www.w3.org/2000/svg" width="331" height="313" fill="none" viewBox="0 0 331 313">
              <mask id="a" x="-4" y="-1" maskUnits="userSpaceOnUse">
                <path fill="#C2C3CC" stroke="#000" d="M278.5 154.023C193.3-63.177 58.667-2.81-3 49.523v504h767v-369c-126.333 80.334-400.3 186.7-485.5-30.5Z"/>
              </mask>
              <g mask="url(#a)">
                <path fill="url(#b)" d="M-41 0h372v363H-41z"/>
              </g>
              <defs>
                <pattern id="b" width="1" height="1" patternContentUnits="objectBoundingBox">
                  <use href="#c" transform="matrix(.00075 0 0 .00077 -.15 0)"/>
                </pattern>
                <image id="c" width="1728" height="1296" data-name="image.png" href={StartingamesImage}/>
              </defs>
            </svg> */}

          </div>

          <div className="service-card contact">
            <img src={ContactImage} alt="showcase-computer" className="contact-image"/>
            <svg viewBox="0 0 1040 228" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M491.5 68.9999C229.5 -54.2001 45 17.6666 -14.5 68.9999V79.5V306L1044 299.5V43C971 103.667 753.5 192.2 491.5 68.9999Z" fill="currentColor"/>
            </svg>

          </div>

          <div className="service-card map">
            <MapLeaflet/>
          </div>
        </section>

        <section className="showcase-project">
          <h1>Propulsez votre <span className="highlight">présence digitale</span> avec des <span className="highlight">expériences créatives !</span></h1>
          <div className="portfolio-grid">
            {featuredProjects.map((project) => (
              <article className="portfolio-card" key={project.title}>
                <img src={project.image} alt={project.alt} className="portfolio-card-image" />
                <div className="portfolio-card-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                  <div className="portfolio-card-tags">
                    {project.tags.map((tag) => (
                      <span className="portfolio-card-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a href="#contact" className="portfolio-cta">
            <span>En découvrir plus</span>
            <FontAwesomeIcon icon={faArrowRightLong} />
          </a>
          <img src={Rocket} alt="Rocker" className="rocket"/>
        </section>

        <section className="contact" id="contact">
          <div className="contact-container">
            <h2 className="subTitle">On se lance en collaboration ?</h2>
            <div className="contact-email-row">
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <button
                type="button"
                className={`copy-email-button${isEmailCopied ? " is-copied" : ""}`}
                onClick={copyEmailToClipboard}
                aria-label={isEmailCopied ? "Adresse email copiee" : "Copier l'adresse email"}
                title={isEmailCopied ? "Adresse copiee" : "Copier l'adresse email"}
              >
                <FontAwesomeIcon
                  icon={isEmailCopied ? faCheck : faCopy}
                  className="copy-email-icon"
                />
              </button>
            </div>
            <div className="social-links-contact-container">
              <div className="social-links">
                <a href="#" className="social-link">
                  <FontAwesomeIcon icon={faLinkedin} className="social-icon" />
                  <span>Linkedin</span>
                </a>
                
                <a href="#" className="social-link">
                  <FontAwesomeIcon icon={faGithub} className="social-icon" />
                  <span>GitHub</span>
                </a>
                
                <a href="#" className="social-link">
                  <FontAwesomeIcon icon={faBehance} className="social-icon" />
                  <span>Behance</span>
                </a>
                
                <a href="#" className="social-link">
                  <FontAwesomeIcon icon={faTableCells} className="social-icon" />
                  <span>Bento</span>
                </a>
                
                <a href="#" className="social-link">
                  <FontAwesomeIcon icon={faInstagram} className="social-icon" />
                  <span>Instagram</span>
                </a>
                
                <a href="#" className="social-link">
                  <FontAwesomeIcon icon={faYoutube} className="social-icon" />
                  <span>Youtube</span>
                </a>
              </div>
            </div>
          </div>
          <img src={Envelope} alt="Envelope" className="envelope"/>
        </section>
      </main>
    </div>
  );
}

export default App;
