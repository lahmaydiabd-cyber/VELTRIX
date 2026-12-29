import type { Locale } from '../../config/site';
import type { GuideArticleContent, GuideId } from './types';

type GuideModuleLoader = () => Promise<{ article: GuideArticleContent }>;

/**
 * Explicit dynamic import map so Vite splits every article into its own async chunk.
 * Main application bundle never includes long-form guide bodies.
 */
const GUIDE_LOADERS: Partial<Record<Locale, Partial<Record<GuideId, GuideModuleLoader>>>> = {
  en: {
    'fire-tv-stick-setup': () => import('./en/fire-tv-stick-setup'),
    'samsung-smart-tv-setup': () => import('./en/samsung-smart-tv-setup'),
    'lg-smart-tv-setup': () => import('./en/lg-smart-tv-setup'),
    'compatible-devices-guide': () => import('./en/compatible-devices-guide'),
  },
};

export async function loadGuideContent(
  locale: Locale,
  guideId: GuideId
): Promise<GuideArticleContent | null> {
  const loader = GUIDE_LOADERS[locale]?.[guideId];
  if (!loader) {
    return null;
  }
  const mod = await loader();
  return mod.article ?? null;
}
