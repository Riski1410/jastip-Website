"use client";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function BasicMap() {
  return (
    <MapContainer center={[-6.2, 106.816666]} zoom={13} style={{ height: '400px', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[-6.2, 106.816666]}>
        <Popup>
          Contoh lokasi Jastip di Jakarta.
        </Popup>
      </Marker>
    </MapContainer>
  );
}
