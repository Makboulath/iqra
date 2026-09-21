import { LETTER_GROUPS } from "./letters";

export type DrillOption = { id: string; label: string; ar?: string };

export type LessonStep =
  | { kind: "intro"; title: string; body: string }
  | { kind: "letters"; letterIds: string[] }
  | { kind: "rule"; title: string; body: string; bullets: string[] }
  | {
      kind: "example";
      arabic: string;
      translit: string;
      note: string;
      surahId?: string;
      ayah?: number;
    }
  | { kind: "listen"; surahId: string; ayah: number; prompt: string }
  | {
      kind: "drill";
      prompt: string;
      options: DrillOption[];
      answerId: string;
      explain: string;
    }
  | { kind: "recite"; surahId: string; ayahs?: number[]; prompt: string }
  | { kind: "summary"; points: string[] };

export type LessonType = "letters" | "harakat" | "tajweed" | "recite" | "review";

export type Lesson = {
  id: string;
  day: number;
  week: number;
  durationMin: number;
  title: string;
  subtitle: string;
  type: LessonType;
  letterIds?: string[];
  steps: LessonStep[];
};

function letterLesson(
  day: number,
  groupIndex: number,
  extra: { title: string; intro: string; drill: LessonStep; summary: string[] },
): Lesson {
  const group = LETTER_GROUPS[groupIndex]!;
  return {
    id: `jour-${String(day).padStart(2, "0")}`,
    day,
    week: 1,
    durationMin: 12,
    title: extra.title,
    subtitle: group.title,
    type: "letters",
    letterIds: group.letterIds,
    steps: [
      { kind: "intro", title: extra.title, body: extra.intro },
      { kind: "letters", letterIds: group.letterIds },
      extra.drill,
      { kind: "summary", points: extra.summary },
    ],
  };
}

