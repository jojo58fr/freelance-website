/* eslint-disable react/prop-types */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import Envelope from "../../assets/envelope1x.png";
import SocialLinks from "../../components/SocialLinks/SocialLinks";
import styles from "./ContactSection.module.scss";

/**
 * Bloc de contact final avec copie d'email et accès aux réseaux.
 */
function ContactSection({ contactEmail, isEmailCopied, onCopyEmail }) {
  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-title">
      <div className={styles.container}>
        <h2 className={styles.title} id="contact-title" data-animated-title="true">
          On se lance en collaboration ?
        </h2>

        <address className={styles.address}>
          <div className={styles.emailRow}>
            <a href={`mailto:${contactEmail}`} className={styles.emailLink}>
              {contactEmail}
            </a>
            <button
              type="button"
              className={`${styles.copyButton} ${isEmailCopied ? styles.copyButtonCopied : ""}`}
              onClick={onCopyEmail}
              aria-label={isEmailCopied ? "Adresse email copiée" : "Copier l'adresse email"}
              title={isEmailCopied ? "Adresse copiée" : "Copier l'adresse email"}
            >
              <FontAwesomeIcon
                icon={isEmailCopied ? faCheck : faCopy}
                className={styles.copyIcon}
              />
            </button>
          </div>
        </address>

        <SocialLinks variant="contact" />
      </div>

      <img
        src={Envelope}
        alt=""
        aria-hidden="true"
        className={styles.envelope}
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}

export default ContactSection;
