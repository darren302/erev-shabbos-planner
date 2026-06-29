export type ParshaMetadata = {
  slug: string
  names: {
    english: string
    ashkenazi: string
    hebrew: string
  }
  torah: {
    bookEnglish: string
    bookHebrew: string
    start: string
    end: string
    fullRef: string
    totalPesukim?: number
  }
  haftarahDefault?: {
    fullRef: string
    totalPesukim?: number
    notes?: string
  }
  haftarahAlternates?: Array<{
    minhag: string
    fullRef: string
    totalPesukim?: number
    notes?: string
  }>
  summaryShort?: string
}

export const PARSHA_METADATA: ParshaMetadata[] = [
  // BERESHIT
  {
    slug: 'bereshit',
    names: { english: 'Bereishis', ashkenazi: 'Bereishis', hebrew: 'בְּרֵאשִׁית' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '1:1', end: '6:8', fullRef: 'Genesis 1:1–6:8', totalPesukim: 146 },
    haftarahDefault: { fullRef: 'Isaiah 42:5–43:10', totalPesukim: 27 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Isaiah 42:5–21' }],
    summaryShort: `Creation of the world; Adam and Eve; Cain and Abel; generations to Noah.`,
  },
  {
    slug: 'noach',
    names: { english: 'Noach', ashkenazi: 'Noach', hebrew: 'נֹחַ' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '6:9', end: '11:32', fullRef: 'Genesis 6:9–11:32', totalPesukim: 153 },
    haftarahDefault: { fullRef: 'Isaiah 54:1–55:5', totalPesukim: 26 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Isaiah 54:1–10' }],
    summaryShort: `The Flood; Noah"s ark; rainbow covenant; Tower of Babel.`,
  },
  {
    slug: 'lech-lecha',
    names: { english: 'Lech Lecha', ashkenazi: 'Lech Lecha', hebrew: 'לֶךְ-לְךָ' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '12:1', end: '17:27', fullRef: 'Genesis 12:1–17:27', totalPesukim: 126 },
    haftarahDefault: { fullRef: 'Isaiah 40:27–41:16', totalPesukim: 21 },
    summaryShort: `Avram"s call; journey to Canaan; covenant with Hashem; circumcision.`,
  },
  {
    slug: 'vayera',
    names: { english: 'Vayeira', ashkenazi: 'Vayeiro', hebrew: 'וַיֵּרָא' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '18:1', end: '22:24', fullRef: 'Genesis 18:1–22:24', totalPesukim: 147 },
    haftarahDefault: { fullRef: 'II Kings 4:1–37', totalPesukim: 37 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'II Kings 4:1–23' }],
    summaryShort: `Angels visit Avraham; Sodom destroyed; birth of Yitzchak; Akeidah.`,
  },
  {
    slug: 'chayei-sara',
    names: { english: 'Chayei Sara', ashkenazi: 'Chayei Soro', hebrew: 'חַיֵּי שָׂרָה' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '23:1', end: '25:18', fullRef: 'Genesis 23:1–25:18', totalPesukim: 105 },
    haftarahDefault: { fullRef: 'I Kings 1:1–31', totalPesukim: 31 },
    summaryShort: `Sarah"s death; Rivka chosen as wife for Yitzchak; Avraham's descendants.`,
  },
  {
    slug: 'toldot',
    names: { english: 'Toldos', ashkenazi: 'Toldos', hebrew: 'תּוֹלְדֹת' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '25:19', end: '28:9', fullRef: 'Genesis 25:19–28:9', totalPesukim: 106 },
    haftarahDefault: { fullRef: 'Malachi 1:1–2:7', totalPesukim: 24 },
    summaryShort: `Birth of Esav and Yaakov; sale of the birthright; Yitzchak"s blessings.`,
  },
  {
    slug: 'vayetzei',
    names: { english: 'Vayeitzei', ashkenazi: 'Vayeitzei', hebrew: 'וַיֵּצֵא' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '28:10', end: '32:3', fullRef: 'Genesis 28:10–32:3', totalPesukim: 148 },
    haftarahDefault: { fullRef: 'Hosea 12:13–14:10', totalPesukim: 21 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Hosea 11:7–12:12' }],
    summaryShort: `Yaakov"s dream; years with Lavan; marriage to Leah and Rachel; return home.`,
  },
  {
    slug: 'vayishlach',
    names: { english: 'Vayishlach', ashkenazi: 'Vayishlach', hebrew: 'וַיִּשְׁלַח' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '32:4', end: '36:43', fullRef: 'Genesis 32:4–36:43', totalPesukim: 154 },
    haftarahDefault: { fullRef: 'Hosea 11:7–12:12', totalPesukim: 12 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Obadiah 1:1–21' }],
    summaryShort: `Yaakov wrestles the angel; reunion with Esav; Dina; death of Rachel.`,
  },
  {
    slug: 'vayeshev',
    names: { english: 'Vayeishev', ashkenazi: 'Vayeishev', hebrew: 'וַיֵּשֶׁב' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '37:1', end: '40:23', fullRef: 'Genesis 37:1–40:23', totalPesukim: 112 },
    haftarahDefault: { fullRef: 'Amos 2:6–3:8', totalPesukim: 17 },
    summaryShort: `Yosef sold into Egypt; Yehudah and Tamar; Yosef in prison.`,
  },
  {
    slug: 'miketz',
    names: { english: 'Mikeitz', ashkenazi: 'Mikeitz', hebrew: 'מִקֵּץ' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '41:1', end: '44:17', fullRef: 'Genesis 41:1–44:17', totalPesukim: 146 },
    haftarahDefault: { fullRef: 'I Kings 3:15–4:1', totalPesukim: 23 },
    summaryShort: `Pharaoh"s dreams; Yosef appointed viceroy; brothers come to Egypt.`,
  },
  {
    slug: 'vayigash',
    names: { english: 'Vayigash', ashkenazi: 'Vayigash', hebrew: 'וַיִּגַּשׁ' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '44:18', end: '47:27', fullRef: 'Genesis 44:18–47:27', totalPesukim: 106 },
    haftarahDefault: { fullRef: 'Ezekiel 37:15–28', totalPesukim: 14 },
    summaryShort: `Yehudah pleads; Yosef reveals himself; Yaakov comes to Egypt.`,
  },
  {
    slug: 'vayechi',
    names: { english: 'Vayechi', ashkenazi: 'Vayechi', hebrew: 'וַיְחִי' },
    torah: { bookEnglish: 'Genesis', bookHebrew: 'בְּרֵאשִׁית', start: '47:28', end: '50:26', fullRef: 'Genesis 47:28–50:26', totalPesukim: 85 },
    haftarahDefault: { fullRef: 'I Kings 2:1–12', totalPesukim: 12 },
    summaryShort: `Yaakov blesses his sons; death of Yaakov and Yosef.`,
  },
  // SHEMOT
  {
    slug: 'shemot',
    names: { english: 'Shemos', ashkenazi: 'Shemos', hebrew: 'שְׁמוֹת' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '1:1', end: '6:1', fullRef: 'Exodus 1:1–6:1', totalPesukim: 124 },
    haftarahDefault: { fullRef: 'Isaiah 27:6–28:13, 29:22–23', totalPesukim: 19 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Jeremiah 1:1–2:3' }],
    summaryShort: `Birth of Moshe; burning bush; mission to Pharaoh; first plagues.`,
  },
  {
    slug: 'vaera',
    names: { english: "Va'era", ashkenazi: "Vo'eiro", hebrew: 'וָאֵרָא' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '6:2', end: '9:35', fullRef: 'Exodus 6:2–9:35', totalPesukim: 121 },
    haftarahDefault: { fullRef: 'Ezekiel 28:25–29:21', totalPesukim: 23 },
    summaryShort: `Seven plagues: blood, frogs, lice, wild beasts, pestilence, boils, hail.`,
  },
  {
    slug: 'bo',
    names: { english: 'Bo', ashkenazi: 'Bo', hebrew: 'בֹּא' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '10:1', end: '13:16', fullRef: 'Exodus 10:1–13:16', totalPesukim: 105 },
    haftarahDefault: { fullRef: 'Jeremiah 46:13–28', totalPesukim: 16 },
    summaryShort: `Locusts, darkness, death of firstborn; Exodus from Egypt; Pesach.`,
  },
  {
    slug: 'beshalach',
    names: { english: 'Beshalach', ashkenazi: 'Beshalach', hebrew: 'בְּשַׁלַּח' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '13:17', end: '17:16', fullRef: 'Exodus 13:17–17:16', totalPesukim: 116 },
    haftarahDefault: { fullRef: 'Judges 4:4–5:31', totalPesukim: 52 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Judges 5:1–31' }],
    summaryShort: `Splitting of the sea; Shirat HaYam; manna; Amalek.`,
  },
  {
    slug: 'yitro',
    names: { english: 'Yisro', ashkenazi: 'Yisro', hebrew: 'יִתְרוֹ' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '18:1', end: '20:23', fullRef: 'Exodus 18:1–20:23', totalPesukim: 72 },
    haftarahDefault: { fullRef: 'Isaiah 6:1–7:6, 9:5–6', totalPesukim: 14 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Isaiah 6:1–13' }],
    summaryShort: `Yitro joins the camp; Ten Commandments; judicial system.`,
  },
  {
    slug: 'mishpatim',
    names: { english: 'Mishpatim', ashkenazi: 'Mishpotim', hebrew: 'מִשְׁפָּטִים' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '21:1', end: '24:18', fullRef: 'Exodus 21:1–24:18', totalPesukim: 118 },
    haftarahDefault: { fullRef: 'Jeremiah 34:8–22, 33:25–26', totalPesukim: 17 },
    summaryShort: `Civil and criminal laws; Shabbos; the Three Festivals; acceptance of Torah.`,
  },
  {
    slug: 'terumah',
    names: { english: 'Terumah', ashkenazi: 'Terumoh', hebrew: 'תְּרוּמָה' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '25:1', end: '27:19', fullRef: 'Exodus 25:1–27:19', totalPesukim: 96 },
    haftarahDefault: { fullRef: 'I Kings 5:26–6:13', totalPesukim: 20 },
    summaryShort: `Donations for the Mishkan; blueprints for the Ark, Menorah, and Tabernacle.`,
  },
  {
    slug: 'tetzaveh',
    names: { english: 'Tetzaveh', ashkenazi: 'Tetzaveh', hebrew: 'תְּצַוֶּה' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '27:20', end: '30:10', fullRef: 'Exodus 27:20–30:10', totalPesukim: 101 },
    haftarahDefault: { fullRef: 'Ezekiel 43:10–27', totalPesukim: 18 },
    summaryShort: `Priestly garments; inauguration of Aharon and his sons; Altar of incense.`,
  },
  {
    slug: 'ki-tisa',
    names: { english: 'Ki Sisa', ashkenazi: 'Ki Siso', hebrew: 'כִּי תִשָּׂא' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '30:11', end: '34:35', fullRef: 'Exodus 30:11–34:35', totalPesukim: 139 },
    haftarahDefault: { fullRef: 'I Kings 18:1–39', totalPesukim: 39 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'I Kings 18:20–39' }],
    summaryShort: `Census; Golden Calf; Moshe"s intercession; second tablets; Moshe's radiance.`,
  },
  {
    slug: 'vayakhel',
    names: { english: 'Vayakhel', ashkenazi: 'Vayakheil', hebrew: 'וַיַּקְהֵל' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '35:1', end: '38:20', fullRef: 'Exodus 35:1–38:20', totalPesukim: 122 },
    haftarahDefault: { fullRef: 'I Kings 7:13–26', totalPesukim: 14 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'I Kings 7:40–50' }],
    summaryShort: `Shabbos commandment; donations and construction of the Mishkan.`,
  },
  {
    slug: 'pekudei',
    names: { english: 'Pekudei', ashkenazi: 'Pekudei', hebrew: 'פְקוּדֵי' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '38:21', end: '40:38', fullRef: 'Exodus 38:21–40:38', totalPesukim: 92 },
    haftarahDefault: { fullRef: 'I Kings 7:51–8:21', totalPesukim: 22 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'I Kings 7:40–50' }],
    summaryShort: `Accounting of Mishkan materials; erection of the Tabernacle; Divine Presence descends.`,
  },
  {
    slug: 'vayakhel-pekudei',
    names: { english: 'Vayakhel-Pekudei', ashkenazi: 'Vayakheil-Pekudei', hebrew: 'וַיַּקְהֵל-פְקוּדֵי' },
    torah: { bookEnglish: 'Exodus', bookHebrew: 'שְׁמוֹת', start: '35:1', end: '40:38', fullRef: 'Exodus 35:1–40:38' },
    haftarahDefault: { fullRef: 'I Kings 7:40–50', notes: 'Combined reading haftarah' },
    summaryShort: `Combined: Construction and completion of the Mishkan.`,
  },
  // VAYIKRA
  {
    slug: 'vayikra',
    names: { english: 'Vayikra', ashkenazi: 'Vayikro', hebrew: 'וַיִּקְרָא' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '1:1', end: '5:26', fullRef: 'Leviticus 1:1–5:26', totalPesukim: 111 },
    haftarahDefault: { fullRef: 'Isaiah 43:21–44:23', totalPesukim: 26 },
    summaryShort: `Laws of burnt, meal, peace, sin, and guilt offerings.`,
  },
  {
    slug: 'tzav',
    names: { english: 'Tzav', ashkenazi: 'Tzav', hebrew: 'צַו' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '6:1', end: '8:36', fullRef: 'Leviticus 6:1–8:36', totalPesukim: 96 },
    haftarahDefault: { fullRef: 'Jeremiah 7:21–8:3, 9:22–23', totalPesukim: 14 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Malachi 3:4–24' }],
    summaryShort: `Priestly duties for the various offerings; ordination of Aharon.`,
  },
  {
    slug: 'shemini',
    names: { english: 'Shemini', ashkenazi: 'Shemini', hebrew: 'שְּׁמִינִי' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '9:1', end: '11:47', fullRef: 'Leviticus 9:1–11:47', totalPesukim: 91 },
    haftarahDefault: { fullRef: 'II Samuel 6:1–7:17', totalPesukim: 53 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'II Samuel 6:1–19' }],
    summaryShort: `Inauguration of the Mishkan; death of Nadav and Avihu; laws of kashrut.`,
  },
  {
    slug: 'tazria',
    names: { english: 'Tazria', ashkenazi: 'Tazria', hebrew: 'תַזְרִיעַ' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '12:1', end: '13:59', fullRef: 'Leviticus 12:1–13:59', totalPesukim: 67 },
    haftarahDefault: { fullRef: 'II Kings 4:42–5:19', totalPesukim: 33 },
    summaryShort: `Purity after childbirth; laws of tzara"at (skin afflictions).`,
  },
  {
    slug: 'metzora',
    names: { english: 'Metzora', ashkenazi: 'Metzora', hebrew: 'מְּצֹרָע' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '14:1', end: '15:33', fullRef: 'Leviticus 14:1–15:33', totalPesukim: 90 },
    haftarahDefault: { fullRef: 'II Kings 7:3–20', totalPesukim: 18 },
    summaryShort: `Purification from tzara"at; afflictions on homes; laws of bodily impurity.`,
  },
  {
    slug: 'tazria-metzora',
    names: { english: 'Tazria-Metzora', ashkenazi: 'Tazria-Metzora', hebrew: 'תַזְרִיעַ-מְּצֹרָע' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '12:1', end: '15:33', fullRef: 'Leviticus 12:1–15:33' },
    haftarahDefault: { fullRef: 'II Kings 7:3–20', notes: 'Combined reading haftarah' },
    summaryShort: `Combined: Purity laws and tzara"at purification.`,
  },
  {
    slug: 'acharei-mot',
    names: { english: 'Acharei Mos', ashkenazi: 'Acharei Mos', hebrew: 'אַחֲרֵי מוֹת' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '16:1', end: '18:30', fullRef: 'Leviticus 16:1–18:30', totalPesukim: 80 },
    haftarahDefault: { fullRef: 'Ezekiel 22:1–19', totalPesukim: 19 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Amos 9:7–15' }],
    summaryShort: `Yom Kippur service; prohibition of blood; forbidden relationships.`,
  },
  {
    slug: 'kedoshim',
    names: { english: 'Kedoshim', ashkenazi: 'Kedoshim', hebrew: 'קְדֹשִׁים' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '19:1', end: '20:27', fullRef: 'Leviticus 19:1–20:27', totalPesukim: 64 },
    haftarahDefault: { fullRef: 'Amos 9:7–15', totalPesukim: 9 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Ezekiel 20:2–20' }],
    summaryShort: `You shall be holy" — ethical and ritual laws; love your neighbor.`,
  },
  {
    slug: 'acharei-mot-kedoshim',
    names: { english: 'Acharei Mos-Kedoshim', ashkenazi: 'Acharei Mos-Kedoshim', hebrew: 'אַחֲרֵי מוֹת-קְדֹשִׁים' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '16:1', end: '20:27', fullRef: 'Leviticus 16:1–20:27' },
    haftarahDefault: { fullRef: 'Amos 9:7–15', notes: 'Combined reading haftarah' },
    summaryShort: `Combined: Yom Kippur, forbidden relations, and holiness laws.`,
  },
  {
    slug: 'emor',
    names: { english: 'Emor', ashkenazi: 'Emor', hebrew: 'אֱמֹר' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '21:1', end: '24:23', fullRef: 'Leviticus 21:1–24:23', totalPesukim: 124 },
    haftarahDefault: { fullRef: 'Ezekiel 44:15–31', totalPesukim: 17 },
    summaryShort: `Laws for kohanim; Yom Tov calendar; Shabbos; blasphemy laws.`,
  },
  {
    slug: 'behar',
    names: { english: 'Behar', ashkenazi: 'Behar', hebrew: 'בְּהַר' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '25:1', end: '26:2', fullRef: 'Leviticus 25:1–26:2', totalPesukim: 57 },
    haftarahDefault: { fullRef: 'Jeremiah 32:6–27', totalPesukim: 22 },
    summaryShort: `Shemitah and Yovel; laws of property and servitude.`,
  },
  {
    slug: 'bechukotai',
    names: { english: 'Bechukosai', ashkenazi: 'Bechukosai', hebrew: 'בְּחֻקֹּתַי' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '26:3', end: '27:34', fullRef: 'Leviticus 26:3–27:34', totalPesukim: 78 },
    haftarahDefault: { fullRef: 'Jeremiah 16:19–17:14', totalPesukim: 14 },
    summaryShort: `Blessings for obedience; curses for disobedience; vows and valuations.`,
  },
  {
    slug: 'behar-bechukotai',
    names: { english: 'Behar-Bechukosai', ashkenazi: 'Behar-Bechukosai', hebrew: 'בְּהַר-בְּחֻקֹּתַי' },
    torah: { bookEnglish: 'Leviticus', bookHebrew: 'וַיִּקְרָא', start: '25:1', end: '27:34', fullRef: 'Leviticus 25:1–27:34' },
    haftarahDefault: { fullRef: 'Jeremiah 16:19–17:14', notes: 'Combined reading haftarah' },
    summaryShort: `Combined: Shemitah, Yovel, blessings, and curses.`,
  },
  // BAMIDBAR
  {
    slug: 'bamidbar',
    names: { english: 'Bamidbar', ashkenazi: 'Bamidbar', hebrew: 'בְּמִדְבַּר' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '1:1', end: '4:20', fullRef: 'Numbers 1:1–4:20', totalPesukim: 159 },
    haftarahDefault: { fullRef: 'Hosea 2:1–22', totalPesukim: 22 },
    summaryShort: `Census of Israel; camp arrangement; duties of the Levites.`,
  },
  {
    slug: 'naso',
    names: { english: 'Naso', ashkenazi: 'Nasso', hebrew: 'נָשֹׂא' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '4:21', end: '7:89', fullRef: 'Numbers 4:21–7:89', totalPesukim: 176 },
    haftarahDefault: { fullRef: 'Judges 13:2–25', totalPesukim: 24 },
    summaryShort: `Levite duties; Sotah; Nazir; Priestly Blessing; tribal offerings.`,
  },
  {
    slug: 'behaalotcha',
    names: { english: "Beha'aloscha", ashkenazi: "Beha'aloscha", hebrew: 'בְּהַעֲלֹתְךָ' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '8:1', end: '12:16', fullRef: 'Numbers 8:1–12:16', totalPesukim: 136 },
    haftarahDefault: { fullRef: 'Zechariah 2:14–4:7', totalPesukim: 21 },
    summaryShort: `Lighting the Menorah; Pesach Sheni; trumpets; quail; Miriam"s sin.`,
  },
  {
    slug: 'shelach',
    names: { english: "Shelach", ashkenazi: "Shelach", hebrew: 'שְׁלַח' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '13:1', end: '15:41', fullRef: 'Numbers 13:1–15:41', totalPesukim: 119 },
    haftarahDefault: { fullRef: 'Joshua 2:1–24', totalPesukim: 24 },
    summaryShort: `Spies; 40-year decree; additional offerings; tzitzit.`,
  },
  {
    slug: 'korach',
    names: { english: 'Korach', ashkenazi: 'Korach', hebrew: 'קֹרַח' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '16:1', end: '18:32', fullRef: 'Numbers 16:1–18:32', totalPesukim: 95 },
    haftarahDefault: { fullRef: 'I Samuel 11:14–12:22', totalPesukim: 35 },
    summaryShort: `Korach"s rebellion; earth swallows rebels; Aharon's rod blossoms.`,
  },
  {
    slug: 'chukat',
    names: { english: 'Chukas', ashkenazi: 'Chukas', hebrew: 'חֻקַּת' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '19:1', end: '22:1', fullRef: 'Numbers 19:1–22:1', totalPesukim: 87 },
    haftarahDefault: { fullRef: 'Judges 11:1–33', totalPesukim: 33 },
    summaryShort: `Red heifer; death of Miriam; Moshe strikes the rock; Aharon dies.`,
  },
  {
    slug: 'balak',
    names: { english: 'Balak', ashkenazi: 'Bolok', hebrew: 'בָּלָק' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '22:2', end: '25:9', fullRef: 'Numbers 22:2–25:9', totalPesukim: 104 },
    haftarahDefault: { fullRef: 'Micah 5:6–6:8', totalPesukim: 19 },
    summaryShort: `Balak hires Bilam; talking donkey; blessings instead of curses.`,
  },
  {
    slug: 'chukat-balak',
    names: { english: 'Chukas-Balak', ashkenazi: 'Chukas-Bolok', hebrew: 'חֻקַּת-בָּלָק' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '19:1', end: '25:9', fullRef: 'Numbers 19:1–25:9' },
    haftarahDefault: { fullRef: 'Micah 5:6–6:8', notes: 'Combined reading haftarah' },
    summaryShort: `Combined: Red heifer, Moshe strikes the rock, Bilam"s blessings.`,
  },
  {
    slug: 'pinchas',
    names: { english: 'Pinchas', ashkenazi: 'Pinchos', hebrew: 'פִּינְחָס' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '25:10', end: '30:1', fullRef: 'Numbers 25:10–30:1', totalPesukim: 168 },
    haftarahDefault: { fullRef: 'I Kings 18:46–19:21', totalPesukim: 22 },
    summaryShort: `Pinchas rewarded; second census; Bnos Tzelofchad; Yehoshua appointed; festival offerings.`,
  },
  {
    slug: 'matot',
    names: { english: 'Matos', ashkenazi: 'Matos', hebrew: 'מַּטּוֹת' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '30:2', end: '32:42', fullRef: 'Numbers 30:2–32:42', totalPesukim: 112 },
    haftarahDefault: { fullRef: 'Jeremiah 1:1–2:3', totalPesukim: 23 },
    summaryShort: `Laws of vows; war with Midian; settling Transjordan.`,
  },
  {
    slug: 'masei',
    names: { english: "Mas'ei", ashkenazi: "Masei", hebrew: 'מַסְעֵי' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '33:1', end: '36:13', fullRef: 'Numbers 33:1–36:13', totalPesukim: 132 },
    haftarahDefault: { fullRef: 'Jeremiah 2:4–28, 3:4', totalPesukim: 28 },
    haftarahAlternates: [{ minhag: 'Sefard', fullRef: 'Jeremiah 2:4–28, 4:1–2' }],
    summaryShort: `Forty-two journeys; Canaan boundaries; cities of refuge; women"s inheritance.`,
  },
  {
    slug: 'matot-masei',
    names: { english: 'Matos-Masei', ashkenazi: 'Matos-Masei', hebrew: 'מַּטּוֹת-מַסְעֵי' },
    torah: { bookEnglish: 'Numbers', bookHebrew: 'בְּמִדְבַּר', start: '30:2', end: '36:13', fullRef: 'Numbers 30:2–36:13' },
    haftarahDefault: { fullRef: 'Jeremiah 2:4–28, 3:4', notes: 'Combined reading haftarah' },
    summaryShort: `Combined: Vows, war, journeys, and boundaries of Canaan.`,
  },
  // DEVARIM
  {
    slug: 'devarim',
    names: { english: 'Devarim', ashkenazi: 'Devorim', hebrew: 'דְּבָרִים' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '1:1', end: '3:22', fullRef: 'Deuteronomy 1:1–3:22', totalPesukim: 105 },
    haftarahDefault: { fullRef: 'Isaiah 1:1–27', totalPesukim: 27, notes: 'Read on Shabbos Chazon before Tisha BAv' },
    summaryShort: `Moshe"s farewell: retelling the desert journey and spy episode.`,
  },
  {
    slug: 'vaetchanan',
    names: { english: "Va'eschanan", ashkenazi: "Va'eschanan", hebrew: 'וָאֶתְחַנַּן' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '3:23', end: '7:11', fullRef: 'Deuteronomy 3:23–7:11', totalPesukim: 122 },
    haftarahDefault: { fullRef: 'Isaiah 40:1–26', totalPesukim: 26, notes: 'Shabbos Nachamu, first of the Seven Haftaros of Consolation' },
    summaryShort: `Moshe"s plea; Ten Commandments repeated; Shema; Ahavah; covenant.`,
  },
  {
    slug: 'eikev',
    names: { english: 'Eikev', ashkenazi: 'Eikev', hebrew: 'עֵקֶב' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '7:12', end: '11:25', fullRef: 'Deuteronomy 7:12–11:25', totalPesukim: 111 },
    haftarahDefault: { fullRef: 'Isaiah 49:14–51:3', totalPesukim: 23 },
    summaryShort: `Rewards for obedience; Birkat HaMazon; the 40 years in the desert.`,
  },
  {
    slug: 'reeh',
    names: { english: "Re'eh", ashkenazi: "Re'eh", hebrew: 'רְאֵה' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '11:26', end: '16:17', fullRef: 'Deuteronomy 11:26–16:17', totalPesukim: 126 },
    haftarahDefault: { fullRef: 'Isaiah 54:11–55:5', totalPesukim: 12 },
    summaryShort: `Blessing and curse; laws of kashrut, tithes, shemitah, the Festivals.`,
  },
  {
    slug: 'shoftim',
    names: { english: 'Shoftim', ashkenazi: 'Shoftim', hebrew: 'שֹׁפְטִים' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '16:18', end: '21:9', fullRef: 'Deuteronomy 16:18–21:9', totalPesukim: 97 },
    haftarahDefault: { fullRef: 'Isaiah 51:12–52:12', totalPesukim: 23 },
    summaryShort: `Judges, kings, prophets; cities of refuge; laws of war.`,
  },
  {
    slug: 'ki-teitzei',
    names: { english: 'Ki Seitzei', ashkenazi: 'Ki Seitzei', hebrew: 'כִּי-תֵצֵא' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '21:10', end: '25:19', fullRef: 'Deuteronomy 21:10–25:19', totalPesukim: 110 },
    haftarahDefault: { fullRef: 'Isaiah 54:1–10', totalPesukim: 10 },
    summaryShort: `74 mitzvos: captive woman, wayward son, returning lost objects, Amalek.`,
  },
  {
    slug: 'ki-tavo',
    names: { english: 'Ki Savo', ashkenazi: 'Ki Savo', hebrew: 'כִּי-תָבוֹא' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '26:1', end: '29:8', fullRef: 'Deuteronomy 26:1–29:8', totalPesukim: 122 },
    haftarahDefault: { fullRef: 'Isaiah 60:1–22', totalPesukim: 22 },
    summaryShort: `First fruits; blessings at Gerizim; Tochacha curses; covenant renewed.`,
  },
  {
    slug: 'nitzavim',
    names: { english: 'Nitzavim', ashkenazi: 'Nitzavim', hebrew: 'נִצָּבִים' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '29:9', end: '30:20', fullRef: 'Deuteronomy 29:9–30:20', totalPesukim: 40 },
    haftarahDefault: { fullRef: 'Isaiah 61:10–63:9', totalPesukim: 23 },
    summaryShort: `All Israel stands before Hashem; the covenant; teshuvah and return.`,
  },
  {
    slug: 'vayelech',
    names: { english: 'Vayeilech', ashkenazi: 'Vayeilech', hebrew: 'וַיֵּלֶךְ' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '31:1', end: '31:30', fullRef: 'Deuteronomy 31:1–30', totalPesukim: 30 },
    haftarahDefault: { fullRef: 'Isaiah 55:6–56:8', totalPesukim: 14 },
    summaryShort: `Moshe transfers leadership to Yehoshua; writing the Torah; Hakhel.`,
  },
  {
    slug: 'nitzavim-vayelech',
    names: { english: 'Nitzavim-Vayeilech', ashkenazi: 'Nitzavim-Vayeilech', hebrew: 'נִצָּבִים-וַיֵּלֶךְ' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '29:9', end: '31:30', fullRef: 'Deuteronomy 29:9–31:30' },
    haftarahDefault: { fullRef: 'Isaiah 61:10–63:9', notes: 'Combined reading haftarah' },
    summaryShort: `Combined: The covenant and Moshe"s farewell.`,
  },
  {
    slug: 'haazinu',
    names: { english: 'Haazinu', ashkenazi: 'Haazinu', hebrew: 'הַאֲזִינוּ' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '32:1', end: '32:52', fullRef: 'Deuteronomy 32:1–52', totalPesukim: 52 },
    haftarahDefault: { fullRef: 'II Samuel 22:1–51', totalPesukim: 51 },
    summaryShort: `Moshe"s song: a poetic testimony of Israel's history and future.`,
  },
  {
    slug: 'vezot-haberachah',
    names: { english: "V'zos HaBrachah", ashkenazi: "V'zos HaBrocho", hebrew: 'וְזֹאת הַבְּרָכָה' },
    torah: { bookEnglish: 'Deuteronomy', bookHebrew: 'דְּבָרִים', start: '33:1', end: '34:12', fullRef: 'Deuteronomy 33:1–34:12', totalPesukim: 41 },
    haftarahDefault: { fullRef: 'Joshua 1:1–18', totalPesukim: 18, notes: 'Read on Simchat Torah' },
    summaryShort: `Moshe blesses the tribes; death of Moshe; Yehoshua leads Israel.`,
  },
]

export function findParshaBySlug(slug: string): ParshaMetadata | undefined {
  return PARSHA_METADATA.find(p => p.slug === slug)
}

// Match Hebcal parsha name to our slug
export function matchParshaByName(name: string): ParshaMetadata | undefined {
  const normalized = name.toLowerCase().replace(/[^a-z\s-]/g, '').trim()
  return PARSHA_METADATA.find(p => {
    const en = p.names.english.toLowerCase().replace(/[^a-z\s-]/g, '')
    const ash = p.names.ashkenazi.toLowerCase().replace(/[^a-z\s-]/g, '')
    const sl = p.slug.replace(/-/g, ' ')
    return en === normalized || ash === normalized || sl === normalized ||
      en.replace(/\s+/g, '') === normalized.replace(/\s+/g, '') ||
      ash.replace(/\s+/g, '') === normalized.replace(/\s+/g, '')
  })
}
