import { z } from 'zod';

const sizeSchema = z.strictObject({
  width: z.number().min(16).max(320).optional(),
  height: z.number().min(16).max(160).optional(),
});

const sizeProfileSchema = sizeSchema.extend({
  compact: sizeSchema.optional(),
  regular: sizeSchema.optional(),
});

export const homeActionSizesSchema = z.strictObject({
  'home.reply.artwork': sizeProfileSchema.optional(),
  'home.bots.artwork': sizeProfileSchema.optional(),
  'home.bot-manage.artwork': sizeProfileSchema.optional(),
  'home.session-create.artwork': sizeProfileSchema.optional(),
});

export type HomeActionSizes = z.infer<typeof homeActionSizesSchema>;
export type HomeActionArtworkSlot = keyof HomeActionSizes;
export type HomeActionSize = { width: number; height: number };

/** Resolve image bounds in dp; the host retains its own accessible touch target. */
export function resolveHomeActionSize(
  sizes: HomeActionSizes | undefined,
  slot: HomeActionArtworkSlot,
  device: 'compact' | 'regular',
  engineSize: HomeActionSize,
  availableWidth: number = Number.POSITIVE_INFINITY
): HomeActionSize {
  const own = sizes?.[slot];
  const profile = own ?? (slot === 'home.bot-manage.artwork' ? sizes?.['home.bots.artwork'] : undefined);
  const width = profile?.[device]?.width ?? profile?.width ?? engineSize.width;
  const height = profile?.[device]?.height ?? profile?.height ?? engineSize.height;
  const scale = Math.min(1, Math.max(0, availableWidth) / width);
  return { width: width * scale, height: height * scale };
}
