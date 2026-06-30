import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix des icônes Leaflet avec des imports ES6
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Correction des icônes par défaut
const customIcon = new L.Icon({
  iconRetinaUrl: iconRetinaUrl,
  iconUrl: iconUrl,
  shadowUrl: shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const MapLeaflet = () => {
  const position = [46.9896, 3.159]; // Coordonnées de Nevers

  return (
    <MapContainer center={position} zoom={12} className="leaflet-container">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        tileSize={256}
      />
      <Marker position={position} icon={customIcon}>
        <Popup>Bienvenue à Nevers !</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapLeaflet;
