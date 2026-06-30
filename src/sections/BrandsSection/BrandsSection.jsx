/* eslint-disable react/prop-types */
import styles from "./BrandsSection.module.scss";

/**
 * Bandeau de réassurance listant quelques collaborations passées.
 */
function BrandsSection({ brands }) {
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <h2 className={styles.title} data-animated-title="true">
          Quelques marques & organismes avec qui j&apos;ai pu collaborer:
        </h2>
        <div className={styles.carousel}>
          {brands.map((brand) => (
            <img
              src={brand.image}
              alt={brand.alt}
              className={styles.brandImage}
              key={brand.alt}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSection;
