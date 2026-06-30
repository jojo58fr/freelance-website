/* eslint-disable react/prop-types */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { socialLinks } from "../../data/socialLinks";
import styles from "./SocialLinks.module.scss";

const variantClassNames = {
  header: styles.header,
  contact: styles.contact,
};

/**
 * Liste de liens sociaux réutilisable.
 * Le variant adapte uniquement la mise en page selon le contexte.
 */
function SocialLinks({ variant = "header" }) {
  const variantClassName = variantClassNames[variant] ?? styles.header;

  return (
    <div className={`${styles.container} ${variantClassName}`}>
      <div className={styles.links}>
        {socialLinks.map((link) => (
          <a
            href={link.href}
            className={styles.link}
            key={link.label}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noreferrer noopener me" : undefined}
          >
            <FontAwesomeIcon icon={link.icon} className={styles.icon} />
            <span className={styles.label}>{link.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default SocialLinks;