export const LESSONS: Lesson[] = [
  letterLesson(1, 0, {
    title: "Alif, bāʾ, tāʾ, thāʾ",
    intro:
      "Le Coran se lit de droite à gauche. Aujourd’hui tu poses les quatre premières pierres : le support de voyelle, puis trois lettres qui ne se distinguent que par leurs points.",
    drill: {
      kind: "drill",
      prompt: "Quelle lettre porte trois points au-dessus ?",
      options: [
        { id: "ba", label: "Bāʾ", ar: "ب" },
        { id: "ta", label: "Tāʾ", ar: "ت" },
        { id: "tha", label: "Thāʾ", ar: "ث" },
      ],
      answerId: "tha",
      explain: "ث a trois points. ت en a deux, ب un seul — mais sous la lettre.",
    },
    summary: [
      "On lit de droite à gauche.",
      "Les points changent le son : ب / ت / ث.",
      "Alif ne se relie jamais à la lettre suivante.",
    ],
  }),
  letterLesson(2, 1, {
    title: "Jīm, ḥāʾ, khāʾ",
    intro:
      "Même dessin, trois sons de gorge. Jīm rebondit (qalqalah), ḥāʾ est un souffle rauque, khāʾ est lourd comme une jota.",
    drill: {
      kind: "drill",
      prompt: "Quelle lettre est lourde (tafkḥīm) ?",
      options: [
        { id: "jim", label: "Jīm", ar: "ج" },
        { id: "ha", label: "Ḥāʾ", ar: "ح" },
        { id: "kha", label: "Khāʾ", ar: "خ" },
      ],
      answerId: "kha",
      explain: "خ est toujours lourde. ح est un souffle de gorge, sans lourdeur.",
    },
    summary: [
      "ج ḥāʾ خ : même corps, points différents.",
      "Ḥāʾ n’est pas le « h » français.",
      "Khāʾ est lourd ; jīm est une qalqalah.",
    ],
  }),
  letterLesson(3, 2, {
    title: "Dāl, dhāl, rāʾ, zāy",
    intro:
      "Ces quatre lettres ne se relient jamais à gauche. Tu les reconnais aussi à ça : après elles, le mot « casse » visuellement.",
    drill: {
      kind: "drill",
      prompt: "Quelle lettre roule, et s’alourdit avec un fatha ?",
      options: [
        { id: "dal", label: "Dāl", ar: "د" },
        { id: "ra", label: "Rāʾ", ar: "ر" },
        { id: "zay", label: "Zāy", ar: "ز" },
      ],
      answerId: "ra",
      explain: "ر se roule. Lourde avec fatha/ḍamma, légère avec kasra.",
    },
    summary: [
      "ا د ذ ر ز و ne se lient pas à gauche.",
      "ذ se prononce langue entre les dents.",
      "ر se roule, jamais comme le r parisien.",
    ],
  }),
  letterLesson(4, 3, {
    title: "Sīn, shīn, ṣād, ḍād",
    intro:
      "Le sifflement fin (س), le chuintement (ش), puis deux lettres emphatiques. Ḍād est la lettre dont les Arabes tiraient fierté.",
    drill: {
      kind: "drill",
      prompt: "Dans « aṣ-ṣirāṭ », quelle est la lettre lourde ?",
      options: [
        { id: "sin", label: "Sīn", ar: "س" },
        { id: "sad", label: "Ṣād", ar: "ص" },
        { id: "shin", label: "Shīn", ar: "ش" },
      ],
      answerId: "sad",
      explain: "ص est emphatique. Dans الفاتحة tu la lis pleine, pas comme un sīn.",
    },
    summary: [
      "س est fin, ص est plein.",
      "ض s’articule sur le côté de la langue.",
      "ش répand l’air (tafashshī).",
    ],
  }),
  letterLesson(5, 4, {
    title: "Ṭāʾ, ẓāʾ, ʿayn, ghayn",
    intro:
      "Deux emphatiques dentales, puis les deux sons de gorge que les francophones redoutent — et que tu vas apprivoiser.",
    drill: {
      kind: "drill",
      prompt: "Quelle lettre se prononce en serrant le milieu de la gorge ?",
      options: [
        { id: "ayn", label: "ʿAyn", ar: "ع" },
        { id: "ghayn", label: "Ghayn", ar: "غ" },
        { id: "taH", label: "Ṭāʾ", ar: "ط" },
      ],
      answerId: "ayn",
      explain: "ع n’est ni un a ni un r : c’est une contraction voisée du milieu de la gorge.",
    },
    summary: [
      "ط est un t lourd, et une qalqalah.",
      "ع se serre, غ gargouille.",
      "Ces quatre lettres reviennent sans cesse dans Al-Fātiḥa.",
    ],
  }),
  letterLesson(6, 5, {
    title: "Fāʾ, qāf, kāf, lām",
    intro:
      "Qāf n’est pas kāf. L’une naît à la luette, l’autre au palais. Cette distinction sépare une lecture amateur d’une lecture nette.",
    drill: {
      kind: "drill",
      prompt: "Dans « qul huwa Llāh », par quelle lettre commence le verset ?",
      options: [
        { id: "kaf", label: "Kāf", ar: "ك" },
        { id: "qaf", label: "Qāf", ar: "ق" },
        { id: "fa", label: "Fāʾ", ar: "ف" },
      ],
      answerId: "qaf",
      explain: "قُلْ : qāf profond, lourd, avec qalqalah sur le sukūn si tu t’arrêtes.",
    },
    summary: [
      "ق est postérieur et lourd, ك est antérieur et léger.",
      "ل est solaire, et s’alourdit dans Allāh (sauf après kasra).",
      "ف se forme lèvre contre dents.",
    ],
  }),
  letterLesson(7, 6, {
    title: "Mīm, nūn, hāʾ, wāw, yāʾ",
    intro:
      "Les lettres fluides. Nūn et mīm portent la nasalisation (ghunna). Wāw et yāʾ sont tantôt consonnes, tantôt voyelles longues.",
    drill: {
      kind: "drill",
      prompt: "Quelle lettre est le souffle relâché du fond de la gorge ?",
      options: [
        { id: "haa", label: "Hāʾ", ar: "ه" },
        { id: "ha", label: "Ḥāʾ", ar: "ح" },
        { id: "ayn", label: "ʿAyn", ar: "ع" },
      ],
      answerId: "haa",
      explain: "ه est un h relâché. ح est constrictif. Ne les confonds plus.",
    },
    summary: [
      "ن et م peuvent se nasaliser.",
      "و et ي allongent ḍamma et kasra.",
      "ه ≠ ح.",
    ],
  }),
  {
    id: "jour-08",
    day: 8,
    week: 2,
    durationMin: 10,
    title: "Les quatre formes",
    subtitle: "Isolée, initiale, médiane, finale",
    type: "review",
    steps: [
      {
        kind: "intro",
        title: "Une lettre, quatre visages",
        body: "En s’attachant, la lettre change de forme mais jamais de son. Aujourd’hui tu apprends à la reconnaître au milieu d’un mot.",
      },
      {
        kind: "rule",
        title: "La règle de liaison",
        body: "La plupart des lettres se lient des deux côtés. Six d’entre elles cassent la chaîne à gauche : ا د ذ ر ز و.",
        bullets: [
          "Initiale : attachée à droite seulement.",
          "Médiane : attachée des deux côtés.",
          "Finale : attachée à gauche seulement.",
          "Isolée : dans le vide, ou après une lettre qui ne se lie pas.",
        ],
      },
      {
        kind: "example",
        arabic: "بِسْمِ اللَّهِ",
        translit: "bismi Llāh",
        note: "Le bāʾ est initial (بـ), le sīn est médian (ـسـ), le mīm est final (ـم).",
        surahId: "fatiha",
        ayah: 1,
      },
      {
        kind: "drill",
        prompt: "Parmi ces lettres, laquelle ne se relie jamais à gauche ?",
        options: [
          { id: "ba", label: "Bāʾ", ar: "ب" },
          { id: "ra", label: "Rāʾ", ar: "ر" },
          { id: "sin", label: "Sīn", ar: "س" },
        ],
        answerId: "ra",
        explain: "ر fait partie du groupe ا د ذ ر ز و.",
      },
      {
        kind: "summary",
        points: [
          "Le son ne change pas avec la forme.",
          "Six lettres « cassent » le mot.",
          "Lis un mot en le décomposant de gauche… non : de droite.",
        ],
      },
    ],
  },
  {
    id: "jour-09",
    day: 9,
    week: 2,
    durationMin: 10,
    title: "Le fatha",
    subtitle: "La voyelle a",
    type: "harakat",
    steps: [
      {
        kind: "intro",
        title: "Trois signes, tout le Coran",
        body: "Les ḥarakāt sont les voyelles brèves. Le fatha est un trait oblique au-dessus de la lettre : un « a » court et net.",
      },
      {
        kind: "rule",
        title: "Lire le fatha",
        body: "La bouche s’ouvre. Sur une lettre lourde, le « a » s’assombrit (vers « o ouvert »). Sur une lettre légère, il reste clair.",
        bullets: [
          "بَ = ba",
          "قَ = qa (plus sombre)",
          "Un fatha + alif = ā, allongé d’un temps.",
        ],
      },
      {
        kind: "example",
        arabic: "خَلَقَ",
        translit: "khalaqa",
        note: "Trois fathas d’affilée. Khāʾ est lourd : le premier a est plus sombre.",
      },
      {
        kind: "drill",
        prompt: "Comment se lit بَ ?",
        options: [
          { id: "ba", label: "ba" },
          { id: "bi", label: "bi" },
          { id: "bu", label: "bu" },
        ],
        answerId: "ba",
        explain: "Le trait au-dessus (fatha) donne « a ».",
      },
      { kind: "summary", points: ["Fatha = a court.", "Au-dessus de la lettre.", "S’allonge avec un alif."] },
    ],
  },
  {
    id: "jour-10",
    day: 10,
    week: 2,
    durationMin: 10,
    title: "Le kasra",
    subtitle: "La voyelle i",
    type: "harakat",
    steps: [
      {
        kind: "intro",
        title: "Le trait en dessous",
        body: "Le kasra est le jumeau du fatha, mais sous la lettre. Il donne un « i » bref. La langue se rapproche du palais.",
      },
      {
        kind: "rule",
        title: "Lire le kasra",
        body: "Même sur une lettre lourde, le kasra « éclaircit » un peu le son — sans la rendre légère.",
        bullets: ["بِ = bi", "فِي = fī (kasra + yāʾ = i long)", "الرَّحِيم = ar-raḥīm"],
      },
      {
        kind: "example",
        arabic: "بِسْمِ اللَّهِ",
        translit: "bismi Llāh",
        note: "Deux kasras : bi- et -mi. Le sīn porte un sukūn, vu demain.",
        surahId: "fatiha",
        ayah: 1,
      },
      {
        kind: "drill",
        prompt: "Où s’écrit le kasra ?",
        options: [
          { id: "above", label: "Au-dessus" },
          { id: "below", label: "En dessous" },
          { id: "after", label: "Après la lettre" },
        ],
        answerId: "below",
        explain: "Fatha au-dessus, kasra en dessous, ḍamma au-dessus en petit wāw.",
      },
      { kind: "summary", points: ["Kasra = i court.", "Toujours sous la lettre.", "Kasra + yāʾ = ī."] },
    ],
  },
  {
    id: "jour-11",
    day: 11,
    week: 2,
    durationMin: 10,
    title: "Le ḍamma",
    subtitle: "La voyelle u",
    type: "harakat",
    steps: [
      {
        kind: "intro",
        title: "Le petit wāw",
        body: "Le ḍamma ressemble à un wāw miniature, au-dessus de la lettre. Lèvres arrondies : « ou » bref.",
      },
      {
        kind: "rule",
        title: "Lire le ḍamma",
        body: "N’étire pas le son. « u » d’un temps. Ḍamma + wāw = ū, deux temps.",
        bullets: ["قُلْ = qul", "نَعْبُدُ = naʿbudu", "هُوَ = huwa"],
      },
      {
        kind: "listen",
        surahId: "ikhlas",
        ayah: 1,
        prompt: "Écoute « qul » : ḍamma bref, puis lām avec sukūn.",
      },
      {
        kind: "drill",
        prompt: "Comment se lit قُ ?",
        options: [
          { id: "qa", label: "qa" },
          { id: "qi", label: "qi" },
          { id: "qu", label: "qu" },
        ],
        answerId: "qu",
        explain: "Le petit wāw au-dessus est un ḍamma : qu.",
      },
      { kind: "summary", points: ["Ḍamma = u court.", "Petit wāw au-dessus.", "Ḍamma + wāw = ū."] },
    ],
  },
  {
    id: "jour-12",
    day: 12,
    week: 3,
    durationMin: 12,
    title: "Le sukūn",
    subtitle: "La lettre au repos",
    type: "harakat",
    steps: [
      {
        kind: "intro",
        title: "Pas de voyelle",
        body: "Le sukūn (ْ) est un cercle au-dessus de la lettre. Elle n’a plus de voyelle : on la joint à la précédente, puis on s’arrête dessus un instant.",
      },
      {
        kind: "rule",
        title: "Lire un sukūn",
        body: "C’est là que naissent qalqalah, idghām, ikhfāʾ. Une lettre sākina n’est jamais « avalée » par négligence.",
        bullets: [
          "قُلْ : le lām est sākin.",
          "Sur ق ط ب ج د : petit rebond (qalqalah).",
          "Ne rajoute pas de voyelle après le sukūn.",
        ],
      },
      {
        kind: "example",
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        translit: "Qul huwa Llāhu aḥad",
        note: "Le lām de qul est sākin. Si tu t’arrêtes : qalqalah n’est pas sur le lām, mais tu coupes net.",
        surahId: "ikhlas",
        ayah: 1,
      },
      {
        kind: "drill",
        prompt: "Que fait le sukūn ?",
        options: [
          { id: "a", label: "Il ajoute un a" },
          { id: "rest", label: "Il retire la voyelle" },
          { id: "long", label: "Il allonge la lettre" },
        ],
        answerId: "rest",
        explain: "Sukūn = absence de voyelle. La consonne est « au repos ».",
      },
      {
        kind: "summary",
        points: [
          "ْ = pas de voyelle.",
          "Ne pas inventer un e muet français.",
          "C’est le siège de beaucoup de règles de tajwīd.",
        ],
      },
    ],
  },
  {
    id: "jour-13",
    day: 13,
    week: 3,
    durationMin: 12,
    title: "Shadda et tanwīn",
    subtitle: "Doublement et nūn final",
    type: "harakat",
    steps: [
      {
        kind: "intro",
        title: "Deux signes d’intensité",
        body: "La shadda (ّ) double la consonne. Le tanwīn (ً ٍ ٌ) ajoute un nūn sākin invisible à la fin du mot.",
      },
      {
        kind: "rule",
        title: "Shadda",
        body: "Tu poses la consonne une première fois (sukūn), puis tu la relances avec sa voyelle. Sur nūn et mīm, tu nasalises deux temps (ghunna).",
        bullets: ["رَبِّ = rab-bi", "إِيَّاكَ = iy-yāka", "الرَّحْمَٰن = ar-raḥmān"],
      },
      {
        kind: "rule",
        title: "Tanwīn",
        body: "an / in / un. Ce nūn sākin obéit aux mêmes règles que le nūn écrit : izhār, idghām, iqlāb, ikhfāʾ.",
        bullets: ["أَحَدٌ = aḥadun", "أَبْتَرُ se lit abtaru (pas de tanwīn ici)", "À l’arrêt, le tanwīn se mute souvent en alif."],
      },
      {
        kind: "listen",
        surahId: "ikhlas",
        ayah: 1,
        prompt: "Écoute la ghunna de aḥadun, puis l’arrêt possible en aḥad.",
      },
      {
        kind: "drill",
        prompt: "La shadda signifie…",
        options: [
          { id: "vowel", label: "Une voyelle longue" },
          { id: "double", label: "Une consonne doublée" },
          { id: "stop", label: "Un arrêt de verset" },
        ],
        answerId: "double",
        explain: "ّ = consonne × 2. D’abord sākina, puis vocalisée.",
      },
      {
        kind: "summary",
        points: [
          "Shadda = double consonne.",
          "Tanwīn = nūn sākin de fin de mot.",
          "Sur نّ et مّ : ghunna de deux temps.",
        ],
      },
    ],
  },
  {
    id: "jour-14",
    day: 14,
    week: 3,
    durationMin: 12,
    title: "Premières syllabes",
    subtitle: "Assembler lettres et voyelles",
    type: "review",
    steps: [
      {
        kind: "intro",
        title: "Tu sais déjà lire",
        body: "Lettre + voyelle = syllabe. Enchaîne. N’anticipe pas le mot entier : lis signe après signe, de droite à gauche.",
      },
      {
        kind: "example",
        arabic: "قُلْ",
        translit: "qul",
        note: "ق + ḍamma = qu. ل + sukūn = l. Ensemble : qul.",
        surahId: "ikhlas",
        ayah: 1,
      },
      {
        kind: "example",
        arabic: "هُوَ",
        translit: "huwa",
        note: "ه + ḍamma = hu. و + fatha = wa.",
        surahId: "ikhlas",
        ayah: 1,
      },
      {
        kind: "listen",
        surahId: "ikhlas",
        ayah: 1,
        prompt: "Écoute le verset entier, puis reproduis-le syllabe par syllabe.",
      },
      {
        kind: "drill",
        prompt: "Comment se décompose بِسْمِ ?",
        options: [
          { id: "a", label: "ba + sa + ma" },
          { id: "b", label: "bi + s + mi" },
          { id: "c", label: "bu + si + mu" },
        ],
        answerId: "b",
        explain: "Kasra, sukūn, kasra : bi-s-mi.",
      },
      {
        kind: "summary",
        points: [
          "Ne devine pas le mot : décode.",
          "Chaque ḥaraka vaut un temps.",
          "Tu es prêt pour le tajwīd.",
        ],
      },
    ],
  },
  {
    id: "jour-15",
    day: 15,
    week: 3,
    durationMin: 12,
    title: "Lettres lourdes et légères",
    subtitle: "Tafkḥīm et tarqīq",
    type: "tajweed",
    steps: [
      {
        kind: "intro",
        title: "Le volume de la bouche",
        body: "Certaines lettres remplissent la bouche (tafkḥīm), d’autres restent fines (tarqīq). Lire « ṣirāṭ » comme « sirāt » est la faute la plus entendue.",
      },
      {
        kind: "rule",
        title: "Toujours lourdes",
        body: "Sept lettres, mémorisées par la formule خص ضغط قظ",
        bullets: ["خ ص ض غ ط ق ظ", "La langue se recourbe, le fond de la bouche s’ouvre.", "Le fatha y sonne plus sombre."],
      },
      {
        kind: "example",
        arabic: "الصِّرَاطَ الْمُسْتَقِيمَ",
        translit: "aṣ-ṣirāṭa l-mustaqīm",
        note: "Ṣād et ṭāʾ sont lourds. Sīn et tāʾ de mustaqīm sont légers. Qāf est lourd.",
        surahId: "fatiha",
        ayah: 6,
      },
      {
        kind: "drill",
        prompt: "Quelle lettre est toujours lourde ?",
        options: [
          { id: "sin", label: "س sīn" },
          { id: "sad", label: "ص ṣād" },
          { id: "ta", label: "ت tāʾ" },
        ],
        answerId: "sad",
        explain: "ص fait partie de خص ضغط قظ.",
      },
      {
        kind: "summary",
        points: [
          "Sept lettres toujours lourdes.",
          "ر et ل sont conditionnelles.",
          "Le reste est léger.",
        ],
      },
    ],
  },
  {
    id: "jour-16",
    day: 16,
    week: 4,
    durationMin: 12,
    title: "La qalqalah",
    subtitle: "Le rebond",
    type: "tajweed",
    steps: [
      {
        kind: "intro",
        title: "Cinq lettres qui rebondissent",
        body: "Quand ق ط ب ج د portent un sukūn, l’articulation se relâche avec un écho léger — ni une voyelle, ni un silence plat.",
      },
      {
        kind: "rule",
        title: "Qalqalah ṣughrā et kubrā",
        body: "Au milieu du mot, le rebond est discret. À l’arrêt en fin de verset, il est plus net.",
        bullets: [
          "Formule : قُطْبُ جَدّ",
          "أَحَدْ (à l’arrêt) : qalqalah kubrā sur dāl.",
          "Ne transforme pas le rebond en « eu » français.",
        ],
      },
      {
        kind: "listen",
        surahId: "ikhlas",
        ayah: 1,
        prompt: "À l’arrêt, aḥad se termine par un dāl qui rebondit.",
      },
      {
        kind: "drill",
        prompt: "Quelle lettre n’est pas une qalqalah ?",
        options: [
          { id: "qaf", label: "ق" },
          { id: "kaf", label: "ك" },
          { id: "ba", label: "ب" },
        ],
        answerId: "kaf",
        explain: "قُطْبُ جَدّ : qāf, ṭāʾ, bāʾ, jīm, dāl. Pas kāf.",
      },
      {
        kind: "summary",
        points: [
          "Cinq lettres : ق ط ب ج د.",
          "Uniquement avec sukūn (ou à l’arrêt).",
          "Un écho, pas une voyelle.",
        ],
      },
    ],
  },
  {
    id: "jour-17",
    day: 17,
    week: 4,
    durationMin: 12,
    title: "Le madd",
    subtitle: "Allonger juste ce qu’il faut",
    type: "tajweed",
    steps: [
      {
        kind: "intro",
        title: "Deux temps, pas trois",
        body: "Le madd naturel (aṣlī) allonge ā / ū / ī de deux temps. Trop court, tu mâches. Trop long, tu chantes sans règle.",
      },
      {
        kind: "rule",
        title: "Les trois lettres de madd",
        body: "Alif après fatha, wāw après ḍamma, yāʾ après kasra — et la lettre de madd n’a pas de ḥaraka.",
        bullets: [
          "قَالَ = qāla (alif)",
          "يَقُولُ = yaqūlu (wāw)",
          "قِيلَ = qīla (yāʾ)",
          "Compte deux battements d’un doigt, toujours les mêmes.",
        ],
      },
      {
        kind: "example",
        arabic: "الرَّحِيمِ",
        translit: "ar-raḥīm",
        note: "Yāʾ de madd après kasra : ḥī, deux temps. Ne le réduis pas à « him ».",
        surahId: "fatiha",
        ayah: 3,
      },
      {
        kind: "drill",
        prompt: "Le madd naturel dure…",
        options: [
          { id: "1", label: "Un temps" },
          { id: "2", label: "Deux temps" },
          { id: "6", label: "Six temps toujours" },
        ],
        answerId: "2",
        explain: "Aṣlī = 2 temps. Les madd farʿī (hamza, sukūn) s’allongent davantage, plus tard.",
      },
      {
        kind: "summary",
        points: [
          "ā ū ī = deux temps.",
          "La lettre de madd est « vide ».",
          "Garde un métronome intérieur.",
        ],
      },
    ],
  },
  {
    id: "jour-18",
    day: 18,
    week: 4,
    durationMin: 12,
    title: "La ghunna",
    subtitle: "Le nez, deux temps",
    type: "tajweed",
    steps: [
      {
        kind: "intro",
        title: "Un son qui passe par le nez",
        body: "Nūn et mīm, quand ils sont mushaddad, se nasalent deux temps. Sans ghunna, la recitation devient sèche, « scolaire ».",
      },
      {
        kind: "rule",
        title: "Où nasaliser",
        body: "Toujours sur نّ et مّ. Aussi dans idghām avec ghunna et ikhfāʾ — tu les verras demain.",
        bullets: [
          "إِنَّ = inna (ghunna sur nūn)",
          "ثُمَّ = thumma",
          "Ferme les lèvres pour mīm, langue aux alvéoles pour nūn, air par le nez.",
        ],
      },
      {
        kind: "listen",
        surahId: "kawthar",
        ayah: 1,
        prompt: "Écoute innā : le nūn mushaddad vibre deux temps.",
      },
      {
        kind: "drill",
        prompt: "La ghunna de نّ dure…",
        options: [
          { id: "0", label: "On ne nasalise pas" },
          { id: "2", label: "Deux temps" },
          { id: "4", label: "Quatre temps" },
        ],
        answerId: "2",
        explain: "Ghunna complète = deux temps, ni plus ni moins.",
      },
      {
        kind: "summary",
        points: [
          "نّ et مّ : ghunna obligatoire.",
          "Deux temps, pas une traînée.",
          "C’est la « chaleur » de la tilāwa.",
        ],
      },
    ],
  },
  {
    id: "jour-19",
    day: 19,
    week: 4,
    durationMin: 14,
    title: "Nūn sākin : izhār et idghām",
    subtitle: "Faire entendre, ou fondre",
    type: "tajweed",
    steps: [
      {
        kind: "intro",
        title: "Quatre destins pour un nūn",
        body: "Un nūn sākin (ou tanwīn) rencontre la lettre suivante et change de destin. Aujourd’hui : le clarifier, ou le fondre.",
      },
      {
        kind: "rule",
        title: "Izhār ḥalqī — clarifier",
        body: "Devant ء ه ع ح غ خ, le nūn se prononce net, sans nasalisation.",
        bullets: [
          "أَنْعَمْتَ : nūn + ʿayn → izhār.",
          "On entend un n clair, puis ʿayn.",
          "Ne « colle » pas les deux lettres.",
        ],
      },
      {
        kind: "rule",
        title: "Idghām — fusionner",
        body: "Devant ي ر م ل و ن (يرملون), le nūn fusionne. Avec y, n, m, w : ghunna. Avec l et r : sans ghunna.",
        bullets: [
          "مِن رَّبِّ = mir-rabbi (idghām sans ghunna).",
          "مَن يَعْمَل = may-yaʿmal (avec ghunna).",
        ],
      },
      {
        kind: "example",
        arabic: "أَنْعَمْتَ عَلَيْهِمْ",
        translit: "anʿamta ʿalayhim",
        note: "an-ʿam : izhār. Le nūn reste audible devant ʿayn.",
        surahId: "fatiha",
        ayah: 7,
      },
      {
        kind: "drill",
        prompt: "Devant ʿayn, le nūn sākin se…",
        options: [
          { id: "idgham", label: "Fusionne (idghām)" },
          { id: "izhar", label: "Clarifie (izhār)" },
          { id: "iqlab", label: "Devient mīm" },
        ],
        answerId: "izhar",
        explain: "ʿAyn est une lettre de gorge : izhār, nūn net.",
      },
      {
        kind: "summary",
        points: [
          "Gorge (ءهعحغخ) : izhār.",
          "يرملون : idghām.",
          "ل ر sans ghunna ; ي ن م و avec ghunna.",
        ],
      },
    ],
  },
  {
    id: "jour-20",
    day: 20,
    week: 4,
    durationMin: 14,
    title: "Iqlāb et ikhfāʾ",
    subtitle: "Les deux derniers destins du nūn",
    type: "tajweed",
    steps: [
      {
        kind: "intro",
        title: "Transformer, ou voiler",
        body: "Devant bāʾ, le nūn devient mīm. Devant les quinze lettres restantes, il se voile : on nasalise sans poser un n net.",
      },
      {
        kind: "rule",
        title: "Iqlāb",
        body: "نْ + ب = mīm + ikhfāʾ des lèvres, avec ghunna.",
        bullets: ["مِن بَعْدِ = mim-baʿdi", "Les lèvres se ferment comme pour un mīm, sans écraser."],
      },
      {
        kind: "rule",
        title: "Ikhfāʾ ḥaqīqī",
        body: "Devant ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك : nūn voilé, ghunna de deux temps, langue prête pour la lettre suivante.",
        bullets: [
          "كُنْتُمْ : nūn se voile devant tāʾ.",
          "Ni n franc, ni disparition totale.",
        ],
      },
      {
        kind: "listen",
        surahId: "fatiha",
        ayah: 4,
        prompt: "Dans yawmi d-dīn, le lām de al- s’assimile (lettre solaire). Écoute la liaison.",
      },
      {
        kind: "drill",
        prompt: "نْ + ب devient…",
        options: [
          { id: "n", label: "nūn clair" },
          { id: "m", label: "mīm (iqlāb)" },
          { id: "drop", label: "rien, on saute le nūn" },
        ],
        answerId: "m",
        explain: "Iqlāb : le nūn se transforme en mīm nasal.",
      },
      {
        kind: "summary",
        points: [
          "Quatre règles : izhār, idghām, iqlāb, ikhfāʾ.",
          "C’est le cœur du tajwīd du nūn.",
          "Tu as de quoi lire Al-Fātiḥa correctement.",
        ],
      },
    ],
  },
  {
    id: "jour-21",
    day: 21,
    week: 5,
    durationMin: 14,
    title: "Al-Fātiḥa, 1 à 4",
    subtitle: "L’ouverture, première moitié",
    type: "recite",
    steps: [
      {
        kind: "intro",
        title: "La sourate de chaque rakʿa",
        body: "Sans Al-Fātiḥa, point de prière. On la lit lentement, en goûtant chaque madd et chaque emphatique.",
      },
      {
        kind: "recite",
        surahId: "fatiha",
        ayahs: [1, 2, 3, 4],
        prompt: "Écoute, répète, enregistre-toi. Un verset à la fois.",
      },
      {
        kind: "summary",
        points: [
          "Bismillāh : kasras nets, lām de Allah lourd.",
          "Ar-Raḥmān : idghām du lām solaire + ghunna de ra.",
          "Māliki : madd de deux temps.",
        ],
      },
    ],
  },
  {
    id: "jour-22",
    day: 22,
    week: 5,
    durationMin: 14,
    title: "Al-Fātiḥa, 5 à 7",
    subtitle: "Demande et chemin",
    type: "recite",
    steps: [
      {
        kind: "intro",
        title: "Le cœur de la sourate",
        body: "Iyyāka : shadda du yāʾ. Ṣirāṭ : ṣād et ṭāʾ lourds. Ḍāllīn : ḍād + madd + ghunna.",
      },
      {
        kind: "recite",
        surahId: "fatiha",
        ayahs: [5, 6, 7],
        prompt: "Le verset 7 est long : découpe-le en trois souffles si besoin, sans casser le sens.",
      },
      {
        kind: "summary",
        points: [
          "إِيَّاكَ : iy-yā-ka, shadda nette.",
          "الصِّرَاط : emphatiques, pas « sirat ».",
          "الضَّالِّين : ḍād + ā long + lām shadda.",
        ],
      },
    ],
  },
  {
    id: "jour-23",
    day: 23,
    week: 5,
    durationMin: 12,
    title: "Al-Ikhlāṣ",
    subtitle: "L’unicité",
    type: "recite",
    steps: [
      {
        kind: "intro",
        title: "Équivaut au tiers du Coran",
        body: "Quatre versets, une théologie entière. Qāf profond, aḥad avec qalqalah à l’arrêt, kufuwan avec ikhfāʾ.",
      },
      {
        kind: "recite",
        surahId: "ikhlas",
        prompt: "Enchaîne les quatre versets. Vise une même longueur de madd à chaque ā.",
      },
      {
        kind: "summary",
        points: [
          "قُلْ : qāf, pas kāf.",
          "أَحَدٌ : tanwīn, qalqalah à l’arrêt.",
          "كُفُوًا أَحَد : madd + hamza (madd farʿī, 4-5 temps).",
        ],
      },
    ],
  },
  {
    id: "jour-24",
    day: 24,
    week: 5,
    durationMin: 12,
    title: "Al-Falaq",
    subtitle: "L’aube naissante",
    type: "recite",
    steps: [
      {
        kind: "intro",
        title: "La première muʿawwidha",
        body: "ʿAyn de aʿūdhu, qalqalah de khalaq à l’arrêt, ghunna de sharri mā.",
      },
      {
        kind: "recite",
        surahId: "falaq",
        prompt: "Soigne aʿūdhu : ʿayn serré, dhāl langue entre les dents.",
      },
      {
        kind: "summary",
        points: [
          "أَعُوذُ : ʿayn, puis dhāl.",
          "خَلَقَ : khāʾ lourd.",
          "حَاسِدٍ إِذَا : madd + hamza.",
        ],
      },
    ],
  },
  {
    id: "jour-25",
    day: 25,
    week: 5,
    durationMin: 12,
    title: "An-Nās",
    subtitle: "Les hommes",
    type: "recite",
    steps: [
      {
        kind: "intro",
        title: "La seconde muʿawwidha",
        body: "Répétition de n-nās : idghām solaire, ghunna. Waswās : wāw consonne, pas madd.",
      },
      {
        kind: "recite",
        surahId: "nas",
        prompt: "Garde le même ton sur les trois premiers versets — ce sont trois noms d’Allah.",
      },
      {
        kind: "summary",
        points: [
          "النَّاس : lām assimilé, nūn mushaddad.",
          "الْوَسْوَاس : wāw + sīn sākin.",
          "Tu sais maintenant les trois dernières sourates.",
        ],
      },
    ],
  },
  {
    id: "jour-26",
    day: 26,
    week: 6,
    durationMin: 14,
    title: "Al-Kawthar et Al-ʿAṣr",
    subtitle: "Deux sourates de trois versets",
    type: "recite",
    steps: [
      {
        kind: "intro",
        title: "Courtes, denses",
        body: "Al-Kawthar : ʿayn, ṭāʾ, thāʾ. Al-ʿAṣr : ṣād lourd, khusr avec khāʾ.",
      },
      {
        kind: "recite",
        surahId: "kawthar",
        prompt: "Al-Kawthar d’une traite. Inna a un nūn mushaddad : deux temps de ghunna.",
      },
      {
        kind: "recite",
        surahId: "asr",
        prompt: "Al-ʿAṣr. Le verset 3 est long : respire après ṣāliḥāt si besoin.",
      },
      {
        kind: "summary",
        points: [
          "الْكَوْثَر : thāʾ, pas t.",
          "الْعَصْر : ṣād lourd.",
          "Ces deux sourates tiennent dans une rakʿa.",
        ],
      },
    ],
  },
  {
    id: "jour-27",
    day: 27,
    week: 6,
    durationMin: 14,
    title: "Al-Kāfirūn et An-Naṣr",
    subtitle: "Rupture et victoire",
    type: "recite",
    steps: [
      {
        kind: "intro",
        title: "Deux climats",
        body: "Al-Kāfirūn répète volontairement. An-Naṣr s’ouvre par un madd de 4-5 temps (jāʾa).",
      },
      {
        kind: "recite",
        surahId: "kafirun",
        prompt: "Respecte les répétitions : ce n’est pas un copier-coller mécanique, c’est une rupture nette.",
      },
      {
        kind: "recite",
        surahId: "nasr",
        prompt: "Idhā jāʾa : allonge le ā devant hamza. Fatḥ : ḥāʾ de gorge.",
      },
      {
        kind: "summary",
        points: [
          "لَكُمْ دِينُكُمْ : sukūn de mīm, puis dāl.",
          "جَاءَ : madd wājib, 4 ou 5 temps.",
          "Une semaine de plus et tu lis comme un élève de tilāwa.",
        ],
      },
    ],
  },
  {
    id: "jour-28",
    day: 28,
    week: 6,
    durationMin: 16,
    title: "Le bilan du qāriʾ",
    subtitle: "Al-Fātiḥa d’une traite",
    type: "review",
    steps: [
      {
        kind: "intro",
        title: "Tu as les outils",
        body: "Alphabet, voyelles, tajwīd du nūn, madd, qalqalah, emphatiques. Aujourd’hui tu relis Al-Fātiḥa comme une prière, pas comme un exercice.",
      },
      {
        kind: "recite",
        surahId: "fatiha",
        prompt: "Les sept versets, sans interruption si tu le peux. Ensuite, une sourate au choix dans Lire.",
      },
      {
        kind: "rule",
        title: "Ce que tu gardes",
        body: "La suite n’est plus un cours : c’est une pratique quotidienne. Dix minutes, à voix haute, chaque jour.",
        bullets: [
          "Décoder plutôt que réciter de mémoire trop tôt.",
          "Écouter un qāriʾ (ʿAfasy est déjà dans l’app), puis s’imiter.",
          "Un verset impeccable vaut mieux que trois versets mâchés.",
        ],
      },
      {
        kind: "summary",
        points: [
          "Le parcours de 28 jours est derrière toi.",
          "Ouvre Lire chaque jour : le muscle se perd en 48 h.",
          "Quand tu hésites, reviens à la lettre, pas au mot entier.",
        ],
      },
    ],
  },
];

export const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l])) as Record<
  string,
  Lesson
>;

export const WEEKS = [
  { n: 1, title: "Les lettres", blurb: "Reconnaître, articuler, relier." },
  { n: 2, title: "Les formes et le fatha", blurb: "La lettre change de visage, pas de son." },
  { n: 3, title: "Toutes les voyelles", blurb: "Fatha, kasra, ḍamma, sukūn, shadda." },
  { n: 4, title: "Tajwīd", blurb: "Lourd, rebond, madd, nūn sākin." },
  { n: 5, title: "Al-Fātiḥa et les dernières sourates", blurb: "La prière, enfin lue." },
  { n: 6, title: "Juzʾ ʿAmma, le début", blurb: "Sourates courtes, lecture suivie." },
] as const;

export function getLesson(id: string) {
  return LESSON_BY_ID[id];
}

export function nextLesson(id: string): Lesson | undefined {
  const i = LESSONS.findIndex((l) => l.id === id);
  if (i < 0) return undefined;
  return LESSONS[i + 1];
}
