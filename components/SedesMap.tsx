import React, { useEffect, useRef } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Compass, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { SedeInfo, SedeMapFilter, buildSedeWhatsapp } from '../data/sedesData';

interface SedesMapProps {
  sedes: SedeInfo[];
  activeZone: SedeMapFilter;
  onZoneChange: (zone: SedeMapFilter) => void;
  selectedSedeId: string | null;
  onSelectSede: (id: string | null) => void;
  focusRequestTick: number;
}

const DEFAULT_ARGENTINA_CENTER = { lat: -37.2, lng: -64.5 };

interface MapCameraControllerProps {
  sedes: SedeInfo[];
  activeZone: SedeMapFilter;
  selectedSedeId: string | null;
  focusRequestTick: number;
}

const MapCameraController: React.FC<MapCameraControllerProps> = ({
  sedes,
  activeZone,
  selectedSedeId,
  focusRequestTick,
}) => {
  const map = useMap();
  const coreLib = useMapsLibrary('core');
  const sedesRef = useRef(sedes);
  sedesRef.current = sedes;

  // Fit bounds whenever the user selects a region tab (Todas / AMBA y La Plata / Bariloche)
  useEffect(() => {
    if (!map || !coreLib || selectedSedeId) return;

    const visibleSedes =
      activeZone === 'all'
        ? sedesRef.current
        : sedesRef.current.filter((item) => item.zone === activeZone);

    if (visibleSedes.length === 0) return;

    const bounds = new coreLib.LatLngBounds();
    visibleSedes.forEach((sede) => {
      bounds.extend(sede.coords);
    });

    map.fitBounds(bounds, { top: 64, right: 44, bottom: 56, left: 44 });

    const maxZoomForZone = activeZone === 'bariloche' ? 14 : activeZone === 'amba' ? 12 : 6;
    const listener = map.addListener('idle', () => {
      const currentZoom = map.getZoom();
      if (typeof currentZoom === 'number' && currentZoom > maxZoomForZone) {
        map.setZoom(maxZoomForZone);
      }
      listener.remove();
    });

    return () => {
      listener.remove();
    };
  }, [map, coreLib, activeZone, selectedSedeId]);

  // Smoothly pan & zoom to a specific sede whenever selected from pin or card
  useEffect(() => {
    if (!map || !selectedSedeId) return;
    const target = sedesRef.current.find((item) => item.id === selectedSedeId);
    if (!target) return;

    map.panTo(target.coords);
    const currentZoom = map.getZoom() ?? 5;
    if (currentZoom < 14) {
      map.setZoom(15);
    }
  }, [map, selectedSedeId, focusRequestTick]);

  return null;
};

interface SedeMarkerItemProps {
  sede: SedeInfo;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onClose: () => void;
}

