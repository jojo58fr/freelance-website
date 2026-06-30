/* eslint-disable react/prop-types */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import styles from "./ScrollToTopButton.module.scss";

/**
 * Action flottante permettant de revenir rapidement en haut de page.
 */
function ScrollToTopButton({ isVisible, onClick }) {
  return (
    <button
      type="button"
      className={`${styles.button} ${isVisible ? styles.visible : ""}`}
      onClick={onClick}
      aria-label="Retour en haut"
    >
      <FontAwesomeIcon icon={faArrowUp} />
    </button>
  );
}

export default ScrollToTopButton;
