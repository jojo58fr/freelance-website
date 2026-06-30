import {
  faLinkedin,
  faGithub,
  faBehance,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faTableCells } from "@fortawesome/free-solid-svg-icons";

// Les URLs sont encore des placeholders. Le tableau centralise les métadonnées
// pour alimenter plusieurs sections avec la même source.
export const socialLinks = [
  { href: import.meta.env.VITE_LINKEDIN_URL || "#", label: "Linkedin", icon: faLinkedin },
  { href: import.meta.env.VITE_GITHUB_URL || "#", label: "GitHub", icon: faGithub },
  { href: import.meta.env.VITE_BEHANCE_URL || "#", label: "Behance", icon: faBehance },
  { href: import.meta.env.VITE_BENTO_URL || "#", label: "Bento", icon: faTableCells },
  { href: import.meta.env.VITE_INSTAGRAM_URL || "#", label: "Instagram", icon: faInstagram },
  { href: import.meta.env.VITE_YOUTUBE_URL || "#", label: "Youtube", icon: faYoutube },
];
