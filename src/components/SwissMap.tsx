'use client';

import { MapContainer, TileLayer, Marker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { companies } from '@/data/companies';
import { Company } from '@/types/company';
import { useMemo } from 'react';

// Helper: distance between two coordinates in meters (Haversine)
const metersBetween = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371000; // Earth radius in meters
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * If multiple company markers are too close, this function spreads them around
 * the original central position to avoid visual overlap.
 */
const computeAdjustedPositions = (
  companiesList: Company[],
  thresholdMeters = 30,
  baseRadiusMeters = 35 // Slightly increased radius for new marker size
): Record<string, [number, number]> => {
  const adjustedPositions: Record<string, [number, number]> = {};
  const processedCompanyIds = new Set<string>();

  for (let i = 0; i < companiesList.length; i++) {
    const currentCompany = companiesList[i];
    if (processedCompanyIds.has(currentCompany.id)) {
      continue;
    }

    const closeGroup = [currentCompany];
    processedCompanyIds.add(currentCompany.id);

    for (let j = i + 1; j < companiesList.length; j++) {
      const otherCompany = companiesList[j];
      if (processedCompanyIds.has(otherCompany.id)) {
        continue;
      }
      const distance = metersBetween(
        currentCompany.location.lat,
        currentCompany.location.lng,
        otherCompany.location.lat,
        otherCompany.location.lng
      );
      if (distance <= thresholdMeters) {
        closeGroup.push(otherCompany);
        processedCompanyIds.add(otherCompany.id);
      }
    }

    if (closeGroup.length === 1) {
      adjustedPositions[currentCompany.id] = [
        currentCompany.location.lat,
        currentCompany.location.lng,
      ];
    } else {
      const centerLat = currentCompany.location.lat;
      const centerLng = currentCompany.location.lng;
      const groupSize = closeGroup.length;
      const radius = baseRadiusMeters * (1 + Math.log10(groupSize));

      closeGroup.forEach((company, index) => {
        const angle = (2 * Math.PI * index) / groupSize + (Math.random() - 0.5) * 0.1;
        const deltaLat = (radius * Math.cos(angle)) / 111320;
        const deltaLng =
          (radius * Math.sin(angle)) / (111320 * Math.cos((centerLat * Math.PI) / 180));
        
        adjustedPositions[company.id] = [centerLat + deltaLat, centerLng + deltaLng];
      });
    }
  }

  return adjustedPositions;
};

// This fix is necessary to make Leaflet's default icon work with Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;

const createCustomIcon = (company: Company) => {
  return L.divIcon({
    className: 'custom-company-marker', // This class is mainly for the hover effect now
    html: `
      <div class="marker-logo-wrapper">
        <img 
          src="${company.logo}" 
          alt="${company.name}" 
          class="marker-logo"
          onerror="this.style.display='none'"
        />
      </div>
    `,
    iconSize: [48, 48], // Match the new size in CSS
    iconAnchor: [24, 24], // Center of the new size
  });
};

export default function SwissMap() {
  const adjustedPositions = useMemo(
    () => computeAdjustedPositions(companies),
    []
  );

  return (
    <MapContainer
      center={[46.5197, 6.6323]}
      zoom={13}
      className="h-full w-full"
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {companies.map((company) => {
        const pos = adjustedPositions[company.id] ?? [company.location.lat, company.location.lng];
        return (
          <Marker
            key={company.id}
            position={pos}
            icon={createCustomIcon(company)}
          >
            <Tooltip
              direction="bottom"
              offset={[0, 24]} // Position tooltip below the icon
              opacity={1}
              permanent={false} // Show on hover
              className="company-tooltip" // Apply custom styles
            >
              {company.name}
            </Tooltip>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
