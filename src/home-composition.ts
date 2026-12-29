import { z } from 'zod';

/** A fixed, noninteractive image box relative to the Home content viewport. */
const placementSchema = z.strictObject({
  anchor: z.enum(['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom', 'bottom-right']).optional(),
  width: z.number().min(0.2).max(1.5).optional(),
  height: z.number().min(0.2).max(1.5).optional(),
  offsetX: z.number().min(-0.5).max(0.5).optional(),
  offsetY: z.number().min(-0.5).max(0.5).optional(),
  fade: z.enum(['auto', 'left', 'right', 'top', 'bottom', 'none']).optional(),
  fadeStrength: z.number().min(0).max(1).optional(),
});

const profileSchema = placementSchema.extend({
  compact: placementSchema.optional(),
  regular: placementSchema.optional(),
});

/** Optional top-level capability: older readers discard it and retain their layout. */
export const homeCompositionSchema = z.strictObject({
  default: profileSchema.optional(),
  classic: profileSchema.optional(),
  editorial: profileSchema.optional(),
  desktop: profileSchema.optional(),
});

export type HomeComposition = z.infer<typeof homeCompositionSchema>;
export type HomeCompositionLayout = 'classic' | 'editorial' | 'desktop';
export type HomeCompositionPlacement = Required<z.infer<typeof placementSchema>>;

/** Device specificity applies within each profile; the chosen layout wins last. */
export function resolveHomeComposition(
  composition: HomeComposition | undefined,
  layout: HomeCompositionLayout,
  device: 'compact' | 'regular'
): HomeCompositionPlacement | null {
  const shared = composition?.default;
  const chosen = composition?.[layout];
  if (!shared && !chosen) return null;
  const base = (profile: z.infer<typeof profileSchema> | undefined) => {
    if (!profile) return {};
    const { compact: _compact, regular: _regular, ...placement } = profile;
    return placement;
  };
  return {
    anchor: 'bottom-right',
    width: 1,
    height: 0.72,
    offsetX: 0,
    offsetY: 0,
    fade: 'auto',
    fadeStrength: 0.8,
    ...base(shared),
    ...shared?.[device],
    ...base(chosen),
    ...chosen?.[device],
  };
}

export function homeCompositionFrame(
  placement: HomeCompositionPlacement,
  viewport: { width: number; height: number }
): { left: number; top: number; width: number; height: number } {
  const { anchor } = placement;
  const x = anchor.includes('left') ? 0 : anchor.includes('right') ? 1 : 0.5;
  const y = anchor.startsWith('top') ? 0 : anchor.startsWith('bottom') ? 1 : 0.5;
  const width = viewport.width * placement.width;
  const height = viewport.height * placement.height;
  return {
    width,
    height,
    left: (viewport.width - width) * x + viewport.width * placement.offsetX,
    top: (viewport.height - height) * y + viewport.height * placement.offsetY,
  };
}
