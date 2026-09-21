export type SightWord = { ar: string; fr: string; tip: string };

export type PhraseChunk = { ar: string; hint: string };

export type FluencyKind = "technique" | "sight" | "chunks" | "pace" | "shadow" | "waqf";

export type FluencyLane = "ease" | "speed";

export type WaqfPass = {
  surahId: string;
  ayah: number;
  tokens: string[];
  /** Index of a token after which a breath is good. Last token is always an end — omit it. */
  good: number[];
  note: string;
};

export type FluencyDrill = {
  id: string;
  day: number;
  durationMin: number;
  title: string;
  subtitle: string;
  kind: FluencyKind;
  lane: FluencyLane;
  body: string;
  bullets: string[];
  surahId?: string;
  targetSec?: number;
  speed?: 1 | 1.15 | 1.25;
  words?: SightWord[];
  chunks?: PhraseChunk[][];
  waqf?: WaqfPass[];
};

export const SIGHT_WORDS: SightWord[] = [
  { ar: "اللَّه", fr: "Allah", tip: "Le lām s’alourdit, sauf après un kasra." },
  { ar: "الَّذِي", fr: "celui qui", tip: "Lām solaire + dhāl. Un bloc, pas trois lettres." },
  { ar: "الَّذِينَ", fr: "ceux qui", tip: "Même bloc, avec nūn. Reconnais-le d’un coup." },
  { ar: "إِنَّ", fr: "certes", tip: "Nūn mushaddad : deux temps de ghunna, puis tu enchaînes." },
  { ar: "أَنَّ", fr: "que", tip: "Même forme que innā, fatha initial." },
  { ar: "عَلَى", fr: "sur", tip: "ʿAyn + lām + alif maqṣūra. Mot-outil partout." },
  { ar: "فِي", fr: "dans", tip: "Deux lettres. Ne t’arrête pas dessus." },
  { ar: "مِنْ", fr: "de", tip: "Nūn sākin : la règle dépend de la lettre suivante." },
  { ar: "إِلَى", fr: "vers", tip: "Comme ʿalā, plus léger." },
  { ar: "لَا", fr: "non / ne… pas", tip: "Lām + alif. Un battement, pas deux." },
  { ar: "مَا", fr: "ce que / ne… pas", tip: "Mīm + alif. Identique visuellement à lā, mīm au lieu de lām." },
  { ar: "هُوَ", fr: "il", tip: "Hu-wa. Ne le décompose plus." },
  { ar: "رَبِّ", fr: "Seigneur", tip: "Rāʾ lourd + bāʾ shadda." },
  { ar: "قُلْ", fr: "dis", tip: "Qāf profond. Si tu lis « kul », tu perds une seconde à chaque verset." },
  { ar: "كَانَ", fr: "il était", tip: "Kāf, pas qāf. Mot très fréquent." },
  { ar: "يَوْمِ", fr: "jour (de)", tip: "Wāw sākin, pas un madd." },
];

export const EASE_WORDS: SightWord[] = [
  { ar: "بِسْمِ", fr: "au nom", tip: "Toujours collé à Allah. Un seul geste, jamais deux." },
  { ar: "الْعَالَمِينَ", fr: "des mondes", tip: "Forme longue, un mot. Ne le découpe pas en ʿā-la-mīn." },
  { ar: "نَعْبُدُ", fr: "nous adorons", tip: "ʿAyn profond dès la première frappe." },
  { ar: "نَسْتَعِينُ", fr: "nous implorons le secours", tip: "Cinq syllabes, une forme. Anticipe le ʿayn." },
  { ar: "اهْدِنَا", fr: "guide-nous", tip: "Hāʾ sākin, pas un madd. Puis ṣirāt, déjà vu." },
  { ar: "الصِّرَاطَ", fr: "le chemin", tip: "Lām solaire : tu ne dis pas le lām. Ṣād emphatique." },
  { ar: "أَعُوذُ", fr: "je me réfugie", tip: "ʿAyn serré tout de suite, pas après réflexion." },
  { ar: "بِرَبِّ", fr: "par le Seigneur", tip: "Rāʾ lourd + bāʾ shadda. Partout dans les protectrices." },
  { ar: "النَّاسِ", fr: "les hommes", tip: "Lām solaire + nūn shadda. Un bloc, répété exprès." },
  { ar: "الْفَلَقِ", fr: "l’aube naissante", tip: "Lām lunaire : tu le dis. Qāf profond." },
  { ar: "إِنَّا", fr: "nous certes", tip: "Plus long que innā. Nūn mushaddad, puis nā." },
  { ar: "إِذَا", fr: "lorsque", tip: "Deux syllabes. Ouvre An-Naṣr, Az-Zalzala, Ash-Shams." },
  { ar: "جَاءَ", fr: "est venu", tip: "Madd sur le hamza. Ne le coupe pas." },
  { ar: "أَلَمْ", fr: "n’as-tu pas", tip: "Alif, lām, mīm. Début d’Al-Fīl, Ad-Duḥā, Ash-Sharḥ." },
  { ar: "كَيْفَ", fr: "comment", tip: "Yāʾ sākin, pas un madd. Collé à alam tara." },
  { ar: "الْكَوْثَرَ", fr: "l’Abondance", tip: "Thāʾ, pas sīn. Un mot que tu connais : vois-le entier." },
];

