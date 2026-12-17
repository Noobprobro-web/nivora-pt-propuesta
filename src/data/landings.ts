import { BYEMOLD_LANDING } from './byemold';
import { CATALOG_LANDINGS } from './catalogLandings';
import type { ProductLandingConfig } from './landingTypes';

export const PRODUCT_LANDINGS_MAP: Record<string, ProductLandingConfig> = {
  byemold: BYEMOLD_LANDING,
  ...CATALOG_LANDINGS,
};

export const LANDINGS_BY_SLUG: Record<string, ProductLandingConfig> = PRODUCT_LANDINGS_MAP;

export const LANDING_ITEMS: ProductLandingConfig[] = Object.values(PRODUCT_LANDINGS_MAP);

export function getLandingBySlug(slug: string): ProductLandingConfig | undefined {
  return PRODUCT_LANDINGS_MAP[slug];
}
