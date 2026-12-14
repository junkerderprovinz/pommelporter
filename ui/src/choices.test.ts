import { describe, expect, it } from 'vitest';
import { choiceFailed, choiceHint, choiceLabel } from './pages/Options';

describe('an app choice', () => {
  const choice = { id: 'folders', label: { de: 'Als Standard-Dateimanager festlegen', en: 'Make it the default file manager' } };

  it('reads in the language of the window', () => {
    expect(choiceLabel(choice, 'de')).toBe('Als Standard-Dateimanager festlegen');
  });

  it('falls back to English, then to its id', () => {
    expect(choiceLabel(choice, 'fi')).toBe('Make it the default file manager');
    expect(choiceLabel({ id: 'folders', label: {} }, 'fi')).toBe('folders');
  });

  describe('with a hint', () => {
    const driver = { id: 'driver', label: { en: 'Install as administrator (important)' }, hint: { de: 'Ein Treiber.', en: 'A driver.' } };

    it('gives it in the language of the window, else in English', () => {
      expect(choiceHint(driver, 'de')).toBe('Ein Treiber.');
      expect(choiceHint(driver, 'fi')).toBe('A driver.');
    });

    it('has none when the app gives none', () => {
      expect(choiceHint({ ...driver, hint: undefined }, 'de')).toBeUndefined();
    });
  });

  describe('that failed', () => {
    const driver = { id: 'driver', label: { en: 'Install the driver' }, failed: { de: 'Kein Treiber.', en: 'No driver.' } };

    it('says so in the app\'s own words, else in English', () => {
      expect(choiceFailed(driver, 'de')).toBe('Kein Treiber.');
      expect(choiceFailed(driver, 'fi')).toBe('No driver.');
    });

    it('names the choice when the app has no words for it', () => {
      expect(choiceFailed({ ...driver, failed: undefined }, 'en')).toBe('This did not work: Install the driver');
    });
  });
});
