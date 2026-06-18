import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "framer-motion";

export function InteractiveMap({ company }: { company: any }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="absolute inset-0 bg-surface" />;
  }

  // Create a beautiful custom gold pin for the map
  const customIcon = L.divIcon({
    className: "custom-pin",
    html: `<div class="relative flex items-center justify-center w-8 h-8">
             <span class="absolute inset-0 animate-ping rounded-full bg-gold/40"></span>
             <span class="relative h-4 w-4 rounded-full bg-gold shadow-[0_0_12px_#1b5080]"></span>
           </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });

  return (
    <div className="absolute inset-0 h-full w-full z-0 group-hover:opacity-100 opacity-90 transition-opacity duration-700">
      <MapContainer 
        center={[17.4405, 78.4643]} 
        zoom={14} 
        scrollWheelZoom={false}
        zoomControl={false}
        className="h-full w-full"
        style={{ background: "#06121e" }} // dark blue base
      >
        {/* CartoDB Dark Matter TileLayer - absolutely stunning out of the box */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />
        <Marker position={[17.4405, 78.4643]} icon={customIcon} />
      </MapContainer>
    </div>
  );
}
