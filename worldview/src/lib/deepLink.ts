import type { ShaderMode } from '../shaders/postprocess';

/**
 * Opens the app in a chosen state from the URL, e.g.
 *   ?layers=flights,ships&shader=flir&lat=51.5&lon=-0.12&alt=60000&boot=0
 * Every parameter is optional; anything missing or invalid keeps the default.
 */
const LAYER_IDS = ['flights', 'satellites', 'earthquakes', 'traffic', 'cctv', 'ships'] as const;
const SHADERS: readonly ShaderMode[] = ['none', 'crt', 'nvg', 'flir'];

export type LayerId = (typeof LAYER_IDS)[number];

const params = new URLSearchParams(window.location.search);

function numberParam(name: string, min: number, max: number): number | null {
  const raw = params.get(name);
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) && value >= min && value <= max ? value : null;
}

/** Layer visibility from `layers=a,b`, or the given defaults when absent. */
export function initialLayers(defaults: Record<LayerId, boolean>): Record<LayerId, boolean> {
  const raw = params.get('layers');
  if (raw === null) return defaults;
  const wanted = new Set(raw.split(','));
  return Object.fromEntries(LAYER_IDS.map((id) => [id, wanted.has(id)])) as Record<LayerId, boolean>;
}

export function initialShader(fallback: ShaderMode): ShaderMode {
  return SHADERS.find((mode) => mode === params.get('shader')) ?? fallback;
}

/** `paths=1` draws flight routes and satellite orbits from the start. */
export const initialPaths = params.get('paths') === '1';

/** `boot=0` skips the splash screen. */
export const skipBoot = params.get('boot') === '0';

const lat = numberParam('lat', -90, 90);
const lon = numberParam('lon', -180, 180);

/** Starting camera (straight down), or null for the app's own default. */
export const initialView =
  lat === null || lon === null
    ? null
    : { lat, lon, alt: numberParam('alt', 100, 50_000_000) ?? 200_000 };
