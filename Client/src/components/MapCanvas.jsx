import { useEffect } from 'react';
import { MapContainer, TileLayer, Pane, Polyline, CircleMarker, Tooltip, ZoomControl, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { MODES } from '../lib/data';

const OSM_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function FitBounds({ pts }) {
  const map = useMap();
  useEffect(() => {
    const desktop = window.innerWidth >= 1024;
    map.fitBounds(pts, { paddingTopLeft: [desktop ? 480 : 40, 60], paddingBottomRight: [40, desktop ? 60 : 340], maxZoom: 14 });
  }, [pts, map]);
  return null;
}

export default function MapCanvas({ geo, option, dark }) {
  const legs = geo && option ? option.legs.map((l, i) => ({ mode: l.mode, positions: [geo.pts[i], geo.pts[i + 1]] })) : [];
  const casing = dark ? '#0f172a' : '#ffffff';
  const round = { lineCap: 'round', lineJoin: 'round' };

  return (
    <MapContainer center={[21.22, 81.45]} zoom={10} zoomControl={false} className={`h-full w-full ${dark ? 'map-dark' : ''}`}>
      <TileLayer url={OSM_URL} attribution={OSM_ATTRIBUTION} maxZoom={19} />
      <ZoomControl position="topright" />
      {geo && <FitBounds pts={geo.pts} />}

      {/* All casings first, then colored lines, so segments never cover each other */}
      {legs.map((l, i) => (
        <Polyline key={`casing-${option.label}-${i}`} positions={l.positions} pathOptions={{ color: casing, weight: 10, opacity: 0.95, ...round }} />
      ))}
      {legs.map((l, i) => (
        <Polyline key={`line-${option.label}-${i}`} positions={l.positions}
          pathOptions={{ color: MODES[l.mode]?.hex ?? '#10b981', weight: 5, opacity: 1, dashArray: l.mode === 'Walk' ? '1 10' : undefined, ...round }} />
      ))}

      {/* Own pane (above the route layer) keeps pins on top after switching tabs */}
      <Pane name="pins" style={{ zIndex: 640 }}>
        {geo && geo.pts.map((p, i) => (
          <CircleMarker key={i} pane="pins" center={p} radius={i === 0 || i === 3 ? 10 : 6}
            pathOptions={{ color: '#ffffff', weight: 3, fillOpacity: 1, fillColor: i === 0 ? '#10b981' : i === 3 ? '#ef4444' : '#475569' }}>
            <Tooltip direction="top">{geo.names[i]}</Tooltip>
          </CircleMarker>
        ))}
      </Pane>
    </MapContainer>
  );
}
