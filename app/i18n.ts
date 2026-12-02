"use client";

import { useEffect, useState } from "react";

export type Lang = "zh" | "en" | "fr" | "it" | "es" | "de" | "ru" | "ja" | "ko";

export const LANG_OPTIONS: ReadonlyArray<{ code: Lang; label: string }> = [
  { code: "zh", label: "简体中文" },
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "it", label: "Italiano" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "ru", label: "Русский" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
];

const SUPPORTED: ReadonlyArray<Lang> = ["zh", "en", "fr", "it", "es", "de", "ru", "ja", "ko"];
const STORAGE_KEY = "aerowisp-language";
const EVENT_NAME = "aerowisp-lang-change";

export function normalizeLang(raw: string | null | undefined): Lang | null {
  if (!raw) return null;
  const s = raw.trim().toLowerCase();
  if ((SUPPORTED as ReadonlyArray<string>).includes(s)) return s as Lang;
  for (const code of SUPPORTED) {
    if (s.startsWith(code)) return code;
  }
  return null;
}

export function resolveInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const params = new URLSearchParams(window.location.search);
    const q = normalizeLang(params.get("lang"));
    if (q) return q;
    const saved = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // ignore storage errors
  }
  return normalizeLang(navigator.language || "en") || "en";
}

export function applyAeroWispLang(lang: Lang, updateUrl = true) {
  if (typeof document === "undefined") return;
  const blockMode = lang === "zh" ? "zh" : "en";
  document.documentElement.dataset.language = blockMode;
  document.documentElement.dataset.uiLanguage = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // optional
  }
  if (updateUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());
  }
  window.dispatchEvent(new CustomEvent<Lang>(EVENT_NAME, { detail: lang }));
}

export function useAeroWispLang(): [Lang, (next: Lang) => void] {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const initial = resolveInitialLang();
    applyAeroWispLang(initial, false);
    const timer = window.setTimeout(() => setLang(initial), 0);
    const onChange = (e: Event) => {
      const custom = e as CustomEvent<Lang>;
      if (custom.detail) setLang(custom.detail);
    };
    window.addEventListener(EVENT_NAME, onChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(EVENT_NAME, onChange);
    };
  }, []);

  const update = (next: Lang) => {
    setLang(next);
    applyAeroWispLang(next, true);
  };

  return [lang, update];
}

export interface AeroWispCopy {
  skip: string;
  navFeatures: string;
  navSupport: string;
  navPrivacy: string;
  footRights: string;
  footSupport: string;
  footPrivacy: string;
  footTerms: string;
  footLicenses: string;
  heroEyebrow: string;
  heroH1a: string;
  heroH1b: string;
  heroLede: string;
  heroCta1: string;
  heroCta2: string;
  heroAvail: string;
  stmtEyebrow: string;
  stmtH2: string;
  stmtP: string;
  featEyebrow: string;
  featH2: string;
  featSub: string;
  features: ReadonlyArray<{ n: string; title: string; body: string }>;
  srcEyebrow: string;
  srcH2: string;
  srcP: string;
  srcLink: string;
  trustEyebrow: string;
  trustH2: string;
  trustP: string;
  trustLink: string;
  card1: string;
  card2: string;
  card3: string;
  docNotice: string;
}

