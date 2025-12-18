'use client';

import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { companies } from '@/data/companies';
import { Company } from '@/types/company';
import { useState, useEffect } from 'react';

// Fix for default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;

const createCustomIcon = (company: Company) => {
  return L.divIcon({
    className: 'custom-company-marker',
    html: `
      <div style="display: flex; flex-direction: column; align-items: center; gap: 4px;">
        <div style="
          background-color: white;
          width: 40px;
          height: 40px;
          border-radius: 6px;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        ">
          <img 
            src="${company.logo}" 
            alt="${company.name}" 
            style="
              width: 32px;
              height: 32px;
              object-fit: contain;
            "
            onerror="this.style.display='none'"
          />
        </div>
        <div style="
          white-space: nowrap;
          font-size: 12px;
          font-weight: 500;
          color: #000;
          text-shadow: 1px 1px 2px rgba(255,255,255,0.8), -1px -1px 2px rgba(255,255,255,0.8);
        ">
          ${company.name}
        </div>
      </div>
    `,
    iconSize: [100, 70],
    iconAnchor: [50, 20],
  });
};

export default function SwissMap() {
  // Helper to offset markers that are too close
  function getOffsetPositions(companies: Company[]) {
    const MIN_DIST = 0.0005; // ~50m, adjust as needed
    const offsetAmount = 0.0005; // ~50m
    const placed: { lat: number; lng: number }[] = [];
    return companies.map((company, idx) => {
      let { lat, lng } = company.location;
      let n = 0;
      // Check for previous markers that are too close
      for (let i = 0; i < placed.length; i++) {
        const prev = placed[i];
        const dLat = lat - prev.lat;
        const dLng = lng - prev.lng;
        const dist = Math.sqrt(dLat * dLat + dLng * dLng);
        if (dist < MIN_DIST) {
          n++;
        }
      }
      // Offset if overlapping
      if (n > 0) {
        // Spread in a circle
        const angle = (2 * Math.PI * n) / 6; // up to 6 in a circle
        lat += Math.sin(angle) * offsetAmount;
        lng += Math.cos(angle) * offsetAmount;
      }
      placed.push({ lat, lng });
      return { ...company, location: { lat, lng } };
    });
  }

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700">Loading Map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[46.5197, 6.6323]} // Centered on Lausanne
        zoom={13} // Zoomed in on Lausanne
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        {getOffsetPositions(companies).map((company) => (
          <Marker
            key={company.id + '-' + company.location.lat + '-' + company.location.lng}
            position={[company.location.lat, company.location.lng]}
            icon={createCustomIcon(company)}
          />
        ))}
      </MapContainer>
    </div>
  );
}
