import type { GameMode, GameType, Question, RoundKind } from './types';

export const GAME_TYPES: GameType[] = [
  'feud',
  'closest',
  'list3',
  'knowme',
  'association',
  'truefalse',
  'quiz',
  'order',
  'oddone',
  'describe',
  'higherlower',
  'category',
  'year',
  'risk',
  'price',
  'picture',
  'versus',
];

export interface RoundInfo {
  name: string;
  short: string;
  /** Pravila prikazana prije početka runde. */
  rules: string[];
}

export const ROUND_INFO: Record<RoundKind, RoundInfo> = {
  feud: {
    name: 'Što kaže narod?',
    short: 'Pogodite najpopularnije odgovore s ploče.',
    rules: [
      'Igrač na potezu izgovara odgovore jedan po jedan i upisuje ih (dovoljno je nekoliko slova).',
      'Svaki pogođeni odgovor dodaje svoje bodove u banku.',
      'Nakon tri pogreške protivnik ima jedan pokušaj krađe – ako pogodi, uzima cijelu banku.',
      'Igrači se izmjenjuju na potezu od ploče do ploče.',
    ],
  },
  closest: {
    name: 'Najbliži pobjeđuje',
    short: 'Tajna brojčana procjena – bliži odgovor nosi bodove.',
    rules: [
      'Oba igrača tajno upisuju procjenu; odgovori se otkrivaju tek kad oboje odgovore.',
      'Bliži odgovor: 20 bodova. Pogodak u broj: dodatnih 10.',
      'Jednako udaljeni odgovori: oba igrača dobivaju 10.',
    ],
  },
  list3: {
    name: 'Nabroji tri',
    short: 'Upiši tri odgovora prije isteka vremena.',
    rules: [
      'Igrač na potezu upisuje tri odgovora (svaki u svoje polje).',
      'Odgovori s popisa poznatih odmah se označe kao točni; ostale potvrđuje protivnik.',
      'Svaki valjan odgovor: 10 bodova.',
    ],
  },
  knowme: {
    name: 'Koliko me poznaješ?',
    short: 'Pogodi što bi odgovorio tvoj partner.',
    rules: [
      'Jedan igrač tajno upisuje svoj odgovor, a drugi ga pokušava pogoditi naglas.',
      'Nakon otkrivanja zajedno procijenite pogodak.',
      'Točno: 20 bodova, djelomično: 10, netočno: 0 – bodove dobiva onaj koji pogađa.',
    ],
  },
  association: {
    name: 'Asocijacije',
    short: 'Tragovi se otkrivaju jedan po jedan – pronađi zajednički pojam.',
    rules: [
      'Igrač na potezu pogađa nakon svakog novog traga.',
      'Što ranije pogodiš, više bodova: 10 bodova za svaki neotkriveni trag + 10.',
      'Pogrešan odgovor otvara sljedeći trag. Ako ne pogodi ni nakon svih tragova, protivnik krade za 10 bodova.',
    ],
  },
  truefalse: {
    name: 'Istina ili laž',
    short: 'Je li tvrdnja istinita? Oba igrača odgovaraju tajno.',
    rules: ['Oba igrača tajno odgovaraju Istina ili Laž.', 'Točan odgovor: 10 bodova.', 'Nakon otkrivanja slijedi objašnjenje.'],
  },
  quiz: {
    name: 'Klasični kviz',
    short: 'Četiri ponuđena odgovora, jedan točan.',
    rules: [
      'Igrači se izmjenjuju na pitanjima.',
      'Točan odgovor: 20 bodova.',
      'Ako igrač pogriješi, protivnik može ukrasti pitanje za 10 bodova.',
    ],
  },
  order: {
    name: 'Poredaj po redu',
    short: 'Poredaj pojmove pravilnim redoslijedom.',
    rules: [
      'Igrač na potezu slaže pojmove strelicama ili povlačenjem.',
      'Sve točno: 30 bodova. Inače 5 bodova za svaki pojam na točnom mjestu.',
    ],
  },
  oddone: {
    name: 'Izbaci uljeza',
    short: 'Jedan pojam ne pripada skupini.',
    rules: ['Igrač na potezu bira uljeza.', 'Točno: 20 bodova.', 'Ako pogriješi, protivnik može ukrasti za 10 bodova.'],
  },
  describe: {
    name: 'Pogodi po opisu',
    short: 'Tragovi o osobi, filmu, životinji ili predmetu.',
    rules: [
      'Tragovi se otkrivaju od težih prema lakšima.',
      'Manje tragova znači više bodova: 10 bodova za svaki neotkriveni trag + 10.',
      'Pogrešan odgovor otvara sljedeći trag. Na kraju protivnik može ukrasti za 10 bodova.',
    ],
  },
  higherlower: {
    name: 'Veće ili manje',
    short: 'Usporedi dvije vrijednosti.',
    rules: ['Oba igrača tajno biraju odgovor.', 'Točan odgovor: 10 bodova.'],
  },
  category: {
    name: 'Kategorijski dvoboj',
    short: 'Naizmjence upisujte po jedan pojam iz kategorije.',
    rules: [
      'Igrači se izmjenjuju: svatko na svom potezu upiše JEDAN pojam iz zadane kategorije.',
      'Ponovljeni pojam se ne prihvaća – upiši drugi. Nepoznati pojam protivnik može odbiti.',
      'Gubi tko ne upiše valjan pojam prije isteka vremena ili odustane. Pobjednik: 20 bodova.',
    ],
  },
  year: {
    name: 'Pogodi godinu',
    short: 'Tajno pogađanje godine – važna je preciznost.',
    rules: [
      'Oba igrača tajno upisuju godinu.',
      'Točno: 30 bodova · ±1: 25 · ±3: 20 · ±5: 15 · ±10: 10 · ±20: 5.',
    ],
  },
  risk: {
    name: 'Riskiraj bodove',
    short: 'Uloži bodove prije nego što vidiš pitanje.',
    rules: [
      'Prije pitanja svaki igrač tajno ulaže dio svojih bodova (najmanje 0, najviše sve – a ako ih ima manje od 10, može uložiti do 10).',
      'Zatim oba igrača tajno odgovaraju.',
      'Točan odgovor donosi uloženo, netočan ga oduzima.',
    ],
  },
  price: {
    name: 'Pogodi cijenu',
    short: 'Koliko košta? Tajno procijenite cijenu u eurima.',
    rules: [
      'Oba igrača tajno upisuju procjenu cijene u eurima.',
      'Bliža procjena: 20 bodova. Jednako udaljene procjene: 10 bodova svakome.',
      'Tko pogodi unutar ±10 % stvarne cijene, dobiva još +10 – bonus mogu dobiti oboje.',
      'Cijene su okvirne (Hrvatska, 2026.), osim ako nije drukčije navedeno.',
    ],
  },
  picture: {
    name: 'Pogodi po slici',
    short: 'Zastave i obrisi država – što je na slici?',
    rules: [
      'Igrač na potezu bira jedan od četiri ponuđena odgovora.',
      'Točan odgovor: 10 bodova. Ako pogriješi, drugi igrač može ukrasti.',
    ],
  },
  versus: {
    name: 'Tko je stariji?',
    short: 'Brza serija od 5 usporedbi – tko je stariji, što je bilo prije?',
    rules: [
      'Oba igrača istodobno biraju jedan od dva odgovora, pet puta zaredom.',
      'Svaki točan odgovor: 4 boda. Svih pet točno: +5 bonusa.',
      'Na svaku usporedbu je kratko vrijeme – ne razmišljaj predugo!',
    ],
  },
  mix: {
    name: 'Miješana runda',
    short: 'Svako pitanje je druga vrsta igre.',
    rules: [
      'Vrsta igre mijenja se od pitanja do pitanja.',
      'Kratko pravilo prikazuje se iznad svakog pitanja.',
      'Bodovanje je kao u pojedinoj igri.',
    ],
  },
  finale: {
    name: 'Veliko finale',
    short: 'Mješavina igara uz dvostruke bodove.',
    rules: [
      'Svako pitanje je iz druge vrste igre – sve vrijedi dvostruko.',
      'Igrač koji zaostaje uvijek je prvi na potezu.',
      'Zadnje pitanje finala vrijedi trostruko – preokret je moguć do samog kraja!',
    ],
  },
};