export const COPY: Record<Lang, AeroWispCopy> = {
  en: {
    skip: "Skip to content",
    navFeatures: "Features",
    navSupport: "Support",
    navPrivacy: "Privacy",
    footRights: "All rights reserved.",
    footSupport: "Support",
    footPrivacy: "Privacy",
    footTerms: "Terms",
    footLicenses: "Data & licenses",
    heroEyebrow: "An instrument for the living sky",
    heroH1a: "See the sky",
    heroH1b: "as it moves.",
    heroLede: "A Glass Avionics live-airspace instrument, AR plane finder, and ambient display for iPhone and iPad. Watch real aircraft overhead, follow flights in 3D Apple Maps, export 6-second Sky Reels, or switch to a clearly labeled demo anytime.",
    heroCta1: "Explore AeroWisp",
    heroCta2: "Privacy by design",
    heroAvail: "Live when you choose it · synthetic demo when you choose it",
    stmtEyebrow: "Not a control tower",
    stmtH2: "A quieter way to notice the airspace around you.",
    stmtP: "AeroWisp is for curiosity, atmosphere, and observation. It is not a navigation, air-traffic-control, or safety-decision tool.",
    featEyebrow: "One sky, nine ways to see it",
    featH2: "Built for the long look.",
    featSub: "From lifting your phone toward an overhead jet to running a StandBy desk radar or exporting a 6-second vertical flight reel, AeroWisp keeps every signal legible.",
    features: [
      { n: "01", title: "Glass Avionics Radar", body: "Track nearby airspace on an optimized low-power Canvas instrument with instant airline and aircraft-model decoding, range rings, and honest source status." },
      { n: "02", title: "Worth Watching Now", body: "Automatically surface overhead flyovers, nearby widebodies, climbs, and approaches—so anyone can spot a memorable aircraft in seconds." },
      { n: "03", title: "AR Sky Finder & Polaroid", body: "Lift your phone toward the sky with live camera or interactive Star Dome HUD, curvature-corrected elevation angles, and 3:4 Sky Polaroid keepsakes." },
      { n: "04", title: "3D Apple Map Follow", body: "Follow an observed flight across realistic 3D terrain, hybrid, or standard Apple Maps—including Mainland China coordinate alignment." },
      { n: "05", title: "6s Sky Reel & Sky Atlas", body: "Export 1080×1920 vertical 9:16 flight-trail videos (MP4) or boarding-pass Sky Cards, and build your on-device Sky Atlas collection." },
      { n: "06", title: "StandBy & Live Activities", body: "Keep an ambient phosphor radar widget on your desk in iOS StandBy Mode, and follow active Sky Observations on Lock Screen and Dynamic Island." },
      { n: "07", title: "World Tour", body: "Drift across global and Asian hub airspaces—London, Tokyo, Shanghai, Beijing, Hong Kong, New York—with dwell, quiet hours, and smooth transitions." },
      { n: "08", title: "Radar Studio & Time Lens", body: "Explore fourteen visual systems—including a free 24-hour Cinematic Pass—and replay bounded local airspace windows with Ghost Trails." },
      { n: "09", title: "Airspace Portrait & Display", body: "Compose high-resolution still portraits of the current sky, or settle into energy-tuned Display Mode with bounded on-device storage." },
    ],
    srcEyebrow: "A source you can read",
    srcH2: "Live is live. Demo is demo.",
    srcP: "When Live is selected, failed live data does not quietly turn into simulated aircraft. Recorded Demo is a bounded, deterministic scene and says so on screen.",
    srcLink: "Read data & license notes",
    trustEyebrow: "Private by design",
    trustH2: "Observation without ad profiles.",
    trustP: "Location, Live Camera (in AR Sky Finder), and Photo Library Add-Only access are strictly optional and used only for features you trigger. Camera frames never leave your device, AeroWisp contains zero ad trackers, and local history stays bounded on-device.",
    trustLink: "Read the privacy policy",
    card1: "Support",
    card2: "Privacy",
    card3: "Terms of use",
    docNotice: "",
  },
  zh: {
    skip: "跳到正文",
    navFeatures: "功能",
    navSupport: "支持",
    navPrivacy: "隐私",
    footRights: "保留所有权利。",
    footSupport: "支持",
    footPrivacy: "隐私政策",
    footTerms: "使用条款",
    footLicenses: "数据与许可",
    heroEyebrow: "为正在发生的天空而生",
    heroH1a: "看见天空",
    heroH1b: "如何流动。",
    heroLede: "一款玻璃航电质感的实时空域仪表、AR 实景寻机与环境显示 App，适用于 iPhone 和 iPad。举起手机寻找头顶航班、在苹果地图 3D 视角中跟随、一键导出 6 秒航迹短片，或随时切入明确标注的录制演示。",
    heroCta1: "探索 AeroWisp",
    heroCta2: "隐私设计",
    heroAvail: "你选择实时，或选择明确标记的合成演示",
    stmtEyebrow: "不是控制塔",
    stmtH2: "以更安静的方式，注意你身边的空域。",
    stmtP: "AeroWisp 用于好奇、氛围与观察。它不是导航、空中交通管制或安全决策工具。",
    featEyebrow: "同一片天空，九种观看方式",
    featH2: "适合慢慢看。",
    featSub: "从抬手寻找头顶掠过的客机，到桌面待机荧光雷达与 6 秒竖版航迹短片导出，AeroWisp 让信号清晰易懂，让氛围克制耐看。",
    features: [
      { n: "01", title: "玻璃航电雷达与机型解码", body: "基于大幅降耗的 Canvas 航电仪表查看附近空域：离线解码航司全称与飞机型号、连续运动、距离圈与诚实的数据源状态。" },
      { n: "02", title: "此刻值得看", body: "自动甄别头顶过境、附近宽体客机、爬升与进近航班，无需懂航空术语也能一眼找到值得留意的飞机。" },
      { n: "03", title: "AR 实景寻机与天空拍立得", body: "举起手机对准天空：实景镜头与交互式星空天幕双模式、地球曲率修正仰角指引，支持一键定格 3:4 天空拍立得。" },
      { n: "04", title: "苹果地图 3D 跟随", body: "在内置苹果地图的标准、混合与 3D 真实地形视角下持续跟随同一次观察，并支持中国大陆地图与跑道精确对齐。" },
      { n: "05", title: "6 秒航迹短片与天空图鉴", body: "一键导出 1080×1920 竖版 6 秒动态航迹短片（MP4）与登机牌/星图纪念卡，并在「我的天空」持续点亮本地机型图鉴。" },
      { n: "06", title: "待机小组件与灵动岛实况", body: "支持主屏幕、锁屏及 iOS 待机显示（StandBy）桌面荧光雷达小组件，并在灵动岛实时展示当前天空观测进度。" },
      { n: "07", title: "世界巡航", body: "在伦敦、东京、上海、北京、香港、纽约等全球与亚洲枢纽空域之间平滑巡航，支持停留、安静时段与电影感转场。" },
      { n: "08", title: "雷达工作室与时间镜头", body: "探索十四套视觉仪表（含免费 24 小时电影感体验券），并用时间镜头与 Ghost Trails 回看本地观测历史。" },
      { n: "09", title: "空域肖像与常亮展示", body: "将当前天空定格成高分辨率肖像分享，或开启帧率与功耗优化的 Display Mode，安享长时间陪伴。" },
    ],
    srcEyebrow: "看得懂的数据来源",
    srcH2: "实时就是实时，演示就是演示。",
    srcP: "选择 Live 时，实时数据失败不会悄悄变成模拟飞机。Recorded Demo 是有边界、可重复的录制场景，并会在界面中明确说明。",
    srcLink: "查看数据与许可说明",
    trustEyebrow: "从设计上保护隐私",
    trustH2: "观察天空，不建立广告画像。",
    trustP: "位置、AR 实景相机与写入相册权限均完全可选，仅在你主动触发对应功能时使用。相机画面完全在设备本地实时处理、绝不上传；AeroWisp 不含任何广告跟踪器，保存的卡片与本地历史均有明确存储上限。",
    trustLink: "阅读隐私政策",
    card1: "技术支持",
    card2: "隐私政策",
    card3: "使用条款",
    docNotice: "",
  },
  fr: {
    skip: "Aller au contenu",
    navFeatures: "Fonctions",
    navSupport: "Assistance",
    navPrivacy: "Confidentialité",
    footRights: "Tous droits réservés.",
    footSupport: "Assistance",
    footPrivacy: "Confidentialité",
    footTerms: "Conditions",
    footLicenses: "Données & licences",
    heroEyebrow: "Un instrument pour le ciel vivant",
    heroH1a: "Observez le ciel",
    heroH1b: "en mouvement.",
    heroLede: "Un instrument Glass Avionics d’espace aérien en direct, viseur AR et affichage ambiant pour iPhone et iPad. Repérez les vols au-dessus de vous, suivez-les en 3D dans Plans d’Apple et exportez des vidéos Sky Reel de 6 secondes.",
    heroCta1: "Explorer AeroWisp",
    heroCta2: "Confidentialité intégrée",
    heroAvail: "En direct quand vous le souhaitez · démo synthétique clairement indiquée",
    stmtEyebrow: "Pas une tour de contrôle",
    stmtH2: "Une manière plus calme d’observer le ciel autour de vous.",
    stmtP: "AeroWisp est conçu pour la curiosité, l’ambiance et l’observation. Ce n’est pas un outil de navigation, de contrôle aérien ni de sécurité.",
    featEyebrow: "Un ciel, neuf regards",
    featH2: "Pensé pour durer.",
    featSub: "Du viseur AR pointé vers un avion au-dessus de vous jusqu’au widget StandBy ou à l’export vidéo vertical 6s, AeroWisp reste clair et mesuré.",
    features: [
      { n: "01", title: "Radar Glass Avionics", body: "Observez le ciel proche sur un instrument Canvas basse consommation avec décodage instantané des compagnies et modèles d’avions." },
      { n: "02", title: "À observer maintenant", body: "Repère automatiquement les survols proches, gros-porteurs, montées et approches dignes d’intérêt." },
      { n: "03", title: "Viseur AR & Polaroid", body: "Pointez l’iPhone vers le ciel en caméra directe ou dôme étoilé interactif, angles d’élévation précis et Polaroids du ciel 3:4." },
      { n: "04", title: "Suivi 3D Plans d’Apple", body: "Suivez un vol observé sur le relief 3D, satellite ou carte standard Apple Maps sans interrompre votre session." },
      { n: "05", title: "Sky Reel 6s & Atlas", body: "Exportez des vidéos verticales 1080×1920 (MP4) de 6 secondes, gardez des Cartes du ciel et enrichissez votre Atlas local." },
      { n: "06", title: "StandBy & Activités en direct", body: "Affichez un radar phosphorescent en mode En veille iOS et suivez vos observations sur l’écran verrouillé et Dynamic Island." },
      { n: "07", title: "Tour du monde", body: "Voyagez entre grands hubs mondiaux et asiatiques avec temps de pause, heures calmes et transitions fluides." },
      { n: "08", title: "Radar Studio & Time Lens", body: "Explorez quatorze thèmes — dont un pass découverte 24h gratuit — et rejouez l’historique local avec Ghost Trails." },
      { n: "09", title: "Portrait & Mode Affichage", body: "Exportez des portraits haute résolution du ciel ou laissez tourner le mode Affichage économe en énergie." },
    ],
    srcEyebrow: "Une source transparente",
    srcH2: "Le direct est direct. La démo est démo.",
    srcP: "En mode Live, une panne de données ne se transforme jamais silencieusement en avions simulés. La démo enregistrée est clairement signalée à l’écran.",
    srcLink: "Lire les notes sur les données et licences",
    trustEyebrow: "Confidentiel par conception",
    trustH2: "Observer sans profil publicitaire.",
    trustP: "La position, la caméra AR et l’ajout à la photothèque sont facultatifs et traités localement sur l’appareil. Aucun traceur publicitaire ; le stockage local reste strictement borné.",
    trustLink: "Lire la politique de confidentialité",
    card1: "Assistance",
    card2: "Confidentialité",
    card3: "Conditions d’utilisation",
    docNotice: "La navigation est affichée en français. Le texte complet des pages d’assistance et mentions légales est présenté en anglais comme référence.",
  },
  it: {
    skip: "Vai al contenuto",
    navFeatures: "Funzioni",
    navSupport: "Supporto",
    navPrivacy: "Privacy",
    footRights: "Tutti i diritti riservati.",
    footSupport: "Supporto",
    footPrivacy: "Privacy",
    footTerms: "Termini",
    footLicenses: "Dati e licenze",
    heroEyebrow: "Uno strumento per il cielo vivo",
    heroH1a: "Osserva il cielo",
    heroH1b: "mentre si muove.",
    heroLede: "Uno strumento Glass Avionics dello spazio aereo dal vivo, mirino AR e display ambientale per iPhone e iPad. Individua gli aerei sopra di te, seguili in 3D su Apple Maps ed esporta brevi video Sky Reel da 6 secondi.",
    heroCta1: "Esplora AeroWisp",
    heroCta2: "Privacy integrata",
    heroAvail: "Live quando lo scegli · demo sintetica dichiarata quando lo scegli",
    stmtEyebrow: "Non è una torre di controllo",
    stmtH2: "Un modo più calmo di notare lo spazio aereo attorno a te.",
    stmtP: "AeroWisp nasce per curiosità, atmosfera e osservazione. Non è uno strumento di navigazione, controllo del traffico aereo o sicurezza.",
    featEyebrow: "Un cielo, nove sguardi",
    featH2: "Pensato per restare acceso.",
    featSub: "Dal mirino AR puntato verso il cielo ai widget StandBy da scrivania fino all’esportazione video verticale da 6 secondi, AeroWisp resta chiaro e misurato.",
    features: [
      { n: "01", title: "Radar Glass Avionics", body: "Osserva il cielo vicino su uno strumento Canvas fluido a basso consumo con decodifica immediata di compagnie e modelli." },
      { n: "02", title: "Da osservare ora", body: "Evidenzia automaticamente sorvoli ravvicinati, widebody, salite e avvicinamenti interessanti." },
      { n: "03", title: "Mirino AR & Polaroid", body: "Punta il telefono al cielo con fotocamera live o cupola stellare interattiva, angoli di elevazione reali e Polaroid 3:4." },
      { n: "04", title: "Mappa 3D Apple Maps", body: "Segui un volo osservato su terreno 3D realistico, vista ibrida o standard in Apple Maps senza perdere la sessione." },
      { n: "05", title: "Sky Reel 6s & Atlante", body: "Esporta video verticali 1080×1920 (MP4) da 6 secondi, salva Schede del cielo e completa l’Atlante locale dei modelli." },
      { n: "06", title: "StandBy & Attività in tempo reale", body: "Tieni un radar su scrivania con iOS StandBy e segui le osservazioni sulla schermata di blocco e Dynamic Island." },
      { n: "07", title: "World Tour", body: "Viaggia tra i grandi hub mondiali e asiatici con soste regolabili, ore silenziose e transizioni cinematografiche." },
      { n: "08", title: "Radar Studio & Time Lens", body: "Esplora quattordici sistemi visivi — incluso il pass gratuito di 24 ore — e rivedi la cronologia con Ghost Trails." },
      { n: "09", title: "Ritratto & Modalità Display", body: "Esporta ritratti ad alta risoluzione del cielo o usa la Modalità Display ottimizzata per consumi ridotti." },
    ],
    srcEyebrow: "Sorgenti chiare",
    srcH2: "Il live è live. La demo è demo.",
    srcP: "In modalità Live un errore di rete non diventa mai traffico simulato di nascosto. La demo registrata è deterministica e dichiarata chiaramente.",
    srcLink: "Leggi note su dati e licenze",
    trustEyebrow: "Privacy integrata",
    trustH2: "Osservazione senza profili pubblicitari.",
    trustP: "Posizione, fotocamera AR e salvataggio in Foto sono facoltativi ed elaborati localmente sul dispositivo. Nessun tracker pubblicitario e archiviazione locale limitata.",
    trustLink: "Leggi l’informativa sulla privacy",
    card1: "Supporto",
    card2: "Privacy",
    card3: "Termini di utilizzo",
    docNotice: "La navigazione è in italiano. Il testo completo delle pagine di supporto e note legali è mostrato in inglese come riferimento.",
  },
  es: {
    skip: "Ir al contenido",
    navFeatures: "Funciones",
    navSupport: "Soporte",
    navPrivacy: "Privacidad",
    footRights: "Todos los derechos reservados.",
    footSupport: "Soporte",
    footPrivacy: "Privacidad",
    footTerms: "Términos",
    footLicenses: "Datos y licencias",
    heroEyebrow: "Un instrumento para el cielo vivo",
    heroH1a: "Observa el cielo",
    heroH1b: "en movimiento.",
    heroLede: "Un instrumento Glass Avionics de espacio aéreo en vivo, visor AR y pantalla ambiental para iPhone y iPad. Localiza vuelos sobre ti, síguelos en 3D con Apple Maps y exporta vídeos Sky Reel de 6 segundos.",
    heroCta1: "Explorar AeroWisp",
    heroCta2: "Privacidad por diseño",
    heroAvail: "En vivo cuando tú elijas · demo sintética claramente marcada cuando quieras",
    stmtEyebrow: "No es una torre de control",
    stmtH2: "Una forma más serena de notar el espacio aéreo a tu alrededor.",
    stmtP: "AeroWisp está hecho para la curiosidad, la atmósfera y la observación. No es una herramienta de navegación, control aéreo ni seguridad.",
    featEyebrow: "Un cielo, nueve miradas",
    featH2: "Diseñado para contemplarlo sin prisa.",
    featSub: "Desde apuntar el móvil al cielo en AR hasta los widgets StandBy de escritorio o clips verticales MP4 de 6 segundos, AeroWisp mantiene la señal clara.",
    features: [
      { n: "01", title: "Radar Glass Avionics", body: "Observa el espacio aéreo cercano en un instrumento Canvas eficiente con decodificación inmediata de aerolíneas y modelos." },
      { n: "02", title: "Vale la pena ver ahora", body: "Destaca automáticamente sobrevuelos cercanos, aviones de fuselaje ancho, ascensos y aproximaciones." },
      { n: "03", title: "Visor AR y Polaroid", body: "Apunta hacia el cielo con cámara en vivo o cúpula estelar interactiva, ángulos de elevación precisos y Polaroids 3:4." },
      { n: "04", title: "Seguimiento 3D en Apple Maps", body: "Sigue un vuelo observado sobre relieve 3D realista, vista híbrida o mapa estándar sin perder tu observación." },
      { n: "05", title: "Sky Reel 6s y Atlas", body: "Exporta vídeos verticales 1080×1920 (MP4) de 6 segundos, guarda Tarjetas del cielo y amplía tu Atlas local." },
      { n: "06", title: "StandBy y Actividades en vivo", body: "Mantén un radar ambiental en el modo En reposo de iOS y sigue observaciones en la pantalla bloqueada y Dynamic Island." },
      { n: "07", title: "World Tour", body: "Recorre grandes hubs globales y asiáticos con pausas configurables, horas tranquilas y transiciones suaves." },
      { n: "08", title: "Radar Studio y Time Lens", body: "Explora catorce sistemas visuales —incluido un pase gratuito de 24 h— y reproduce el historial con Ghost Trails." },
      { n: "09", title: "Retrato y Modo Pantalla", body: "Compón retratos fijos del cielo actual o activa el Modo Pantalla optimizado para bajo consumo." },
    ],
    srcEyebrow: "Una fuente legible",
    srcH2: "Lo real es real. La demo es demo.",
    srcP: "Con Live activado, un fallo de datos nunca se convierte en aviones simulados en secreto. La demo grabada siempre se indica en pantalla.",
    srcLink: "Leer notas de datos y licencias",
    trustEyebrow: "Privacidad por diseño",
    trustH2: "Observar sin perfiles publicitarios.",
    trustP: "La ubicación, la cámara AR y el guardado en Fotos son opcionales y se procesan en tu dispositivo. Sin rastreadores publicitarios y con almacenamiento local acotado.",
    trustLink: "Leer la política de privacidad",
    card1: "Soporte",
    card2: "Privacidad",
    card3: "Términos de uso",
    docNotice: "La navegación está en español. El texto completo de soporte y documentos legales se muestra en inglés como referencia.",
  },
  de: {
    skip: "Zum Inhalt springen",
    navFeatures: "Funktionen",
    navSupport: "Support",
    navPrivacy: "Datenschutz",
    footRights: "Alle Rechte vorbehalten.",
    footSupport: "Support",
    footPrivacy: "Datenschutz",
    footTerms: "Bedingungen",
    footLicenses: "Daten & Lizenzen",
    heroEyebrow: "Ein Instrument für den lebendigen Himmel",
    heroH1a: "Sieh den Himmel",
    heroH1b: "in Bewegung.",
    heroLede: "Ein Glass-Avionics-Luftrauminstrument, AR-Flugzeugsucher und Ambient-Display für iPhone und iPad. Entdecke Flüge über dir, folge ihnen in 3D mit Apple Maps und exportiere 6-Sekunden-Sky-Reels.",
    heroCta1: "AeroWisp entdecken",
    heroCta2: "Datenschutz ab Werk",
    heroAvail: "Live nach deiner Wahl · synthetische Demo klar gekennzeichnet",
    stmtEyebrow: "Kein Kontrollturm",
    stmtH2: "Eine ruhigere Art, den Luftraum um dich herum wahrzunehmen.",
    stmtP: "AeroWisp dient Neugier, Atmosphäre und Beobachtung. Es ist kein Navigations-, Flugsicherungs- oder Sicherheitswerkzeug.",
    featEyebrow: "Ein Himmel, neun Blickwinkel",
    featH2: "Gemacht für den langen Blick.",
    featSub: "Vom AR-Blick in den Himmel über das StandBy-Tischradar bis zum 6-Sekunden-Hochformatvideo bleibt AeroWisp jederzeit klar lesbar.",
    features: [
      { n: "01", title: "Glass-Avionics-Radar", body: "Beobachte den nahen Luftraum auf einem energieeffizienten Canvas-Instrument mit sofortiger Airline- und Flugzeugtyp-Erkennung." },
      { n: "02", title: "Jetzt sehenswert", body: "Hebt nahe Überflüge, Großraumflugzeuge, Steigflüge und Anflüge automatisch verständlich hervor." },
      { n: "03", title: "AR Sky Finder & Polaroid", body: "Richte das iPhone mit Live-Kamera oder interaktiver Sternkuppel zum Himmel, inklusive Höhenwinkeln und 3:4-Polaroids." },
      { n: "04", title: "3D-Folgen in Apple Maps", body: "Folge einem beobachteten Flug über realistisches 3D-Gelände, Satelliten- oder Standardkarten direkt in der App." },
      { n: "05", title: "6s Sky Reel & Himmelsatlas", body: "Exportiere vertikale 1080×1920-Videos (MP4), speichere Himmelskarten in „Mein Himmel“ und erweitere deinen lokalen Atlas." },
      { n: "06", title: "StandBy & Live-Aktivitäten", body: "Nutze das Phosphor-Radar-Widget im iOS-StandBy-Modus und verfolge aktive Beobachtungen auf Sperrbildschirm und Dynamic Island." },
      { n: "07", title: "World Tour", body: "Gleite zwischen internationalen und asiatischen Luftfahrt-Drehkreuzen mit Verweilzeit, Ruhezeiten und sanften Übergängen." },
      { n: "08", title: "Radar Studio & Time Lens", body: "Entdecke vierzehn Themen — inklusive kostenlosem 24-Stunden-Gastpass — und spiele lokale Historie mit Ghost Trails ab." },
      { n: "09", title: "Porträt & Display-Modus", body: "Exportiere hochauflösende Himmelsporträts oder nutze den stromsparenden Display-Modus für ruhigen Dauerbetrieb." },
    ],
    srcEyebrow: "Transparente Datenquelle",
    srcH2: "Live ist Live. Demo ist Demo.",
    srcP: "Bei gewähltem Live-Modus werden fehlgeschlagene Daten niemals heimlich durch simulierte Flugzeuge ersetzt. Aufgezeichnete Demos sind klar gekennzeichnet.",
    srcLink: "Daten- & Lizenzhinweise lesen",
    trustEyebrow: "Datenschutz ab Werk",
    trustH2: "Beobachten ohne Werbeprofile.",
    trustP: "Standort, AR-Kamera und Foto-Speicherung sind freiwillig und werden lokal auf dem Gerät verarbeitet. Keine Werbe-Tracker, begrenzter lokaler Speicher.",
    trustLink: "Datenschutzerklärung lesen",
    card1: "Support",
    card2: "Datenschutz",
    card3: "Nutzungsbedingungen",
    docNotice: "Die Navigation wird auf Deutsch angezeigt. Der vollständige Text der Support- und Rechtsseiten erscheint als englische Referenz.",
  },
  ru: {
    skip: "Перейти к содержимому",
    navFeatures: "Функции",
    navSupport: "Поддержка",
    navPrivacy: "Приватность",
    footRights: "Все права защищены.",
    footSupport: "Поддержка",
    footPrivacy: "Приватность",
    footTerms: "Условия",
    footLicenses: "Данные и лицензии",
    heroEyebrow: "Инструмент для живого неба",
    heroH1a: "Смотрите на небо",
    heroH1b: "в движении.",
    heroLede: "Прибор Glass Avionics для наблюдения за воздушным пространством, AR-видоискатель и атмосферный экран для iPhone и iPad. Находите самолёты над головой, следите за ними в 3D Apple Maps и экспортируйте 6-секундные ролики Sky Reel.",
    heroCta1: "Открыть AeroWisp",
    heroCta2: "Приватность по замыслу",
    heroAvail: "Реальный эфир по выбору · честно помеченное демо по выбору",
    stmtEyebrow: "Не диспетчерская вышка",
    stmtH2: "Более спокойный способ замечать небо вокруг себя.",
    stmtP: "AeroWisp создан для любопытства, атмосферы и наблюдения. Это не инструмент навигации, управления воздушным движением или безопасности.",
    featEyebrow: "Одно небо — девять ракурсов",
    featH2: "Создано для неспешного взгляда.",
    featSub: "От наведения камеры AR на пролетающий лайнер до настольного виджета StandBy и экспорта 6-секундных видео MP4 — AeroWisp остаётся точным и сдержанным.",
    features: [
      { n: "01", title: "Радар Glass Avionics", body: "Энергоэффективный Canvas-инструмент с мгновенной расшифровкой авиакомпаний и моделей самолётов, кольцами дальности и честным статусом." },
      { n: "02", title: "Стоит понаблюдать", body: "Автоматически выделяет пролёты над головой, широкофюзеляжные лайнеры, наборы высоты и заходы на посадку." },
      { n: "03", title: "AR-искатель и Polaroid", body: "Наведите телефон на небо с живой камерой или звёздным куполом, углами возвышения и снимками Polaroid 3:4." },
      { n: "04", title: "3D-слежение в Apple Maps", body: "Следите за выбранным рейсом над реалистичным 3D-рельефом, спутниковой или стандартной картой прямо в приложении." },
      { n: "05", title: "6-сек Sky Reel и Атлас", body: "Экспортируйте вертикальные видео 1080×1920 (MP4), сохраняйте карточки в «Моё небо» и собирайте локальный атлас типов." },
      { n: "06", title: "StandBy и Эфир активности", body: "Фосфорный радар-виджет для режима ожидания iOS StandBy, экрана блокировки и Dynamic Island." },
      { n: "07", title: "World Tour", body: "Путешествуйте между крупнейшими мировыми и азиатскими авиаузлами с настройкой пауз и плавными переходами." },
      { n: "08", title: "Radar Studio и Time Lens", body: "Четырнадцать визуальных тем (включая бесплатный 24-часовой пропуск) и локальный повтор истории с Ghost Trails." },
      { n: "09", title: "Портрет и Display Mode", body: "Сохраняйте статичные портреты неба в высоком разрешении или включайте экономичный фоновый режим экрана." },
    ],
    srcEyebrow: "Понятный источник данных",
    srcH2: "Эфир — это эфир. Демо — это демо.",
    srcP: "В режиме Live сбой данных никогда не подменяется симулированными самолётами. Записанное демо ограничено и прямо указано на экране.",
    srcLink: "Читать заметки о данных и лицензиях",
    trustEyebrow: "Приватность по замыслу",
    trustH2: "Наблюдение без рекламных профилей.",
    trustP: "Геолокация, AR-камера и сохранение в Фото запрашиваются только по вашему выбору и обрабатываются локально на устройстве. Без рекламных трекеров.",
    trustLink: "Читать политику конфиденциальности",
    card1: "Поддержка",
    card2: "Приватность",
    card3: "Условия использования",
    docNotice: "Навигация отображается на русском языке. Полный текст разделов поддержки и юридических документов представлен на английском языке.",
  },
  ja: {
    skip: "本文へスキップ",
    navFeatures: "機能",
    navSupport: "サポート",
    navPrivacy: "プライバシー",
    footRights: "All rights reserved.",
    footSupport: "サポート",
    footPrivacy: "プライバシー",
    footTerms: "利用規約",
    footLicenses: "データとライセンス",
    heroEyebrow: "生きている空のための計器",
    heroH1a: "動く空を、",
    heroH1b: "静かに眺める。",
    heroLede: "iPhone / iPad 向けの Glass Avionics リアルタイム空域計器、AR スカイファインダー＆アンビエント表示アプリ。頭上の航空機を探し、3D Apple Maps で追従し、6秒間の航跡リール動画（MP4）を書き出せます。",
    heroCta1: "AeroWisp を探る",
    heroCta2: "プライバシー設計",
    heroAvail: "リアルタイムも、明示された収録デモも自由に選択",
    stmtEyebrow: "管制塔ではありません",
    stmtH2: "周囲の空域に気づく、もっと静かな方法。",
    stmtP: "AeroWisp は好奇心・雰囲気・観察のためのアプリです。航法・航空管制・安全判断のためのツールではありません。",
    featEyebrow: "ひとつの空、9つの見方",
    featH2: "長く眺めるための設計。",
    featSub: "スマホを空にかざす AR 観察から、StandBy デスクレーダー、6秒間の縦型航跡動画書き出しまで、見やすさと抑制の効いた美しさを両立します。",
    features: [
      { n: "01", title: "Glass Avionics レーダー", body: "省電力 Canvas 計器で航空会社名・機種名を即座にデコード。滑らかな移動と距離リング、誠実なソース表示を備えます。" },
      { n: "02", title: "いま注目のフライト", body: "頭上の通過機、近くの大型機、上昇・進入中の便を自動抽出し、専門知識がなくても見どころがすぐ分かります。" },
      { n: "03", title: "AR 空ファインダー＆ポラロイド", body: "ライブカメラと対話型スタードームを切り替え、地球曲率補正済みの仰角ガイドで機体を捕捉。3:4 空ポラロイドも保存可能。" },
      { n: "04", title: "Apple Maps 3D 追従", body: "観察を維持したまま、3D 地形・衛星・標準の Apple Maps 上でフライトをシームレスに追従します。" },
      { n: "05", title: "6秒スカイリール＆図鑑", body: "1080×1920 縦型の6秒航跡動画（MP4）や搭乗券風スカイカードを書き出し、端末内の機種図鑑を育てられます。" },
      { n: "06", title: "StandBy ＆ライブアクティビティ", body: "iOS スタンバイ表示の蛍光レーダーウィジェットや、ロック画面・Dynamic Island でのリアルタイム観察に対応。" },
      { n: "07", title: "World Tour", body: "東京・ロンドン・上海・香港・ニューヨークなど世界とアジアの主要ハブ空域を滑らかに巡回します。" },
      { n: "08", title: "Radar Studio ＆ Time Lens", body: "24時間無料パス付きの14種類の計器テーマと、Ghost Trails によるローカル履歴リプレイを搭載。" },
      { n: "09", title: "ポートレート＆常時表示", body: "現在の空域を高精細な静止画として共有、または省電力ディスプレイモードで静かな常時表示を楽しめます。" },
    ],
    srcEyebrow: "誠実なデータソース",
    srcH2: "ライブはライブ。デモはデモ。",
    srcP: "Live 選択時にデータ取得が失敗しても、無断で模擬機体に切り替わることはありません。収録デモは画面に明記されます。",
    srcLink: "データとライセンス説明を見る",
    trustEyebrow: "プライバシー重視設計",
    trustH2: "広告プロファイルなしの空域観察。",
    trustP: "位置情報・AR カメラ・写真への保存はすべて任意で、端末内でのみ処理されます。カメラ映像が外部送信されることはなく、広告トラッカーも一切ありません。",
    trustLink: "プライバシーポリシーを読む",
    card1: "サポート",
    card2: "プライバシー",
    card3: "利用規約",
    docNotice: "ナビゲーションは日本語で表示しています。サポートおよび法的文書の本文は参照用の英語版を表示しています。",
  },
  ko: {
    skip: "본문으로 건너뛰기",
    navFeatures: "기능",
    navSupport: "지원",
    navPrivacy: "개인정보",
    footRights: "All rights reserved.",
    footSupport: "지원",
    footPrivacy: "개인정보",
    footTerms: "이용약관",
    footLicenses: "데이터 및 라이선스",
    heroEyebrow: "살아 움직이는 하늘을 위한 계기",
    heroH1a: "흐르는 하늘을",
    heroH1b: "고스란히 바라보다.",
    heroLede: "iPhone 및 iPad용 Glass Avionics 실시간 공역 계기, AR 하늘 탐색기 및 앰비언트 디스플레이. 머리 위 항공기를 찾고 3D Apple Maps로 따라가며 6초 항적 릴스 영상(MP4)을 내보내 보세요.",
    heroCta1: "AeroWisp 살펴보기",
    heroCta2: "프라이버시 설계",
    heroAvail: "원할 때 실시간 · 원할 때 명확히 표시된 합성 데모",
    stmtEyebrow: "관제탑이 아닙니다",
    stmtH2: "내 주변 공역을 더 차분하게 바라보는 방법.",
    stmtP: "AeroWisp는 호기심과 분위기, 관찰을 위한 앱입니다. 항법, 항공 교통 관제 또는 안전 판단 도구가 아닙니다.",
    featEyebrow: "하나의 하늘, 아홉 가지 시선",
    featH2: "오래 바라보도록 만들었습니다.",
    featSub: "휴대폰을 하늘로 들어 올리는 AR 탐색부터 StandBy 탁상 레이더와 6초 세로 영상 내보내기까지, 정보는 선명하고 연출은 절제되어 있습니다.",
    features: [
      { n: "01", title: "Glass Avionics 레이더", body: "저전력 Canvas 계기에서 항공사와 기종명을 즉시 해독하고 거리 링과 투명한 데이터 상태를 보여 줍니다." },
      { n: "02", title: "지금 눈여겨볼 비행", body: "머리 위 통과기, 근처 광동체 여객기, 상승·접근 항공편을 자동으로 선별해 누구나 쉽게 발견할 수 있습니다." },
      { n: "03", title: "AR 하늘 탐색기 & 폴라로이드", body: "라이브 카메라 또는 인터랙티브 스타 돔 HUD와 곡률 보정 고도각 가이드로 항공기를 찾고 3:4 하늘 폴라로이드를 남기세요." },
      { n: "04", title: "Apple Maps 3D 추적", body: "관찰 세션을 유지한 채 3D 지형, 위성 및 표준 Apple Maps에서 항공편을 매끄럽게 따라갑니다." },
      { n: "05", title: "6초 스카이 릴 & 기종 도감", body: "1080×1920 세로형 6초 항적 비디오(MP4)와 탑승권 스타일 하늘 카드를 내보내고 로컬 하늘 도감을 채워 보세요." },
      { n: "06", title: "StandBy 및 실시간 현황", body: "iOS 스탠바이 탁상용 인광 레이더 위젯과 잠금 화면·Dynamic Island 실시간 관찰 현황을 지원합니다." },
      { n: "07", title: "World Tour", body: "서울·도쿄·상하이·런던·뉴욕 등 글로벌 및 아시아 주요 허브 공역을 부드러운 전환으로 순회합니다." },
      { n: "08", title: "Radar Studio & Time Lens", body: "무료 24시간 체험 패스가 포함된 14가지 테마와 Ghost Trails 로컬 기록 재생을 제공합니다." },
      { n: "09", title: "포트레이트 & 상시 표시", body: "현재 하늘을 고해상도 스틸 이미지로 내보내거나 저전력 디스플레이 모드로 차분한 공간을 연출하세요." },
    ],
    srcEyebrow: "투명한 데이터 출처",
    srcH2: "실시간은 실시간. 데모는 데모.",
    srcP: "Live 모드에서 데이터 수신에 실패해도 임의로 가상 항공기로 바꾸지 않습니다. 녹화 데모는 화면에 명확히 표시됩니다.",
    srcLink: "데이터 및 라이선스 안내 보기",
    trustEyebrow: "설계부터 프라이버시 우선",
    trustH2: "광고 프로파일 없는 공역 관찰.",
    trustP: "위치, AR 카메라 및 사진 보관함 저장 권한은 모두 선택 사항이며 기기 내에서만 처리됩니다. 카메라 화면은 외부로 전송되지 않으며 광고 추적기도 없습니다.",
    trustLink: "개인정보 처리방침 읽기",
    card1: "지원",
    card2: "개인정보",
    card3: "이용약관",
    docNotice: "내비게이션은 한국어로 표시됩니다. 지원 및 법률 문서 전문은 영문 기준본으로 제공됩니다.",
  },
};
