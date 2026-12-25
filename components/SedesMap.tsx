import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { RefreshCw } from 'lucide-react';
import { SedeInfo, SedeMapFilter, buildSedeWhatsapp } from '../data/sedesData';

interface SedesMapProps {
  sedes: SedeInfo[];
  activeZone: SedeMapFilter;
  onZoneChange: (zone: SedeMapFilter) => void;
  selectedSedeId: string | null;
  onSelectSede: (sedeId: string | null) => void;
  focusRequestTick: number;
}

const createSealMarkerIcon = (isCentral: boolean, isSelected: boolean): L.DivIcon => {
  const outerSize = isCentral ? 54 : 46;
  const circleSize = isCentral ? 48 : 42;
  const logoSize = isCentral ? 34 : 28;
  const bgColor = isSelected ? '#E6C27A' : isCentral ? '#DEB463' : '#D4AA6A';
  const borderWidth = isCentral ? 3 : 2.5;
  const ringShadow = isSelected
    ? '0 0 0 3px #1C130D, 0 0 0 5px #E6C27A, 0 6px 16px rgba(0,0,0,0.62)'
    : isCentral
      ? '0 0 0 3px #D4AA6A, 0 6px 16px rgba(0,0,0,0.58)'
      : '0 4px 12px rgba(0,0,0,0.48)';

  return L.divIcon({
    className: 'sedes-seal-marker',
    html: `
      <div style="width:${outerSize}px;height:${outerSize}px;display:flex;align-items:center;justify-content:center;">
        <div style="width:${circleSize}px;height:${circleSize}px;border-radius:9999px;background:${bgColor};border:${borderWidth}px solid #1C130D;box-shadow:${ringShadow};display:flex;align-items:center;justify-content:center;transform:${isSelected ? 'scale(1.06)' : 'scale(1)'};transition:transform 150ms ease;">
          <img src="/images/logo-160.webp" alt="" width="${logoSize}" height="${logoSize}" decoding="async" style="width:${logoSize}px;height:${logoSize}px;object-fit:contain;display:block;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(28,19,13,0.35));" />
        </div>
      </div>
    `,
    iconSize: [outerSize, outerSize],
    iconAnchor: [Math.round(outerSize / 2), Math.round(outerSize / 2)],
    popupAnchor: [0, -(Math.round(outerSize / 2) + 4)],
  });
};

const isSafeExternalUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

const buildSedePopupElement = (sede: SedeInfo): HTMLDivElement => {
  const container = document.createElement('div');
  container.style.minWidth = '210px';
  container.style.maxWidth = '252px';
  container.style.fontFamily = "'Plus Jakarta Sans', system-ui, sans-serif";
  container.style.color = '#1C130D';

  const kicker = document.createElement('p');
  kicker.textContent = sede.isCentral ? `Sede Central · ${sede.city}` : sede.city;
  kicker.style.margin = '0 0 2px';
  kicker.style.fontSize = '11px';
  kicker.style.fontWeight = '700';
  kicker.style.textTransform = 'uppercase';
  kicker.style.letterSpacing = '0.08em';
  kicker.style.color = '#7A4E22';
  container.appendChild(kicker);

  const title = document.createElement('h3');
  title.textContent = sede.name;
  title.style.margin = '0 0 6px';
  title.style.fontSize = '15px';
  title.style.fontWeight = '800';
  title.style.lineHeight = '1.2';
  title.style.color = '#140E0A';
  container.appendChild(title);

  const address = document.createElement('p');
  address.textContent = sede.address;
  address.style.margin = '0 0 4px';
  address.style.fontSize = '12.5px';
  address.style.lineHeight = '1.35';
  address.style.color = '#2C1E14';
  container.appendChild(address);

  const schedule = document.createElement('p');
  schedule.textContent = sede.schedule;
  schedule.style.margin = '0 0 10px';
  schedule.style.fontSize = '12px';
  schedule.style.fontWeight = '600';
  schedule.style.lineHeight = '1.35';
  schedule.style.color = '#523B26';
  container.appendChild(schedule);

  const actions = document.createElement('div');
  actions.style.display = 'flex';
  actions.style.gap = '6px';
  actions.style.flexWrap = 'wrap';

  const waHref = buildSedeWhatsapp(sede.name, sede.city);
  const waBtn = document.createElement('a');
  waBtn.href = isSafeExternalUrl(waHref) ? waHref : '#';
  waBtn.target = '_blank';
  waBtn.rel = 'noopener noreferrer';
  waBtn.textContent = 'WhatsApp';
  waBtn.style.flex = '1 1 100px';
  waBtn.style.textAlign = 'center';
  waBtn.style.padding = '8px 10px';
  waBtn.style.borderRadius = '5px';
  waBtn.style.background = '#D4AA6A';
  waBtn.style.border = '1px solid #1C130D';
  waBtn.style.color = '#140E0A';
  waBtn.style.fontSize = '12px';
  waBtn.style.fontWeight = '800';
  waBtn.style.textDecoration = 'none';
  actions.appendChild(waBtn);

  const mapsHref = isSafeExternalUrl(sede.mapUrl) ? sede.mapUrl : '#';
  const mapsBtn = document.createElement('a');
  mapsBtn.href = mapsHref;
  mapsBtn.target = '_blank';
  mapsBtn.rel = 'noopener noreferrer';
  mapsBtn.textContent = 'Cómo llegar';
  mapsBtn.style.flex = '1 1 100px';
  mapsBtn.style.textAlign = 'center';
  mapsBtn.style.padding = '8px 10px';
  mapsBtn.style.borderRadius = '5px';
  mapsBtn.style.background = '#1C130D';
  mapsBtn.style.border = '1px solid #1C130D';
  mapsBtn.style.color = '#FCF8F2';
  mapsBtn.style.fontSize = '12px';
  mapsBtn.style.fontWeight = '700';
  mapsBtn.style.textDecoration = 'none';
  actions.appendChild(mapsBtn);

  container.appendChild(actions);
  return container;
};

