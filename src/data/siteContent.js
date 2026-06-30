import MSInnov from "../assets/brands/msinnov.png";
import Stromag from "../assets/brands/stromag.png";
import SapeurPompier from "../assets/brands/sapeur_pompier.png";
import ContactImage from "../assets/contact-image.png";
import StartingamesImage from "../assets/startingames.png";
import TeamWorkImage from "../assets/47dee861a166ade759ad12393ef9bc5c.png";

// Données éditoriales séparées des composants pour garder le JSX lisible
// et faciliter une future migration vers un CMS ou un fichier JSON.
export const brandLogos = [
  {
    image: Stromag,
    alt: "Logo Stromag",
  },
  {
    image: MSInnov,
    alt: "Logo MS Innov",
  },
  {
    image: SapeurPompier,
    alt: "Logo des sapeurs pompiers de La Guerche-sur-l'Aubois",
  },
];

export const featuredProjects = [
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
