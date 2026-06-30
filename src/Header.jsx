import "./Header.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLinkedin, 
  faGithub, 
  faBehance, 
  faInstagram, 
  faYoutube 
} from '@fortawesome/free-brands-svg-icons';
import { faTableCells } from '@fortawesome/free-solid-svg-icons';
import profileIcon from './assets/Icon.png';
import { useState, useEffect } from 'react';

// Import des icônes personnalisées
import Clear from './assets/weather-icons/Clear-night.png';
import Cloudy from './assets/weather-icons/Cloudy-clearAtTimes.png';
import Fog from './assets/weather-icons/Fog.png';
import PartlyCloudy from './assets/weather-icons/Partly-cloudy.png';
import Rain from './assets/weather-icons/Rain.png';
import Snow from './assets/weather-icons/Snow.png';

import Thunderstorm from './assets/weather-icons/Sever-thunderstorm.png';
import Sleet from './assets/weather-icons/Sleet.png';
import RainAndSnow from './assets/weather-icons/Scatterad-showers.png';


const Header = () => {
  const [time, setTime] = useState('');
  const [weather, setWeather] = useState(null);
  const [weatherCode, setWeatherCode] = useState(0);

  // Fonction pour obtenir l'icône en fonction du code météo
  const getWeatherIcon = (code) => {
    switch (code) {
      case 0: return <img src={Clear} alt="" />;
      case 1: return <img src={PartlyCloudy} alt="" />;
      case 2: return <img src={Cloudy} alt="" />;
      case 3: return <img src={Cloudy} alt="" />;
      case 4: return <img src={Fog} alt="" />;
      case 5: return <img src={Rain} alt="" />;
      case 6: return <img src={Rain} alt="" />;
      case 7: return <img src={Snow} alt="" />;
      case 8: return <img src={RainAndSnow} alt="" />;
      case 9: return <img src={Thunderstorm} alt="" />;
      case 10: return <img src={Sleet} alt="" />;
      default: return <img src={Clear} alt="" />;
    }
  };

  // Mise à jour de l'heure
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).toUpperCase());
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  // Récupération de la météo
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const lat = 46.9908;
        const lon = 3.1569;
        
        const response = await fetch(
          `https://api.meteo-concept.com/api/forecast/nextHours?token=${import.meta.env.VITE_METEOFRANCE_API_KEY}&latlng=${lat},${lon}`
        );
        const data = await response.json();
        
        if (data && data.forecast) {
          setWeather(data.forecast[0].temp2m);
          setWeatherCode(data.forecast[0].weather);
        } else {
          console.error('Structure de données inattendue:', data);
          setWeather(null);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération de la météo:', error);
        setWeather(null);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 1800000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <div className="icon">
            <img 
              src={profileIcon}
              alt="Profile" 
              className="profile-image"
            />
          </div>
          
          <div className="info-group">
            <div className="location-info">
              <span>France (Nevers) {time}</span>
              <div className="weather-container">
                <span className="weather-icon">
                  {getWeatherIcon(weatherCode)}
                </span>
                <span className="temperature">
                  {weather ? `${weather}°C` : '...'}
                </span>
              </div>
            </div>
            
            <div className="status">
              <div className="status-indicator"></div>
              <span>open to work</span>
            </div>
          </div>
        </div>
        
        <div className="social-links-container">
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

      <h1 className="hero-title">Bonjour, je suis <span className="highlight">Joachim Miens</span> <span className="wave-emoji">👋</span></h1>
      <h1 className="hero-job">CRÉATEUR DE SOLUTION FULLSTACK &<br/>MONTEUR/VIDÉASTE</h1>

    </header>
  );
};

export default Header;