const SedesMap: React.FC<SedesMapProps> = ({
  sedes,
  activeZone,
  onZoneChange,
  selectedSedeId,
  onSelectSede,
  focusRequestTick,
}) => {
  const mapElementRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerByIdRef = useRef<Map<string, L.Marker>>(new Map());
  const tileErrorsCountRef = useRef(0);

  const [tilesFailed, setTilesFailed] = useState(false);

  const ambaCount = useMemo(
    () => sedes.filter((s) => s.zone === 'amba').length,
    [sedes]
  );
  const barilocheCount = useMemo(
    () => sedes.filter((s) => s.zone === 'bariloche').length,
    [sedes]
  );

  const visibleSedes = useMemo(
    () => (activeZone === 'all' ? sedes : sedes.filter((s) => s.zone === activeZone)),
    [sedes, activeZone]
  );

  const unverifiedVisibleSedes = useMemo(
    () => visibleSedes.filter((s) => !s.coordsVerified || !s.coords),
    [visibleSedes]
  );

  // Inicializar Leaflet + OpenStreetMap (sin API key)
  useEffect(() => {
    const container = mapElementRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [-34.65, -58.35],
      zoom: 10,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    });

    tileLayer.on('tileerror', () => {
      tileErrorsCountRef.current += 1;
      if (tileErrorsCountRef.current >= 3) {
        setTilesFailed(true);
      }
    });

    tileLayer.on('tileload', () => {
      tileErrorsCountRef.current = 0;
      setTilesFailed(false);
    });

    tileLayer.addTo(map);

    const markersLayer = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    tileLayerRef.current = tileLayer;
    markersLayerRef.current = markersLayer;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
      markerByIdRef.current.clear();
    };
  }, []);

  // Sincronizar marcadores y encuadre cuando cambia el filtro
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    markerByIdRef.current.clear();

    const boundsPoints: L.LatLngExpression[] = [];

    visibleSedes.forEach((sede) => {
      if (!sede.coordsVerified || !sede.coords) return;

      const latLng: L.LatLngExpression = [sede.coords.lat, sede.coords.lng];
      boundsPoints.push(latLng);

      const marker = L.marker(latLng, {
        icon: createSealMarkerIcon(Boolean(sede.isCentral), selectedSedeId === sede.id),
        title: `${sede.name} (${sede.city})`,
        alt: `${sede.name} — ${sede.address}`,
        zIndexOffset: sede.isCentral ? 300 : 100,
      });

      marker.bindPopup(buildSedePopupElement(sede), {
        maxWidth: 268,
        closeButton: true,
        autoPan: true,
        autoPanPadding: [12, 12],
        keepInView: true,
      });

      marker.on('click', () => {
        onSelectSede(sede.id);
      });

      marker.addTo(markersLayer);
      markerByIdRef.current.set(sede.id, marker);
    });

    if (boundsPoints.length === 1) {
      map.setView(boundsPoints[0], 14, { animate: true });
    } else if (boundsPoints.length > 1) {
      const bounds = L.latLngBounds(boundsPoints);
      const maxZoom = activeZone === 'bariloche' ? 14 : activeZone === 'amba' ? 12 : 6;
      map.fitBounds(bounds, {
        padding: [36, 36],
        maxZoom,
        animate: true,
      });
    }
  }, [visibleSedes, activeZone]);

  // Reflejar selección visual sin perder el encuadre actual
  useEffect(() => {
    visibleSedes.forEach((sede) => {
      const marker = markerByIdRef.current.get(sede.id);
      if (marker) {
        marker.setIcon(
          createSealMarkerIcon(Boolean(sede.isCentral), selectedSedeId === sede.id)
        );
      }
    });
  }, [selectedSedeId, visibleSedes]);

  // Centrar y abrir popup al tocar "Ver en el mapa" en una tarjeta
  useEffect(() => {
    if (!focusRequestTick || !selectedSedeId) return;
    const map = mapInstanceRef.current;
    const targetSede = sedes.find((s) => s.id === selectedSedeId);
    if (!map || !targetSede || !targetSede.coordsVerified || !targetSede.coords) return;

    const marker = markerByIdRef.current.get(selectedSedeId);
    map.setView([targetSede.coords.lat, targetSede.coords.lng], 15, { animate: true });
    if (marker) {
      marker.openPopup();
    }
  }, [focusRequestTick, selectedSedeId, sedes]);

  const handleRetryTiles = () => {
    tileErrorsCountRef.current = 0;
    setTilesFailed(false);
    if (tileLayerRef.current) {
      tileLayerRef.current.redraw();
    }
    if (mapInstanceRef.current) {
      mapInstanceRef.current.invalidateSize();
    }
  };

  const filterButtons: { id: SedeMapFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Todas', count: sedes.length },
    { id: 'amba', label: 'AMBA y La Plata', count: ambaCount },
    { id: 'bariloche', label: 'Bariloche', count: barilocheCount },
  ];

  return (
    <section
      aria-label="Sedes de Esgrima Criolla"
      className="mb-8 md:mb-10 rounded-md border border-gold/30 bg-card-depth overflow-hidden shadow-xl"
    >
      {/* Barra de filtros sincronizada (sin recorte en 390px) */}
      <div className="px-3.5 sm:px-6 py-3.5 border-b border-gold/20 bg-void/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="font-display text-xs sm:text-sm font-semibold text-stone-200 tabular-nums">
          Mostrando <span className="text-gold font-bold">{visibleSedes.length}</span> de{' '}
          <span>{sedes.length}</span> sedes vigentes
        </p>

        <div
          role="tablist"
          aria-label="Filtrar sedes por zona"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          {filterButtons.map((btn) => {
            const isActive = activeZone === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onZoneChange(btn.id);
                  if (selectedSedeId) {
                    const selected = sedes.find((s) => s.id === selectedSedeId);
                    if (selected && btn.id !== 'all' && selected.zone !== btn.id) {
                      onSelectSede(null);
                    }
                  }
                }}
                className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-md font-display text-xs sm:text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  isActive
                    ? 'bg-gold text-void border border-gold'
                    : 'bg-card-depth text-stone-200 border border-gold/30 hover:border-gold hover:text-gold'
                }`}
              >
                {btn.label} ({btn.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Aviso compacto de una línea si fallan los tiles (sin ocultar la lista) */}
      {tilesFailed && (
        <div
          role="status"
          className="px-3.5 sm:px-6 py-2 bg-void border-b border-gold/25 flex items-center justify-between gap-2 text-xs text-stone-200"
        >
          <span className="truncate">
            No se cargó el fondo del mapa; la lista completa de sedes sigue disponible abajo.
          </span>
          <button
            type="button"
            onClick={handleRetryTiles}
            className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded border border-gold/40 text-gold hover:bg-gold/10 font-display font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reintentar</span>
          </button>
        </div>
      )}

      {unverifiedVisibleSedes.length > 0 && (
        <div className="px-3.5 sm:px-6 py-2 bg-void/80 border-b border-gold/15 text-xs text-stone-300">
          Coordenada pendiente de verificación:{' '}
          {unverifiedVisibleSedes.map((s) => `${s.name} (${s.city})`).join(', ')}.
        </div>
      )}

      {/* Contenedor Leaflet de altura contenida en mobile 390px y escritorio */}
      <div className="relative w-full h-[300px] sm:h-[360px] md:h-[420px] bg-card-depth">
        <div
          ref={mapElementRef}
          className="w-full h-full z-10"
          aria-label="Mapa OpenStreetMap con las sedes de Esgrima Criolla"
        />
      </div>
    </section>
  );
};

export default SedesMap;