/** Vrste koje se igraju tajnim odgovorima oba igrača (nema "igrača na potezu"). */
export const SIMULTANEOUS: GameType[] = ['closest', 'truefalse', 'higherlower', 'year', 'risk', 'versus'];

/** Vrste koje nemaju smisla protiv računala (ono ne zna tvoje odgovore niti čuje izgovoreno). */
export const BOT_EXCLUDED: GameType[] = ['knowme'];

/** Vrste koje se mogu pojaviti u finalu. */
export const FINALE_POOL: GameType[] = GAME_TYPES.filter((t) => t !== 'risk');

export interface ModeInfo {
  name: string;
  duration: string;
  rounds: number;
  questionsPerRound: number;
  finale: boolean;
}

export const MODES: Record<Exclude<GameMode, 'prilagodjeni'>, ModeInfo> = {
  brzi: { name: 'Brzi dvoboj', duration: '15–20 min', rounds: 5, questionsPerRound: 3, finale: false },
  standardni: { name: 'Standardni dvoboj', duration: '45–60 min', rounds: 9, questionsPerRound: 4, finale: true },
  veliki: { name: 'Veliki dvoboj', duration: '90–120 min', rounds: 15, questionsPerRound: 5, finale: true },
};

export const MODE_NAMES: Record<GameMode, string> = {
  brzi: 'Brzi dvoboj',
  standardni: 'Standardni dvoboj',
  veliki: 'Veliki dvoboj',
  prilagodjeni: 'Prilagođena igra',
};

