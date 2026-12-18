import { useEffect, useState } from 'react';

/**
 * Control único del estado EN VIVO de Esgrima Criolla Stream.
 * - Automático: se enciende durante la franja [fechaIsoArgentina, +duracionMinutos].
 * - Manual: poné `enVivoManual: true` si arrancan antes o hacen una emisión sorpresa.
 */
export const STREAM_LIVE_CONTROL = {
  enVivoManual: false,
  fechaIsoArgentina: '2026-12-19T19:30:00-03:00',
  duracionMinutos: 120,
} as const;

export function isStreamCurrentlyLive(nowMs: number = Date.now()): boolean {
  if (STREAM_LIVE_CONTROL.enVivoManual) return true;
  if (!STREAM_LIVE_CONTROL.fechaIsoArgentina) return false;
  const startMs = Date.parse(STREAM_LIVE_CONTROL.fechaIsoArgentina);
  if (Number.isNaN(startMs)) return false;
  const endMs = startMs + STREAM_LIVE_CONTROL.duracionMinutos * 60_000;
  return nowMs >= startMs && nowMs <= endMs;
}

export function useIsStreamLive(): boolean {
  const [isLive, setIsLive] = useState<boolean>(() => isStreamCurrentlyLive());

  useEffect(() => {
    const check = () => setIsLive(isStreamCurrentlyLive());
    check();
    const timer = window.setInterval(check, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return isLive;
}