export const EASE_TIPS = [
  {
    t: "Vois le mot entier",
    d: "Comme « et » ou « dans » en français. Dès que tu épelles, tu redeviens lent.",
  },
  {
    t: "Coupe au sens",
    d: "Le souffle se pose où l’idée se pose, jamais au milieu d’un mot ou d’un idghām.",
  },
  {
    t: "L’œil précède la bouche",
    d: "Tu dis ce que tu as déjà vu. Si tu cherches la lettre, tu déchiffres encore.",
  },
  {
    t: "Relie, ne redémarre pas",
    d: "Le verset suivant n’est pas une nouvelle leçon. Garde le même souffle d’ensemble.",
  },
];

export const DRILLS: FluencyDrill[] = [
  {
    id: "f01",
    day: 1,
    durationMin: 10,
    title: "Les trois vitesses",
    subtitle: "Tartīl, tadwīr, ḥadr",
    kind: "technique",
    lane: "speed",
    body: "Tu sais déjà décoder. Ce qui te ralentit, ce n’est pas la lettre : c’est l’hésitation entre les mots. Les qurrāʾ nomment trois allures. Aucune n’est « bâclée » — le tajwīd reste. Seule la densité du souffle change.",
    bullets: [
      "Tartīl : posé, pour apprendre et prier. Chaque madd à sa mesure.",
      "Tadwīr : allure moyenne, celle de la lecture quotidienne.",
      "Ḥadr : fluide, sans micro-pause. Les règles tiennent, l’œil précède la bouche.",
      "La lenteur amateur, elle, n’est aucune des trois : c’est du déchiffrage.",
    ],
    surahId: "ikhlas",
  },
  {
    id: "f02",
    day: 2,
    durationMin: 10,
    title: "Lire par groupes",
    subtitle: "Un souffle, une unité de sens",
    kind: "chunks",
    lane: "ease",
    body: "Le débutant épelle. Le lecteur fluide avale un groupe. Découpe le verset comme tu le dirais à voix haute, pas lettre après lettre.",
    bullets: [
      "Un groupe = ce que tu tiens en un souffle court.",
      "L’œil saute au groupe suivant pendant que la bouche finit le premier.",
      "Ne repars jamais du début du mot si tu as trébuché au milieu : reprends le groupe.",
    ],
    surahId: "ikhlas",
    chunks: [
      [
        { ar: "قُلْ هُوَ اللَّهُ", hint: "Dis : Il est Allah" },
        { ar: "أَحَدٌ", hint: "Unique" },
      ],
      [{ ar: "اللَّهُ الصَّمَدُ", hint: "Allah, le Seul imploré" }],
      [
        { ar: "لَمْ يَلِدْ", hint: "Il n’a pas engendré" },
        { ar: "وَلَمْ يُولَدْ", hint: "et n’a pas été engendré" },
      ],
      [{ ar: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", hint: "et nul n’est égal à Lui" }],
    ],
  },
  {
    id: "f03",
    day: 3,
    durationMin: 8,
    title: "Les mots-outils",
    subtitle: "Les reconnaître sans les déchiffrer",
    kind: "sight",
    lane: "ease",
    body: "Une vingtaine de mots font la moitié du Coran. Si tu les décodes encore, tu seras toujours lent. Ils doivent devenir des formes, comme « et » ou « dans » en français.",
    bullets: [
      "Vois le mot entier, pas ses lettres.",
      "Dès que tu hésites, dis-le, puis reviens-y plus tard.",
      "قُلْ n’est pas « kul ». Le qāf se lit d’un coup.",
    ],
    words: SIGHT_WORDS,
  },
  {
    id: "f04",
    day: 4,
    durationMin: 10,
    title: "L’œil en avance",
    subtitle: "La bouche ici, le regard plus loin",
    kind: "technique",
    lane: "ease",
    body: "Les lecteurs lents regardent la lettre qu’ils sont en train de dire. Les lecteurs rapides regardent un ou deux mots plus loin. La bouche suit un chemin déjà vu.",
    bullets: [
      "Lis un groupe à voix haute, pendant que l’œil charge le suivant.",
      "Si tu t’arrêtes pour « chercher » la lettre, tu es encore en déchiffrage.",
      "Entraîne-toi sur Al-Fātiḥa, que tu connais : force l’œil à précéder.",
    ],
    surahId: "fatiha",
  },
  {
    id: "f05",
    day: 5,
    durationMin: 10,
    title: "Couper les micro-pauses",
    subtitle: "Al-Fātiḥa chronométrée",
    kind: "pace",
    lane: "speed",
    body: "Entre deux mots, beaucoup de lecteurs glissent un silence d’un quart de seconde. Sur sept versets, ça fait une lecture lourde. Chronomètre-toi. Le but n’est pas de sprinter : c’est de retirer le sable entre les pierres.",
    bullets: [
      "Cible ḥadr propre : autour de 28 à 35 secondes pour Al-Fātiḥa.",
      "Si tu mâches un madd ou une qalqalah, tu vas trop vite — recommence plus posé.",
      "Le record n’a de valeur que si le tajwīd tient.",
    ],
    surahId: "fatiha",
    targetSec: 32,
  },
  {
    id: "f06",
    day: 6,
    durationMin: 10,
    title: "Relier les versets",
    subtitle: "Ne pas redémarrer à chaque ʿayn",
    kind: "shadow",
    lane: "ease",
    body: "À chaque nouveau verset, le lecteur lent remet le compteur à zéro. Enchaîne. Le basmalah coule dans al-ḥamdu, al-ḥamdu dans ar-raḥmān.",
    bullets: [
      "Écoute ʿAfasy sans pause entre les versets, puis recouvre-le de ta voix.",
      "Garde le même volume, la même hauteur.",
      "Si tu perds le fil, ne t’excuse pas : rattrape au groupe suivant.",
    ],
    surahId: "fatiha",
    speed: 1,
  },
  {
    id: "f07",
    day: 7,
    durationMin: 10,
    title: "L’ombre un peu plus vite",
    subtitle: "Suivre le qāriʾ à 1,15×",
    kind: "shadow",
    lane: "speed",
    body: "Une fois le 1× propre, tu serres. 1,15× force l’œil en avance. Si tu décroches, tu reviens à 1× — tu ne ralentis pas à l’intérieur du verset.",
    bullets: [
      "Ne compenser jamais en avalant un madd.",
      "Les sukūn restent secs. Les ghunna restent à deux temps.",
      "Décrocher est normal. Recoller au groupe suivant, pas au mot.",
    ],
    surahId: "ikhlas",
    speed: 1.15,
  },
  {
    id: "f08",
    day: 8,
    durationMin: 8,
    title: "Al-Ikhlāṣ d’une traite",
    subtitle: "Quatre versets, un souffle d’ensemble",
    kind: "pace",
    lane: "speed",
    body: "Sourate courte, donc aucun alibi. Tu la connais. Chronomètre. Vise un ḥadr net, sans rebond inventé sur aḥad à l’intérieur — la qalqalah n’existe qu’à l’arrêt.",
    bullets: [
      "Cible : 12 à 16 secondes.",
      "قُلْ : qāf, un seul geste.",
      "À l’intérieur, enchaîne. À l’arrêt final, qalqalah du dāl.",
    ],
    surahId: "ikhlas",
    targetSec: 14,
  },
  {
    id: "f09",
    day: 9,
    durationMin: 12,
    title: "Les trois protectrices",
    subtitle: "Ikhlāṣ, Falaq, Nās — sans tressaillement",
    kind: "technique",
    lane: "ease",
    body: "Tu les lis souvent à la suite. La lenteur apparaît aux jointures : fin d’une sourate, début de la suivante. Entraîne la basmala comme un rail, pas comme un redémarrage.",
    bullets: [
      "Enchaîne les trois dans Lire, sans regarder la traduction.",
      "aʿūdhu : ʿayn serré dès la première frappe, pas après réflexion.",
      "n-nās se répète : c’est un cadeau, pas une surprise. Anticipe-le.",
    ],
    surahId: "nas",
  },
  {
    id: "f10",
    day: 10,
    durationMin: 10,
    title: "Al-Kāfirūn sans buter",
    subtitle: "Les répétitions, lues, pas recopiées",
    kind: "chunks",
    lane: "ease",
    body: "Les versets se ressemblent. Le lecteur lent relit pour vérifier. Le lecteur fluide a déjà vu que le 3 et le 5 sont identiques, et que le 2 n’est pas le 4.",
    bullets: [
      "Repère la structure avant de commencer : 1 / 2-3 / 4-5 / 6.",
      "لَا أَعْبُدُ n’est pas وَلَا أَنَا عَابِدٌ. Deux syntaxes, deux rythmes.",
      "Le dernier verset est un arrêt net. Ne le traîne pas.",
    ],
    surahId: "kafirun",
    chunks: [
      [{ ar: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", hint: "adresse" }],
      [{ ar: "لَا أَعْبُدُ مَا تَعْبُدُونَ", hint: "présent, je" }],
      [{ ar: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", hint: "présent, vous" }],
      [{ ar: "وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ", hint: "passé, je" }],
      [{ ar: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", hint: "présent, vous — identique au 3" }],
      [{ ar: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ", hint: "coupure nette" }],
    ],
  },
  {
    id: "f11",
    day: 11,
    durationMin: 10,
    title: "Le verset long",
    subtitle: "Al-ʿAṣr, verset 3",
    kind: "pace",
    lane: "speed",
    body: "La lenteur explose sur les versets longs : tu n’oses plus respirer, ou tu respires n’importe où. Choisis tes coupes. Chronomètre la sourate entière, propre.",
    bullets: [
      "Coupe possible : après ṣāliḥāt, puis après bi-l-ḥaqq.",
      "Ne coupe pas au milieu d’un idghām.",
      "Cible sourate entière : 18 à 25 secondes.",
    ],
    surahId: "asr",
    targetSec: 22,
  },
  {
    id: "f12",
    day: 12,
    durationMin: 12,
    title: "Ḥadr propre",
    subtitle: "Une sourate, sans filet",
    kind: "shadow",
    lane: "speed",
    body: "Dernier cran : tu suis ʿAfasy un peu plus vite, sourate que tu connais, sans translittération. Si le tajwīd tient, tu n’es plus un déchiffreur. Tu es un lecteur.",
    bullets: [
      "1,25×. Si tu décroches deux fois, redescends à 1,15×.",
      "Pas de traduction à l’écran — l’œil ne doit pas tricher.",
      "Ensuite, chronomètre-toi sans le modèle.",
    ],
    surahId: "falaq",
    speed: 1.25,
  },
  {
    id: "f13",
    day: 13,
    durationMin: 8,
    title: "Lire sans buter",
    subtitle: "La facilité avant la vitesse",
    kind: "technique",
    lane: "ease",
    body: "Tu sais déjà lire. Ce qui manque, ce n’est pas le savoir : c’est l’aisance. Quatre habitudes rendent la lecture facile. La vitesse vient après, toute seule, quand tu n’hésites plus.",
    bullets: [
      "Vois le mot comme une forme, pas une file de lettres.",
      "Coupe seulement où le sens coupe.",
      "Relie ce qui se relie : le verset suivant n’est pas une nouvelle leçon.",
      "L’œil est déjà au mot suivant pendant que tu dis celui-ci.",
    ],
    surahId: "kawthar",
  },
  {
    id: "f14",
    day: 14,
    durationMin: 10,
    title: "Où poser le souffle",
    subtitle: "Le waqf, ça rend la lecture légère",
    kind: "waqf",
    lane: "ease",
    body: "On bute quand on ne sait pas où s’arrêter. Un bon arrêt n’est pas une faiblesse : c’est ce qui rend le verset long facile. Pose le souffle où le sens se pose. Jamais au milieu d’un mot, jamais au milieu d’un idghām.",
    bullets: [
      "Touche l’espace entre deux mots pour y poser un souffle.",
      "Sur Al-Fātiḥa 7, l’arrêt après ʿalayhim (le premier) est le rail classique.",
      "Sur Al-ʿAṣr 3 : après ṣāliḥāt, puis après bi-l-ḥaqq.",
    ],
    waqf: [
      {
        surahId: "fatiha",
        ayah: 5,
        tokens: ["إِيَّاكَ", "نَعْبُدُ", "وَإِيَّاكَ", "نَسْتَعِينُ"],
        good: [1],
        note: "Arrêt permis après naʿbudu, puis tu reprends. Mieux : tout d’une traite, si le souffle tient.",
      },
      {
        surahId: "fatiha",
        ayah: 7,
        tokens: [
          "صِرَاطَ",
          "الَّذِينَ",
          "أَنْعَمْتَ",
          "عَلَيْهِمْ",
          "غَيْرِ",
          "الْمَغْضُوبِ",
          "عَلَيْهِمْ",
          "وَلَا",
          "الضَّالِّينَ",
        ],
        good: [3, 6],
        note: "Après le premier ʿalayhim, le sens bascule. Le second ʿalayhim est un arrêt possible, plus court.",
      },
      {
        surahId: "asr",
        ayah: 3,
        tokens: [
          "إِلَّا",
          "الَّذِينَ",
          "آمَنُوا",
          "وَعَمِلُوا",
          "الصَّالِحَاتِ",
          "وَتَوَاصَوْا",
          "بِالْحَقِّ",
          "وَتَوَاصَوْا",
          "بِالصَّبْرِ",
        ],
        good: [4, 6],
        note: "Deux coupes nettes : après ṣāliḥāt, après bi-l-ḥaqq. Le reste coule.",
      },
    ],
  },
  {
    id: "f15",
    day: 15,
    durationMin: 8,
    title: "Relier Al-Kawthar",
    subtitle: "Trois versets, une seule pente",
    kind: "chunks",
    lane: "ease",
    body: "Sourate très courte, donc aucun endroit où se cacher. Lis-la comme une phrase, pas comme trois leçons. Le wāw de wa-nḥar et le huwa de huwa l-abtar ne sont pas des redémarrages.",
    bullets: [
      "Chaque verset tient en un souffle. Les trois, en un ensemble.",
      "كَوْثَر : thāʾ, un mot. Ne le vérifie plus.",
      "À l’arrêt final, qalqalah du rāʾ de abtar — pas avant.",
    ],
    surahId: "kawthar",
    chunks: [
      [
        { ar: "إِنَّا أَعْطَيْنَاكَ", hint: "Nous t’avons donné" },
        { ar: "الْكَوْثَرَ", hint: "l’Abondance" },
      ],
      [
        { ar: "فَصَلِّ لِرَبِّكَ", hint: "prie pour ton Seigneur" },
        { ar: "وَانْحَرْ", hint: "et sacrifie" },
      ],
      [
        { ar: "إِنَّ شَانِئَكَ", hint: "celui qui te hait" },
        { ar: "هُوَ الْأَبْتَرُ", hint: "c’est lui le privé" },
      ],
    ],
  },
  {
    id: "f16",
    day: 16,
    durationMin: 8,
    title: "Encore les formes",
    subtitle: "Le Juzʾ ʿAmma, d’un coup d’œil",
    kind: "sight",
    lane: "ease",
    body: "Même travail que les mots-outils, sur le vocabulaire que tu croises tout le temps en fin de musḥaf. Quand ces formes cessent d’être des énigmes, Al-Fīl, An-Naṣr, Al-Kawthar glissent.",
    bullets: [
      "Un mot = une silhouette. Pas une addition de lettres.",
      "أَلَمْ تَرَ est deux formes collées, pas quatre lettres à épeler.",
      "Si tu hésites, dis, révèle, passe. Tu y reviendras demain.",
    ],
    words: EASE_WORDS,
  },
];

export const DRILL_BY_ID = Object.fromEntries(DRILLS.map((d) => [d.id, d])) as Record<
  string,
  FluencyDrill
>;

const EASE_ORDER = ["f13", "f14", "f15", "f16", "f02", "f03", "f04", "f06", "f09", "f10"] as const;
const SPEED_ORDER = ["f01", "f05", "f07", "f08", "f11", "f12"] as const;

export function getDrill(id: string) {
  return DRILL_BY_ID[id];
}

export function drillsByLane(lane: FluencyLane) {
  const order = lane === "ease" ? EASE_ORDER : SPEED_ORDER;
  return order.map((id) => DRILL_BY_ID[id]!);
}

export function orderedDrills() {
  return [...drillsByLane("ease"), ...drillsByLane("speed")];
}

export function nextDrill(id: string) {
  const pool = orderedDrills();
  const i = pool.findIndex((d) => d.id === id);
  if (i < 0) return undefined;
  return pool[i + 1];
}

export function currentDrillId(completed: string[]): string {
  const next = orderedDrills().find((d) => !completed.includes(d.id));
  return next?.id ?? orderedDrills().at(-1)!.id;
}

export function formatDuration(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m === 0) return `${r} s`;
  return `${m} min ${String(r).padStart(2, "0")} s`;
}

export function todayTip(date = new Date()) {
  return EASE_TIPS[date.getDate() % EASE_TIPS.length]!;
}
