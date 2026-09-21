export type Ayah = {
  n: number;
  ar: string;
  fr: string;
  tr: string;
  global: number;
};

export type Surah = {
  id: string;
  number: number;
  nameAr: string;
  nameFr: string;
  meaning: string;
  ayahs: Ayah[];
};

export const SURAHS: Surah[] = [
  {
    id: "fatiha",
    number: 1,
    nameAr: "الْفَاتِحَة",
    nameFr: "Al-Fātiḥa",
    meaning: "L’Ouverture",
    ayahs: [
      {
        n: 1,
        ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        fr: "Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.",
        tr: "Bismi Llāhi r-Raḥmāni r-Raḥīm",
        global: 1,
      },
      {
        n: 2,
        ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        fr: "Louange à Allah, Seigneur des mondes.",
        tr: "Al-ḥamdu li-Llāhi Rabbi l-ʿālamīn",
        global: 2,
      },
      {
        n: 3,
        ar: "الرَّحْمَٰنِ الرَّحِيمِ",
        fr: "Le Tout Miséricordieux, le Très Miséricordieux.",
        tr: "Ar-Raḥmāni r-Raḥīm",
        global: 3,
      },
      {
        n: 4,
        ar: "مَالِكِ يَوْمِ الدِّينِ",
        fr: "Maître du Jour de la rétribution.",
        tr: "Māliki yawmi d-dīn",
        global: 4,
      },
      {
        n: 5,
        ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        fr: "C’est Toi que nous adorons, c’est Toi dont nous implorons le secours.",
        tr: "Iyyāka naʿbudu wa iyyāka nastaʿīn",
        global: 5,
      },
      {
        n: 6,
        ar: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        fr: "Guide-nous dans le droit chemin.",
        tr: "Ihdinā ṣ-ṣirāṭa l-mustaqīm",
        global: 6,
      },
      {
        n: 7,
        ar: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        fr: "Le chemin de ceux que Tu as comblés de bienfaits, non pas de ceux qui ont encouru Ta colère, ni des égarés.",
        tr: "Ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wa lā ḍ-ḍāllīn",
        global: 7,
      },
    ],
  },
  {
    id: "asr",
    number: 103,
    nameAr: "الْعَصْر",
    nameFr: "Al-ʿAṣr",
    meaning: "Le Temps",
    ayahs: [
      {
        n: 1,
        ar: "وَالْعَصْرِ",
        fr: "Par le Temps.",
        tr: "Wa l-ʿaṣr",
        global: 6177,
      },
      {
        n: 2,
        ar: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ",
        fr: "L’homme est certes en perdition.",
        tr: "Inna l-insāna la-fī khusr",
        global: 6178,
      },
      {
        n: 3,
        ar: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
        fr: "Sauf ceux qui croient, font de bonnes œuvres, s’enjoignent la vérité et s’enjoignent l’endurance.",
        tr: "Illā lladhīna āmanū wa ʿamilū ṣ-ṣāliḥāti wa tawāṣaw bi-l-ḥaqqi wa tawāṣaw bi-ṣ-ṣabr",
        global: 6179,
      },
    ],
  },
  {
    id: "kawthar",
    number: 108,
    nameAr: "الْكَوْثَر",
    nameFr: "Al-Kawthar",
    meaning: "L’Abondance",
    ayahs: [
      {
        n: 1,
        ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
        fr: "Nous t’avons certes donné l’Abondance.",
        tr: "Innā aʿṭaynāka l-kawthar",
        global: 6205,
      },
      {
        n: 2,
        ar: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        fr: "Accomplis la ṣalāt pour ton Seigneur et sacrifie.",
        tr: "Fa-ṣalli li-rabbika wa nḥar",
        global: 6206,
      },
      {
        n: 3,
        ar: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
        fr: "Celui qui te hait sera bel et bien privé de postérité.",
        tr: "Inna shāniʾaka huwa l-abtar",
        global: 6207,
      },
    ],
  },
  {
    id: "kafirun",
    number: 109,
    nameAr: "الْكَافِرُون",
    nameFr: "Al-Kāfirūn",
    meaning: "Les Mécréants",
    ayahs: [
      {
        n: 1,
        ar: "قُلْ يَا أَيُّهَا الْكَافِرُونَ",
        fr: "Dis : « Ô vous les mécréants ! »",
        tr: "Qul yā ayyuhā l-kāfirūn",
        global: 6208,
      },
      {
        n: 2,
        ar: "لَا أَعْبُدُ مَا تَعْبُدُونَ",
        fr: "Je n’adore pas ce que vous adorez.",
        tr: "Lā aʿbudu mā taʿbudūn",
        global: 6209,
      },
      {
        n: 3,
        ar: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ",
        fr: "Et vous n’adorez pas ce que j’adore.",
        tr: "Wa lā antum ʿābidūna mā aʿbud",
        global: 6210,
      },
      {
        n: 4,
        ar: "وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ",
        fr: "Je n’ai pas adoré ce que vous avez adoré.",
        tr: "Wa lā anā ʿābidun mā ʿabattum",
        global: 6211,
      },
      {
        n: 5,
        ar: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ",
        fr: "Et vous n’adorez pas ce que j’adore.",
        tr: "Wa lā antum ʿābidūna mā aʿbud",
        global: 6212,
      },
      {
        n: 6,
        ar: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ",
        fr: "À vous votre religion, et à moi la mienne.",
        tr: "Lakum dīnukum wa liya dīn",
        global: 6213,
      },
    ],
  },
  {
    id: "nasr",
    number: 110,
    nameAr: "النَّصْر",
    nameFr: "An-Naṣr",
    meaning: "Le Secours",
    ayahs: [
      {
        n: 1,
        ar: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ",
        fr: "Lorsque vient le secours d’Allah ainsi que la victoire.",
        tr: "Idhā jāʾa naṣru Llāhi wa l-fatḥ",
        global: 6214,
      },
      {
        n: 2,
        ar: "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا",
        fr: "Et que tu vois les gens entrer en foule dans la religion d’Allah.",
        tr: "Wa raʾayta n-nāsa yadkhulūna fī dīni Llāhi afwājā",
        global: 6215,
      },
      {
        n: 3,
        ar: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا",
        fr: "Alors célèbre les louanges de ton Seigneur et implore Son pardon. Il est Celui qui accueille trop souvent le repentir.",
        tr: "Fa-sabbiḥ bi-ḥamdi rabbika wa staghfirlh innahu kāna tawwābā",
        global: 6216,
      },
    ],
  },
  {
    id: "ikhlas",
    number: 112,
    nameAr: "الْإِخْلَاص",
    nameFr: "Al-Ikhlāṣ",
    meaning: "Le Monothéisme pur",
    ayahs: [
      {
        n: 1,
        ar: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        fr: "Dis : « Il est Allah, Unique. »",
        tr: "Qul huwa Llāhu aḥad",
        global: 6222,
      },
      {
        n: 2,
        ar: "اللَّهُ الصَّمَدُ",
        fr: "Allah, le Seul à être imploré pour ce que nous désirons.",
        tr: "Allāhu ṣ-ṣamad",
        global: 6223,
      },
      {
        n: 3,
        ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        fr: "Il n’a pas engendré et n’a pas été engendré.",
        tr: "Lam yalid wa lam yūlad",
        global: 6224,
      },
      {
        n: 4,
        ar: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        fr: "Et nul n’est égal à Lui.",
        tr: "Wa lam yakun lahu kufuwan aḥad",
        global: 6225,
      },
    ],
  },
  {
    id: "falaq",
    number: 113,
    nameAr: "الْفَلَق",
    nameFr: "Al-Falaq",
    meaning: "L’Aube naissante",
    ayahs: [
      {
        n: 1,
        ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
        fr: "Dis : « Je cherche protection auprès du Seigneur de l’aube naissante. »",
        tr: "Qul aʿūdhu bi-rabbi l-falaq",
        global: 6226,
      },
      {
        n: 2,
        ar: "مِن شَرِّ مَا خَلَقَ",
        fr: "Contre le mal de ce qu’Il a créé.",
        tr: "Min sharri mā khalaq",
        global: 6227,
      },
      {
        n: 3,
        ar: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
        fr: "Contre le mal de l’obscurité quand elle s’approfondit.",
        tr: "Wa min sharri ghāsiqin idhā waqab",
        global: 6228,
      },
      {
        n: 4,
        ar: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
        fr: "Contre le mal de celles qui soufflent sur les nœuds.",
        tr: "Wa min sharri n-naffāthāti fī l-ʿuqad",
        global: 6229,
      },
      {
        n: 5,
        ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        fr: "Et contre le mal de l’envieux quand il envie.",
        tr: "Wa min sharri ḥāsidin idhā ḥasad",
        global: 6230,
      },
    ],
  },
  {
    id: "nas",
    number: 114,
    nameAr: "النَّاس",
    nameFr: "An-Nās",
    meaning: "Les Hommes",
    ayahs: [
      {
        n: 1,
        ar: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        fr: "Dis : « Je cherche protection auprès du Seigneur des hommes. »",
        tr: "Qul aʿūdhu bi-rabbi n-nās",
        global: 6231,
      },
      {
        n: 2,
        ar: "مَلِكِ النَّاسِ",
        fr: "Le Souverain des hommes.",
        tr: "Maliki n-nās",
        global: 6232,
      },
      {
        n: 3,
        ar: "إِلَٰهِ النَّاسِ",
        fr: "Dieu des hommes.",
        tr: "Ilāhi n-nās",
        global: 6233,
      },
      {
        n: 4,
        ar: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
        fr: "Contre le mal du mauvais conseiller, furtif.",
        tr: "Min sharri l-waswāsi l-khannās",
        global: 6234,
      },
      {
        n: 5,
        ar: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
        fr: "Qui souffle le mal dans les poitrines des hommes.",
        tr: "Alladhī yuwaswisu fī ṣudūri n-nās",
        global: 6235,
      },
      {
        n: 6,
        ar: "مِنَ الْجِنَّةِ وَالنَّاسِ",
        fr: "Qu’il soit un djinn ou un être humain.",
        tr: "Mina l-jinnati wa n-nās",
        global: 6236,
      },
    ],
  },
  {
    id: "qadr",
    number: 97,
    nameAr: "الْقَدْر",
    nameFr: "Al-Qadr",
    meaning: "La Destinée",
    ayahs: [
      {
        n: 1,
        ar: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ",
        fr: "Nous l’avons certes fait descendre pendant la nuit du Destin.",
        tr: "Innā anzalnāhu fī laylati l-qadr",
        global: 6126,
      },
      {
        n: 2,
        ar: "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ",
        fr: "Et qui te dira ce qu’est la nuit du Destin ?",
        tr: "Wa mā adrāka mā laylatu l-qadr",
        global: 6127,
      },
      {
        n: 3,
        ar: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ",
        fr: "La nuit du Destin est meilleure que mille mois.",
        tr: "Laylatu l-qadri khayrun min alfi shahr",
        global: 6128,
      },
      {
        n: 4,
        ar: "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ",
        fr: "Durant celle-ci descendent les anges ainsi que l’Esprit, par permission de leur Seigneur, pour tout ordre.",
        tr: "Tanazzalu l-malāʾikatu wa r-rūḥu fīhā bi-idhni rabbihim min kulli amr",
        global: 6129,
      },
      {
        n: 5,
        ar: "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ",
        fr: "Elle est paix et salut jusqu’à l’apparition de l’aube.",
        tr: "Salāmun hiya ḥattā maṭlaʿi l-fajr",
        global: 6130,
      },
    ],
  },
  {
    id: "fil",
    number: 105,
    nameAr: "الْفِيل",
    nameFr: "Al-Fīl",
    meaning: "L’Éléphant",
    ayahs: [
      {
        n: 1,
        ar: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ",
        fr: "N’as-tu pas vu comment ton Seigneur a agi avec les gens de l’Éléphant ?",
        tr: "A-lam tara kayfa faʿala rabbuka bi-aṣḥābi l-fīl",
        global: 6189,
      },
      {
        n: 2,
        ar: "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ",
        fr: "N’a-t-Il pas rendu leur ruse complètement vaine ?",
        tr: "A-lam yajʿal kaydahum fī taḍlīl",
        global: 6190,
      },
      {
        n: 3,
        ar: "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ",
        fr: "Et envoyé contre eux des oiseaux par volées.",
        tr: "Wa arsala ʿalayhim ṭayran abābīl",
        global: 6191,
      },
      {
        n: 4,
        ar: "تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ",
        fr: "Qui leur lançaient des pierres d’argile.",
        tr: "Tarmīhim bi-ḥijāratin min sijjīl",
        global: 6192,
      },
      {
        n: 5,
        ar: "فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ",
        fr: "Et Il les a rendus semblables à une paille mâchée.",
        tr: "Fa-jaʿalahum ka-ʿaṣfin maʾkūl",
        global: 6193,
      },
    ],
  },
];

export const SURAH_BY_ID = Object.fromEntries(SURAHS.map((s) => [s.id, s])) as Record<
  string,
  Surah
>;

export function getSurah(id: string): Surah | undefined {
  return SURAH_BY_ID[id];
}

export function getAyah(surahId: string, n: number) {
  return getSurah(surahId)?.ayahs.find((a) => a.n === n);
}

export function splitWords(ar: string): string[] {
  return ar.trim().split(/\s+/).filter(Boolean);
}
