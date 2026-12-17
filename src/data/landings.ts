import { BYEMOLD_LANDING } from './byemold';
import type { ProductLandingConfig } from './landingTypes';

export const LANDINGS_BY_SLUG: Record<string, ProductLandingConfig> = {
  byemold: BYEMOLD_LANDING,
};

export const LANDING_ITEMS: ProductLandingConfig[] = Object.values(LANDINGS_BY_SLUG);

export function getLandingBySlug(slug: string): ProductLandingConfig | undefined {
  return LANDINGS_BY_SLUG[slug];
}