export const DIFFICULTY_NAMES = { 1: 'Lako', 2: 'Srednje', 3: 'Teško' } as const;

/** Prijedlozi uloga za dvoboj. */
export const STAKE_IDEAS = [
  'Gubitnik kuha večeru',
  'Gubitnik pere suđe cijeli tjedan',
  'Gubitnik plaća sljedeći izlazak',
  'Gubitnik donosi doručak u krevet',
  'Gubitnik masira pobjednika 15 minuta',
  'Pobjednik bira film za večeras',
  'Gubitnik iznosi smeće tjedan dana',
  'Gubitnik peče kolač',
  'Gubitnik usisava cijeli stan',
  'Gubitnik vozi idući put',
  'Gubitnik kupuje sladoled',
  'Pobjednik bira večeru za vikend',
];

/** Kategorija za statistiku. */
export function categoryOf(q: Question): string {
  return q.category || ROUND_INFO[q.type].name;
}

/** Tekst pitanja za prikaz u popisima i za glasovno čitanje. */
export function questionText(q: Question): string {
  switch (q.type) {
    case 'feud':
    case 'closest':
    case 'knowme':
    case 'quiz':
    case 'higherlower':
    case 'year':
    case 'risk':
      return q.question;
    case 'list3':
    case 'order':
      return q.prompt;
    case 'truefalse':
      return q.statement;
    case 'oddone':
      return q.prompt || 'Koji pojam ne pripada skupini?';
    case 'association':
      return `Asocijacija: ${q.clues[0]}…`;
    case 'describe':
      return `Pogodi: ${q.subject}`;
    case 'category':
      return q.topic;
    case 'price':
      return `Koliko košta: ${q.item}?`;
    case 'picture':
      return q.question;
    case 'versus':
      return `${q.prompt} ${q.pairs[0].a} ili ${q.pairs[0].b}…`;
  }
}

/** Teme pitanja: skupine kategorija. Vrste igara bez kategorije (npr. obiteljski kviz) igraju se i dalje. */
export const THEMES: { id: string; name: string; emoji: string; cats: string[] }[] = [
  { id: 'geo', name: 'Geografija i svijet', emoji: '🌍', cats: ['Geografija', 'Zastave', 'Obrisi država'] },
  { id: 'film', name: 'Film, TV i glazba', emoji: '🎬', cats: ['Filmovi i serije', 'Film i TV', 'Glazba'] },
  { id: 'sport', name: 'Sport', emoji: '⚽', cats: ['Sport'] },
  { id: 'povijest', name: 'Povijest', emoji: '🏛️', cats: ['Povijest', 'Povijest i znanost'] },
  { id: 'znanost', name: 'Znanost i tehnologija', emoji: '🔬', cats: ['Znanost', 'Tehnologija', 'Tehnologija i internet', 'Povijest i znanost'] },
  { id: 'hr', name: 'Hrvatska', emoji: '🇭🇷', cats: ['Hrvatska'] },
  { id: 'priroda', name: 'Priroda i životinje', emoji: '🐾', cats: ['Životinje', 'Priroda'] },
  { id: 'svakodnevica', name: 'Hrana i svakodnevica', emoji: '🍕', cats: ['Hrana i piće', 'Hrana i igre', 'Cijene', 'Igre i igračke', 'Zanimljivosti'] },
];

/** Kategorije obuhvaćene odabranim temama (prazno = bez ograničenja). */
export function themeCats(themes: string[] | undefined): string[] {
  if (!themes?.length) return [];
  return THEMES.filter((t) => themes.includes(t.id)).flatMap((t) => t.cats);
}

/** Kratki opis odabranih tema. */
export function themesLabel(themes: string[] | undefined): string {
  const list = THEMES.filter((t) => themes?.includes(t.id));
  return list.length ? list.map((t) => `${t.emoji} ${t.name}`).join(', ') : 'Sve teme';
}
