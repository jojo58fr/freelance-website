import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";
import styles from "./MapLeaflet.module.scss";

// Leaflet ne résout pas toujours correctement ses assets via le bundle,
// on reconstruit donc explicitement l'icône par défaut.
const customIcon = new L.Icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

/**
 * Carte de localisation centrée sur Nevers.
 */
function MapLeaflet() {
  const position = [46.9896, 3.159];

  return (
    <div className={styles.map}>
      <MapContainer center={position} zoom={12} className={styles.mapContainer}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          tileSize={256}
        />
        <Marker position={position} icon={customIcon}>
          <Popup>Bienvenue à Nevers !</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default MapLeaflet;
