import type { Locale } from '../i18n/config';
import { getMediaCopy } from '../i18n/media';
import { heroScreenFiles, type Screen } from './screenshot-assets';

export function getHeroScreens(locale: Locale = 'en'): Screen[] {
  const alts = getMediaCopy(locale).heroAlts;
  return heroScreenFiles.map((file) => {
    if (!alts[file].trim())
      throw new Error(
        `${locale}: missing hero screenshot alternative text for ${file}`,
      );
    return [file, alts[file]] as const;
  });
}
