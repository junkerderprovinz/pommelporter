import { describe, expect, it } from 'vitest';
import { en, type Dict } from './locales/en';
import { pickLanguage } from './i18n';
import { refusalText } from './pages/Options';
import { underRoot } from './components/FolderChooser';

const modules = import.meta.glob<Record<string, Dict>>('./locales/*.ts', { eager: true });
const dictionaries = Object.entries(modules).map(([path, module]) => {
  const code = path.slice('./locales/'.length, -'.ts'.length);
  return [code, module[code]!] as const;
});

const placeholders = (s: string) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();

describe('the dictionaries', () => {
  it('cover all 42 languages', () => {
    expect(dictionaries.map(([code]) => code).sort()).toEqual(
      'ar bg ca cs da de el en es et eu fa fi fr gl he hi hr hu id is it ja ko lt lv ms nl no pl pt ro ru sk sl sr sv th tr uk vi zh'.split(' '),
    );
  });

  it.each(dictionaries)('%s has every key and keeps every placeholder', (_code, dict) => {
    expect(Object.keys(dict).sort()).toEqual(Object.keys(en).sort());
    for (const [key, text] of Object.entries(en)) {
      expect(placeholders(dict[key as keyof Dict]), key).toEqual(placeholders(text));
    }
  });

  it.each(dictionaries)('%s has no empty strings and no dashes used as punctuation', (_code, dict) => {
    for (const text of Object.values(dict)) {
      expect(text.trim()).not.toBe('');
      expect(text).not.toMatch(/[\u2013\u2014]/);
    }
  });
});

// The words that betray the other form of address. French, Indonesian, Malay,
// Hindi, Russian and Ukrainian speak to the reader politely, the rest as a
// friend would.
const otherForm: Record<string, string> = {
  bg: 'вас ви ваш вашите изберете въведете създайте',
  ca: 'vostè vostra vostres trieu escriviu creeu',
  cs: 'vás vám vaše vyberte zadejte vytvořte nainstalujete',
  el: 'σας εσάς επιλέξτε πληκτρολογήστε δημιουργήστε',
  es: 'usted elija escriba cree',
  et: 'teie teile valige sisestage looge',
  fa: 'شما کنید بسازید',
  fi: 'teille valitkaa kirjoittakaa luokaa',
  fr: 'tu ton tes toi choisis',
  gl: 'vostede escolla escriba cree',
  he: 'לכם שלכם בחרו הזינו',
  hi: 'तुम तुम्हारी तुम्हारे चुनो',
  hr: 'vas vam vaše odaberite unesite stvorite instalirate',
  hu: 'önnek adjon válasszon válassza hozzon beállításai adatai',
  id: 'kamu',
  it: 'vostre scelga inserisca',
  lt: 'jums jūsų pasirinkite įveskite sukurkite',
  lv: 'jums jūsu izvēlieties ievadiet izveidojiet',
  ms: 'kamu',
  nl: 'uw',
  pl: 'państwa wybierzcie wpiszcie',
  pt: 'suas escreva escolha crie',
  ro: 'dumneavoastră alegeți introduceți creați',
  ru: 'тебя тебе тобой твои выбери введи создай',
  sk: 'vás vám vaše vyberte zadajte vytvorte nainštalujete',
  sl: 'vas vam vaše izberite vnesite ustvarite namestite',
  sr: 'вас вам ваша изаберите унесите направите инсталирате',
  tr: 'sizin ayarlarınız verileriniz seçin girin oluşturun',
  uk: 'тебе тобі тобою твої вибери введи створи',
};

describe('the form of address', () => {
  it.each(Object.entries(otherForm))('%s keeps to one', (code, words) => {
    const inWord = '[\\p{L}\\p{M}\\u200c]';
    const other = new RegExp(`(?<!${inWord})(?:${words.replaceAll(' ', '|')})(?!${inWord})`, 'giu');
    const dict = dictionaries.find(([c]) => c === code)![1];
    expect(Object.entries(dict).filter(([, text]) => text.match(other))).toEqual([]);
  });
});

describe('the language pick', () => {
  it('takes the base of a regional tag', () => {
    expect(pickLanguage('de-AT')).toBe('de');
    expect(pickLanguage('pt-BR')).toBe('pt');
  });

  it('knows the other codes for Norwegian and Hebrew', () => {
    expect(pickLanguage('nb-NO')).toBe('no');
    expect(pickLanguage('iw')).toBe('he');
  });

  it('falls back to English', () => {
    expect(pickLanguage('sw-KE')).toBe('en');
  });
});

describe('a refused folder', () => {
  it('is explained by its code', () => {
    expect(refusalText({ ok: false, code: 'notEmpty', detail: 'x' }, 'PommelExample')).toBe(en['refusal.notEmpty']);
    expect(refusalText({ ok: false, code: 'fixed' }, 'PommelExample')).toContain('PommelExample');
  });

  it('falls back to the platform sentence for a code the window does not know', () => {
    expect(refusalText({ ok: false, code: 'brandNew', detail: 'cannot use it' }, 'PommelExample')).toBe('cannot use it');
  });
});

describe('a drive root', () => {
  it('holds the paths below it', () => {
    expect(underRoot('C:\\', 'C:\\Program Files')).toBe(true);
    expect(underRoot('D:\\', 'd:\\apps')).toBe(true);
  });

  it('does not hold a sibling that shares its prefix', () => {
    expect(underRoot('/mnt/a', '/mnt/archive')).toBe(false);
  });
});
