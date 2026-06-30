import { useEffect, useState } from "react";
import profileIcon from "../../assets/Icon.png";
import Clear from "../../assets/weather-icons/Clear-night.png";
import Cloudy from "../../assets/weather-icons/Cloudy-clearAtTimes.png";
import Fog from "../../assets/weather-icons/Fog.png";
import PartlyCloudy from "../../assets/weather-icons/Partly-cloudy.png";
import Rain from "../../assets/weather-icons/Rain.png";
import Snow from "../../assets/weather-icons/Snow.png";
import Thunderstorm from "../../assets/weather-icons/Sever-thunderstorm.png";
import Sleet from "../../assets/weather-icons/Sleet.png";
import RainAndSnow from "../../assets/weather-icons/Scatterad-showers.png";
import SocialLinks from "../SocialLinks/SocialLinks";
import styles from "./Header.module.scss";

const weatherIcons = {
  0: Clear,
  1: PartlyCloudy,
  2: Cloudy,
  3: Cloudy,
  4: Fog,
  5: Rain,
  6: Rain,
  7: Snow,
  8: RainAndSnow,
  9: Thunderstorm,
  10: Sleet,
};

/**
 * Entête principal avec identité, heure locale et météo de Nevers.
 * La météo est rafraîchie périodiquement depuis Météo Concept.
 */
function Header() {
  const [time, setTime] = useState("");
  const [weather, setWeather] = useState(null);
  const [weatherCode, setWeatherCode] = useState(0);

  useEffect(() => {
    // L'heure est recalculée chaque minute pour éviter une fréquence inutile.
    const updateTime = () => {
      const now = new Date();

      setTime(
        now
          .toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
          .toUpperCase()
      );
    };

    updateTime();
    const interval = window.setInterval(updateTime, 60000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    // La page n'a besoin que du prochain créneau météo pour afficher
    // un indicateur léger dans l'en-tête.
    const fetchWeather = async () => {
      try {
        const lat = 46.9908;
        const lon = 3.1569;

        const response = await fetch(
          `https://api.meteo-concept.com/api/forecast/nextHours?token=${import.meta.env.VITE_METEOFRANCE_API_KEY}&latlng=${lat},${lon}`
        );
        const data = await response.json();

        if (data?.forecast?.length) {
          setWeather(data.forecast[0].temp2m);
          setWeatherCode(data.forecast[0].weather);
          return;
        }

        setWeather(null);
      } catch (error) {
        console.error("Erreur lors de la récupération de la météo:", error);
        setWeather(null);
      }
    };

    fetchWeather();
    const interval = window.setInterval(fetchWeather, 1800000);

    return () => window.clearInterval(interval);
  }, []);

  const weatherIcon = weatherIcons[weatherCode] ?? Clear;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.icon}>
            <img
              src={profileIcon}
              alt="Photo de profil de Joachim Miens, développeur full-stack freelance"
              className={styles.profileImage}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className={styles.infoGroup}>
            <div className={styles.locationInfo}>
              <span>France (Nevers) {time}</span>
              <div className={styles.weather}>
                <span className={styles.weatherIcon}>
                  <img src={weatherIcon} alt="" aria-hidden="true" />
                </span>
                <span className={styles.temperature}>{weather ? `${weather}°C` : "..."}</span>
              </div>
            </div>

            <div className={styles.status}>
              <div className={styles.statusIndicator}></div>
              <span>open to work</span>
            </div>
          </div>
        </div>

        <SocialLinks variant="header" />
      </div>

      <h1 className={styles.heroTitle} data-animated-title="true">
        Bonjour, je suis <span className={styles.highlight}>Joachim Miens</span>{" "}
        <span className={styles.waveEmoji}>👋</span>
      </h1>
      <h2 className={styles.heroJob} data-animated-title="true">
        CRÉATEUR DE SOLUTION FULLSTACK &<br />
        MONTEUR/VIDÉASTE
      </h2>
    </header>
  );
}

export default Header;