const SedeMarkerItem: React.FC<SedeMarkerItemProps> = ({
  sede,
  isSelected,
  onSelect,
  onClose,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const pinBackground = isSelected
    ? '#D4AA6A'
    : sede.isCentral
      ? '#B7843D'
      : '#2C1E14';
  const pinBorder = isSelected ? '#1C130D' : '#D4AA6A';
  const pinGlyph = isSelected || sede.isCentral ? '#1C130D' : '#D4AA6A';

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={sede.coords}
        title={`${sede.name} — ${sede.city}`}
        zIndex={isSelected ? 30 : sede.isCentral ? 20 : 10}
        onClick={() => onSelect(sede.id)}
      >
        <Pin
          background={pinBackground}
          borderColor={pinBorder}
          glyphColor={pinGlyph}
          scale={isSelected ? 1.28 : sede.isCentral ? 1.15 : 1.05}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={300}
          onCloseClick={onClose}
        >
          <div className="p-1.5 text-[#1C130D] font-sans">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8B5A2B] mb-0.5">
              {sede.isCentral ? 'Sede Principal · ' : ''}
              {sede.city}
            </p>
            <h4 className="font-display text-base font-bold text-[#1C130D] leading-snug mb-1.5">
              {sede.name}
            </h4>
            <p className="text-xs text-[#3F2E21] leading-snug mb-1">
              <strong>Lugar:</strong> {sede.address}
            </p>
            <p className="text-xs text-[#3F2E21] leading-snug mb-1">
              <strong>Horarios:</strong> {sede.shortSchedule}
            </p>
            <p className="text-xs text-[#5C4430] leading-snug mb-3">
              {sede.instructor}
            </p>

            <div className="flex flex-col gap-1.5">
              <a
                href={buildSedeWhatsapp(sede.name, sede.city)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[36px] px-3 py-2 bg-[#1C130D] text-[#F4EDE2] hover:bg-[#3A271A] text-xs font-display font-bold rounded flex items-center justify-center gap-1.5 transition-colors no-underline"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0 text-[#D4AA6A]" />
                <span>Reservar por WhatsApp</span>
              </a>
              <a
                href={sede.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[34px] px-3 py-1.5 border border-[#8B5A2B]/40 text-[#5A391B] hover:bg-[#F4EDE2] text-xs font-display font-semibold rounded flex items-center justify-center gap-1.5 transition-colors no-underline"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span>Cómo llegar en Google Maps</span>
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const SedesMap: React.FC<SedesMapProps> = ({
  sedes,
  activeZone,
  onZoneChange,
  selectedSedeId,
  onSelectSede,
  focusRequestTick,
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const ambaCount = sedes.filter((s) => s.zone === 'amba').length;
  const barilocheCount = sedes.filter((s) => s.zone === 'bariloche').length;

  const zoneOptions: { id: SedeMapFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Todas', count: sedes.length },
    { id: 'amba', label: 'AMBA y La Plata', count: ambaCount },
    { id: 'bariloche', label: 'Bariloche', count: barilocheCount },
  ];

  const handleZoneClick = (zone: SedeMapFilter) => {
    onSelectSede(null);
    onZoneChange(zone);
  };

  return (
    <section
      aria-label="Mapa interactivo de sedes"
      className="mb-12 md:mb-16 bg-card-depth border border-gold/25 rounded-md shadow-2xl overflow-hidden"
    >
      {/* Top Toolbar: Title + Region Quick Jump Controls */}
      <div className="p-4 sm:p-5 md:px-6 border-b border-gold/15 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gold/15 border border-gold/30 text-gold flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-display uppercase tracking-[0.16em] text-gold font-semibold">
              Ubicación en tiempo real
            </p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-stone-100 leading-tight">
              Mapa interactivo de sedes
            </h3>
          </div>
        </div>

        <div
          role="group"
          aria-label="Enfocar región en el mapa"
          className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2"
        >
          {zoneOptions.map((option) => {
            const isActive = activeZone === option.id && !selectedSedeId;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleZoneClick(option.id)}
                className={`min-h-[42px] px-3 sm:px-4 py-2 text-xs font-display font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${
                  isActive
                    ? 'bg-gold text-void border-gold shadow-md'
                    : 'bg-void/60 text-stone-200 border-gold/25 hover:border-gold/60 hover:text-gold'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`tabular-nums text-[11px] ${
                    isActive ? 'text-void/80' : 'text-gold/85'
                  }`}
                >
                  ({option.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Canvas */}
      {apiKey ? (
        <div className="relative w-full h-[400px] sm:h-[460px] lg:h-[500px] bg-void">
          <APIProvider
            apiKey={apiKey}
            language="es"
            region="AR"
            libraries={['marker']}
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              defaultCenter={DEFAULT_ARGENTINA_CENTER}
              defaultZoom={5}
              gestureHandling="cooperative"
              mapTypeControl={false}
              streetViewControl={false}
              fullscreenControl={true}
              className="w-full h-full"
              onClick={() => onSelectSede(null)}
            >
              <MapCameraController
                sedes={sedes}
                activeZone={activeZone}
                selectedSedeId={selectedSedeId}
                focusRequestTick={focusRequestTick}
              />

              {sedes.map((sede) => (
                <SedeMarkerItem
                  key={sede.id}
                  sede={sede}
                  isSelected={selectedSedeId === sede.id}
                  onSelect={(id) => onSelectSede(id)}
                  onClose={() => onSelectSede(null)}
                />
              ))}
            </GoogleMap>
          </APIProvider>
        </div>
      ) : (
        <div className="p-8 sm:p-10 text-center bg-void/70 border-t border-gold/10">
          <MapPin className="w-8 h-8 text-gold mx-auto mb-3 opacity-80" />
          <p className="font-display text-base font-bold text-stone-100 mb-1.5">
            Mapa interactivo no disponible temporalmente
          </p>
          <p className="font-sans text-sm text-stone-300 max-w-md mx-auto">
            Podés abrir la ubicación exacta de cada una de nuestras {sedes.length} sedes directamente en Google Maps desde las tarjetas de abajo.
          </p>
        </div>
      )}

      {/* Subtle Bottom Hint Bar */}
      <div className="px-4 sm:px-6 py-3 bg-void/50 border-t border-gold/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-stone-300 font-sans">
        <p>
          Tocá cualquier marcador dorado para ver dirección, horarios y reservar tu clase de prueba.
        </p>
        {selectedSedeId && (
          <button
            type="button"
            onClick={() => onSelectSede(null)}
            className="self-start sm:self-auto text-gold hover:text-stone-100 font-display font-semibold transition-colors cursor-pointer"
          >
            Ver panorama completo
          </button>
        )}
      </div>
    </section>
  );
};

export default SedesMap;
