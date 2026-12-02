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
    heroLede: "A cinematic live-airspace instrument and ambient display for iPhone and iPad. Watch aircraft move through the real sky—or enter a recorded scene when you want a quiet, dependable demo.",
    heroCta1: "Explore AeroWisp",
    heroCta2: "Privacy by design",
    heroAvail: "Live when you choose it · synthetic demo when you choose it",
    stmtEyebrow: "Not a control tower",
    stmtH2: "A quieter way to notice the airspace around you.",
    stmtP: "AeroWisp is for curiosity, atmosphere, and observation. It is not a navigation, air-traffic-control, or safety-decision tool.",
    featEyebrow: "One sky, many ways to see it",
    featH2: "Built for the long look.",
    featSub: "From a quick glance at nearby flights to a two-hour ambient display, AeroWisp keeps the signal legible and the spectacle restrained.",
    features: [
      { n: "01", title: "A living radar", body: "Track nearby airspace with a calm Canvas instrument, interpolated movement, range rings, labels, and honest source status." },
      { n: "02", title: "World Tour", body: "Move between airport-focused airspaces with dwell, quiet hours, pause, and smooth cinematic transitions." },
      { n: "03", title: "Radar Studio", body: "Shape colors, sweeps, labels, panels, layouts, and cinematic instruments into a radar that feels like yours." },
      { n: "04", title: "Time Lens", body: "Replay a bounded local window with Ghost Trails, keeping observed history separate from live airspace." },
      { n: "05", title: "Airspace Portrait", body: "Compose a still portrait of the current sky, preview it, and export the same rendered image for sharing." },
      { n: "06", title: "Made for staying", body: "Display Mode, Saved Airspaces, Follow Me, bounded storage, and graceful Live / Recorded Demo states keep the experience reliable." },
    ],
    srcEyebrow: "A source you can read",
    srcH2: "Live is live. Demo is demo.",
    srcP: "When Live is selected, failed live data does not quietly turn into simulated aircraft. Recorded Demo is a bounded, deterministic scene and says so on screen.",
    srcLink: "Read data & license notes",
    trustEyebrow: "Private by design",
    trustH2: "Observation without ad profiles.",
    trustP: "Location is requested only for features you choose, such as centering the radar or Follow Me. If Live is selected, the chosen center and radius are sent to the configured provider so it can answer the request. AeroWisp has no advertising trackers, and saved airspaces and local history are bounded on-device.",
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
    heroLede: "一款电影感的实时空域仪表与环境显示 App，适用于 iPhone 和 iPad。观看飞机穿过真实天空，也可以在需要安静、稳定体验时进入录制演示。",
    heroCta1: "探索 AeroWisp",
    heroCta2: "隐私设计",
    heroAvail: "你选择实时，或选择明确标记的合成演示",
    stmtEyebrow: "不是控制塔",
    stmtH2: "以更安静的方式，注意你身边的空域。",
    stmtP: "AeroWisp 用于好奇、氛围与观察。它不是导航、空中交通管制或安全决策工具。",
    featEyebrow: "同一片天空，多种观看方式",
    featH2: "适合慢慢看。",
    featSub: "从快速查看附近航班，到长时间的环境显示，AeroWisp 让信息清晰，让氛围克制。",
    features: [
      { n: "01", title: "一张持续呼吸的雷达", body: "用平静的 Canvas 仪表查看附近空域：连续运动、距离圈、目标标签，以及清楚的数据源状态。" },
      { n: "02", title: "世界巡航", body: "在机场重点空域之间巡航，支持停留、安静时段、暂停和连续的电影感转场。" },
      { n: "03", title: "雷达工作室", body: "调整色彩、扫描线、标签、面板、布局和电影感仪表，做出属于你的雷达。" },
      { n: "04", title: "时间镜头", body: "用 Ghost Trails 回看有限的本地时间窗口，让已观察历史与实时空域清楚分开。" },
      { n: "05", title: "空域肖像", body: "把当前天空定格成一幅肖像，预览与导出使用同一张真实渲染图。" },
      { n: "06", title: "为长时间观看而生", body: "Display Mode、保存空域、Follow Me、有边界的存储，以及清晰的 Live / Recorded Demo 状态，让长时间观看更可靠。" },
    ],
    srcEyebrow: "看得懂的数据来源",
    srcH2: "实时就是实时，演示就是演示。",
    srcP: "选择 Live 时，实时数据失败不会悄悄变成模拟飞机。Recorded Demo 是有边界、可重复的录制场景，并会在界面中明确说明。",
    srcLink: "查看数据与许可说明",
    trustEyebrow: "从设计上保护隐私",
    trustH2: "观察天空，不建立广告画像。",
    trustP: "位置仅在你选择相关功能时使用，例如将雷达居中或 Follow Me。选择 Live 时，选定的中心与半径会发送给配置的数据提供方，以便返回请求结果。AeroWisp 不含广告跟踪器，保存的空域和本地历史均有边界地保存在设备上。",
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
    heroLede: "Un instrument d’espace aérien en direct et un affichage ambiant cinématographique pour iPhone et iPad. Suivez les avions dans le ciel réel ou lancez une scène enregistrée pour une démo calme et fiable.",
    heroCta1: "Explorer AeroWisp",
    heroCta2: "Confidentialité intégrée",
    heroAvail: "En direct quand vous le souhaitez · démo synthétique clairement indiquée",
    stmtEyebrow: "Pas une tour de contrôle",
    stmtH2: "Une manière plus calme d’observer le ciel autour de vous.",
    stmtP: "AeroWisp est conçu pour la curiosité, l’ambiance et l’observation. Ce n’est pas un outil de navigation, de contrôle aérien ni de sécurité.",
    featEyebrow: "Un ciel, mille regards",
    featH2: "Pensé pour durer.",
    featSub: "D’un rapide coup d’œil sur les vols voisins à deux heures d’affichage ambiant, AeroWisp reste lisible et mesuré.",
    features: [
      { n: "01", title: "Un radar vivant", body: "Observez l’espace aérien proche avec un instrument Canvas apaisé, mouvements fluides, anneaux de portée et statut de source honnête." },
      { n: "02", title: "Tour du monde", body: "Passez d’un espace aéroportuaire à l’autre avec temps de pause, heures calmes et transitions cinématographiques." },
      { n: "03", title: "Radar Studio", body: "Ajustez couleurs, balayages, étiquettes, panneaux et instruments pour composer un radar à votre image." },
      { n: "04", title: "Time Lens", body: "Rejouez une fenêtre locale bornée avec Ghost Trails, en distinguant clairement l’historique observé du direct." },
      { n: "05", title: "Airspace Portrait", body: "Composez un portrait fixe du ciel actuel, prévisualisez-le et exportez exactement la même image rendue." },
      { n: "06", title: "Conçu pour rester allumé", body: "Mode Affichage, Espaces enregistrés, Suivez-moi, stockage borné et états Live / Démo clairs assurent la fiabilité." },
    ],
    srcEyebrow: "Une source transparente",
    srcH2: "Le direct est direct. La démo est démo.",
    srcP: "En mode Live, une panne de données ne se transforme jamais silencieusement en avions simulés. La démo enregistrée est clairement signalée à l’écran.",
    srcLink: "Lire les notes sur les données et licences",
    trustEyebrow: "Confidentiel par conception",
    trustH2: "Observer sans profil publicitaire.",
    trustP: "La position n’est demandée que pour les fonctions choisies (centrage ou Suivez-moi). Aucun traceur publicitaire ; les espaces sauvegardés et l’historique restent bornés sur l’appareil.",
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
    heroLede: "Uno strumento cinematografico dello spazio aereo dal vivo e display ambientale per iPhone e iPad. Guarda gli aerei attraversare il cielo reale o entra in una scena registrata per una demo calma e affidabile.",
    heroCta1: "Esplora AeroWisp",
    heroCta2: "Privacy integrata",
    heroAvail: "Live quando lo scegli · demo sintetica dichiarata quando lo scegli",
    stmtEyebrow: "Non è una torre di controllo",
    stmtH2: "Un modo più calmo di notare lo spazio aereo attorno a te.",
    stmtP: "AeroWisp nasce per curiosità, atmosfera e osservazione. Non è uno strumento di navigazione, controllo del traffico aereo o sicurezza.",
    featEyebrow: "Un cielo, molti sguardi",
    featH2: "Pensato per restare acceso.",
    featSub: "Da un rapido sguardo ai voli vicini a ore di display ambientale, AeroWisp mantiene il segnale leggibile e lo stile misurato.",
    features: [
      { n: "01", title: "Un radar vivo", body: "Osserva lo spazio aereo vicino con uno strumento Canvas fluido, anelli di distanza, etichette e stato sorgente trasparente." },
      { n: "02", title: "World Tour", body: "Spostati tra spazi aerei aeroportuali con soste, ore silenziose, pausa e transizioni fluide." },
      { n: "03", title: "Radar Studio", body: "Personalizza colori, scansione, etichette, pannelli e layout per creare il tuo radar." },
      { n: "04", title: "Time Lens", body: "Rivedi una finestra locale limitata con Ghost Trails, separando nettamente la cronologia osservata dal live." },
      { n: "05", title: "Airspace Portrait", body: "Componi un ritratto del cielo attuale, guardalo in anteprima ed esporta esattamente l’immagine renderizzata." },
      { n: "06", title: "Fatto per durare", body: "Modalità Display, spazi salvati, Follow Me, archiviazione limitata e stati Live / Demo affidabili." },
    ],
    srcEyebrow: "Sorgenti chiare",
    srcH2: "Il live è live. La demo è demo.",
    srcP: "In modalità Live un errore di rete non diventa mai traffico simulato di nascosto. La demo registrata è deterministica e dichiarata chiaramente.",
    srcLink: "Leggi note su dati e licenze",
    trustEyebrow: "Privacy integrata",
    trustH2: "Osservazione senza profili pubblicitari.",
    trustP: "La posizione viene chiesta solo per le funzioni che attivi. Nessun tracker pubblicitario; spazi salvati e cronologia locale restano limitati sul dispositivo.",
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
    heroLede: "Un instrumento cinematográfico de espacio aéreo en vivo y pantalla ambiental para iPhone y iPad. Observa vuelos reales o entra en una escena grabada cuando quieras una demostración tranquila.",
    heroCta1: "Explorar AeroWisp",
    heroCta2: "Privacidad por diseño",
    heroAvail: "En vivo cuando tú elijas · demo sintética claramente marcada cuando quieras",
    stmtEyebrow: "No es una torre de control",
    stmtH2: "Una forma más serena de notar el espacio aéreo a tu alrededor.",
    stmtP: "AeroWisp está hecho para la curiosidad, la atmósfera y la observación. No es una herramienta de navegación, control aéreo ni seguridad.",
    featEyebrow: "Un cielo, muchas miradas",
    featH2: "Diseñado para contemplarlo sin prisa.",
    featSub: "Desde un vistazo rápido a vuelos cercanos hasta horas de pantalla ambiental, AeroWisp mantiene la señal clara y sobria.",
    features: [
      { n: "01", title: "Un radar vivo", body: "Sigue el espacio aéreo cercano con un instrumento Canvas sereno, movimiento interpolado, anillos de alcance y estado de fuente honesto." },
      { n: "02", title: "World Tour", body: "Recorre espacios aéreos de aeropuertos con pausas, horas tranquilas y transiciones cinematográficas suaves." },
      { n: "03", title: "Radar Studio", body: "Ajusta colores, barridos, etiquetas, paneles y distribución para moldear tu propio radar." },
      { n: "04", title: "Time Lens", body: "Reproduce una ventana local acotada con Ghost Trails, manteniendo el historial observado separado del directo." },
      { n: "05", title: "Airspace Portrait", body: "Compón un retrato del cielo actual, previsualízalo y exporta exactamente la misma imagen renderizada." },
      { n: "06", title: "Hecho para permanecer", body: "Modo Pantalla, Espacios guardados, Sígueme, almacenamiento acotado y estados claros de Vivo / Demo." },
    ],
    srcEyebrow: "Una fuente legible",
    srcH2: "Lo real es real. La demo es demo.",
    srcP: "Con Live activado, un fallo de datos nunca se convierte en aviones simulados en secreto. La demo grabada siempre se indica en pantalla.",
    srcLink: "Leer notas de datos y licencias",
    trustEyebrow: "Privacidad por diseño",
    trustH2: "Observar sin perfiles publicitarios.",
    trustP: "La ubicación solo se pide para funciones que elijas. AeroWisp no incluye rastreadores publicitarios y mantiene los datos locales acotados en tu dispositivo.",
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
    heroLede: "Ein cineastisches Live-Luftraum-Instrument und Ambient-Display für iPhone und iPad. Verfolge reale Flugzeuge am Himmel — oder wechsle jederzeit in eine klar markierte Demo-Szene.",
    heroCta1: "AeroWisp entdecken",
    heroCta2: "Datenschutz ab Werk",
    heroAvail: "Live nach deiner Wahl · synthetische Demo klar gekennzeichnet",
    stmtEyebrow: "Kein Kontrollturm",
    stmtH2: "Eine ruhigere Art, den Luftraum um dich herum wahrzunehmen.",
    stmtP: "AeroWisp dient Neugier, Atmosphäre und Beobachtung. Es ist kein Navigations-, Flugsicherungs- oder Sicherheitswerkzeug.",
    featEyebrow: "Ein Himmel, viele Blickwinkel",
    featH2: "Gemacht für den langen Blick.",
    featSub: "Vom kurzen Blick auf nahe Flüge bis zum stundenlangen Ambient-Display bleibt AeroWisp klar lesbar und zurückhaltend.",
    features: [
      { n: "01", title: "Ein lebendiges Radar", body: "Beobachte den nahen Luftraum mit ruhigem Canvas-Instrument, fließender Bewegung, Entfernungsringen und ehrlichem Quellenstatus." },
      { n: "02", title: "World Tour", body: "Gleite zwischen Flughafen-Lufträumen mit Verweilzeit, Ruhezeiten, Pause und sanften Übergängen." },
      { n: "03", title: "Radar Studio", body: "Gestalte Farben, Sweep-Linien, Labels, Panels und Layouts zu deinem ganz eigenen Radar." },
      { n: "04", title: "Time Lens", body: "Spiele ein begrenztes lokales Zeitfenster mit Ghost Trails ab — sauber getrennt vom Live-Betrieb." },
      { n: "05", title: "Airspace Portrait", body: "Erstelle ein Standbild des aktuellen Himmels, prüfe es in der Vorschau und exportiere exakt dieses Rendering." },
      { n: "06", title: "Für Dauerbetrieb gebaut", body: "Display-Modus, gespeicherte Lufträume, Follow Me, begrenzter Speicher und saubere Live-/Demo-Zustände." },
    ],
    srcEyebrow: "Transparente Datenquelle",
    srcH2: "Live ist Live. Demo ist Demo.",
    srcP: "Bei gewähltem Live-Modus werden fehlgeschlagene Daten niemals heimlich durch simulierte Flugzeuge ersetzt. Aufgezeichnete Demos sind klar gekennzeichnet.",
    srcLink: "Daten- & Lizenzhinweise lesen",
    trustEyebrow: "Datenschutz ab Werk",
    trustH2: "Beobachten ohne Werbeprofile.",
    trustP: "Standortdaten werden nur für von dir gewählte Funktionen angefordert. AeroWisp enthält keine Werbe-Tracker; lokale Daten bleiben begrenzt auf dem Gerät.",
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
    heroLede: "Кинематографичный радар воздушного пространства и атмосферный экран для iPhone и iPad. Наблюдайте за реальными самолётами или включите записанную демо-сцену.",
    heroCta1: "Открыть AeroWisp",
    heroCta2: "Приватность по замыслу",
    heroAvail: "Реальный эфир по выбору · честно помеченное демо по выбору",
    stmtEyebrow: "Не диспетчерская вышка",
    stmtH2: "Более спокойный способ замечать небо вокруг себя.",
    stmtP: "AeroWisp создан для любопытства, атмосферы и наблюдения. Это не инструмент навигации, управления воздушным движением или безопасности.",
    featEyebrow: "Одно небо — много ракурсов",
    featH2: "Создано для неспешного взгляда.",
    featSub: "От быстрого взгляда на ближайшие рейсы до двухчасового фонового экрана AeroWisp остаётся чётким и сдержанным.",
    features: [
      { n: "01", title: "Живой радар", body: "Спокойный Canvas-инструмент с плавной интерполяцией, кольцами дальности, метками и честным статусом источника." },
      { n: "02", title: "World Tour", body: "Переключайтесь между воздушными зонами аэропортов с задержкой, тихими часами, паузой и плавными переходами." },
      { n: "03", title: "Radar Studio", body: "Настраивайте цвета, луч сканирования, подписи, панели и компоновку под собственный стиль." },
      { n: "04", title: "Time Lens", body: "Проигрывайте ограниченное локальное окно с Ghost Trails, чётко отделяя историю от прямого эфира." },
      { n: "05", title: "Airspace Portrait", body: "Создайте статичный портрет текущего неба, оцените превью и экспортируйте тот же самый рендер." },
      { n: "06", title: "Надёжность надолго", body: "Display Mode, сохранённые зоны, Follow Me, ограниченный локальный кэш и прозрачные состояния Live / Demo." },
    ],
    srcEyebrow: "Понятный источник данных",
    srcH2: "Эфир — это эфир. Демо — это демо.",
    srcP: "В режиме Live сбой данных никогда не подменяется симулированными самолётами. Записанное демо ограничено и прямо указано на экране.",
    srcLink: "Читать заметки о данных и лицензиях",
    trustEyebrow: "Приватность по замыслу",
    trustH2: "Наблюдение без рекламных профилей.",
    trustP: "Геолокация запрашивается только для выбранных вами функций. В AeroWisp нет рекламных трекеров, а локальная история ограничена на устройстве.",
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
    heroLede: "iPhone / iPad 向けのシネマティックなリアルタイム空域計器＆アンビエントディスプレイ。実在の航空機を眺めることも、安定した収録デモへ切り替えることもできます。",
    heroCta1: "AeroWisp を探る",
    heroCta2: "プライバシー設計",
    heroAvail: "リアルタイムも、明示された収録デモも自由に選択",
    stmtEyebrow: "管制塔ではありません",
    stmtH2: "周囲の空域に気づく、もっと静かな方法。",
    stmtP: "AeroWisp は好奇心・雰囲気・観察のためのアプリです。航法・航空管制・安全判断のためのツールではありません。",
    featEyebrow: "ひとつの空、多彩な見方",
    featH2: "長く眺めるための設計。",
    featSub: "近くのフライトをさっと見る瞬間から長時間のアンビエント表示まで、見やすさと抑制の効いた美しさを両立します。",
    features: [
      { n: "01", title: "息づくレーダー", body: "滑らかな補間移動、距離リング、ラベル、明確なデータソース表示を備えた穏やかな Canvas 計器。" },
      { n: "02", title: "World Tour", body: "主要空港の空域を巡回。滞在時間・静音時間帯・一時停止・滑らかな映画的トランジションに対応。" },
      { n: "03", title: "Radar Studio", body: "配色・スイープ線・ラベル・パネル・レイアウトを調整し、自分だけのレーダーへ仕上げられます。" },
      { n: "04", title: "Time Lens", body: "Ghost Trails 付きでローカル履歴ウィンドウを再生。観測済み履歴とリアルタイムを明確に区別します。" },
      { n: "05", title: "Airspace Portrait", body: "いまの空を1枚のポートレートに構成し、プレビューと同一のレンダリング画像を書き出せます。" },
      { n: "06", title: "常時表示の信頼性", body: "ディスプレイモード、保存空域、Follow Me、容量上限管理、明瞭な Live / Demo 状態表示を完備。" },
    ],
    srcEyebrow: "誠実なデータソース",
    srcH2: "ライブはライブ。デモはデモ。",
    srcP: "Live 選択時にデータ取得が失敗しても、無断で模擬機体に切り替わることはありません。収録デモは画面に明記されます。",
    srcLink: "データとライセンス説明を見る",
    trustEyebrow: "プライバシー重視設計",
    trustH2: "広告プロファイルなしの空域観察。",
    trustP: "位置情報はあなたが選んだ機能のみに使用されます。広告トラッカーはなく、保存空域や履歴は端末内に上限付きで保存されます。",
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
    heroLede: "iPhone 및 iPad용 시네마틱 실시간 공역 계기이자 앰비언트 디스플레이입니다. 실제 하늘을 지나는 항공기를 관찰하거나 차분하고 안정적인 녹화 데모로 전환할 수 있습니다.",
    heroCta1: "AeroWisp 살펴보기",
    heroCta2: "프라이버시 설계",
    heroAvail: "원할 때 실시간 · 원할 때 명확히 표시된 합성 데모",
    stmtEyebrow: "관제탑이 아닙니다",
    stmtH2: "내 주변 공역을 더 차분하게 바라보는 방법.",
    stmtP: "AeroWisp는 호기심과 분위기, 관찰을 위한 앱입니다. 항법, 항공 교통 관제 또는 안전 판단 도구가 아닙니다.",
    featEyebrow: "하나의 하늘, 다양한 시선",
    featH2: "오래 바라보도록 만들었습니다.",
    featSub: "가까운 항공편을 잠시 확인하는 순간부터 긴 앰비언트 디스플레이까지, 정보는 선명하고 연출은 절제되어 있습니다.",
    features: [
      { n: "01", title: "살아 숨 쉬는 레이더", body: "부드러운 보간 이동, 거리 링, 라벨, 투명한 데이터 소스 상태를 갖춘 차분한 Canvas 계기." },
      { n: "02", title: "World Tour", body: "주요 공항 공역을 순회하며 머무름 시간, 조용한 시간, 일시 정지, 부드러운 전환을 지원합니다." },
      { n: "03", title: "Radar Studio", body: "색상, 스윕, 라벨, 패널, 레이아웃을 다듬어 나만의 레이더 계기를 완성하세요." },
      { n: "04", title: "Time Lens", body: "Ghost Trails로 제한된 로컬 기록 구간을 재생하며 관찰 기록과 실시간 공역을 명확히 구분합니다." },
      { n: "05", title: "Airspace Portrait", body: "지금의 하늘을 한 장의 포트레이트로 구성해 미리보기와 동일한 렌더링 이미지를 내보냅니다." },
      { n: "06", title: "오래 켜 두기 좋은 설계", body: "디스플레이 모드, 저장 공역, Follow Me, 저장 한도 관리, 명확한 Live / Demo 상태를 제공합니다." },
    ],
    srcEyebrow: "투명한 데이터 출처",
    srcH2: "실시간은 실시간. 데모는 데모.",
    srcP: "Live 모드에서 데이터 수신에 실패해도 임의로 가상 항공기로 바꾸지 않습니다. 녹화 데모는 화면에 명확히 표시됩니다.",
    srcLink: "데이터 및 라이선스 안내 보기",
    trustEyebrow: "설계부터 프라이버시 우선",
    trustH2: "광고 프로파일 없는 공역 관찰.",
    trustP: "위치는 사용자가 선택한 기능에만 요청됩니다. 광고 추적기가 없으며 저장 공역과 로컬 기록은 기기 내 제한된 범위로 관리됩니다.",
    trustLink: "개인정보 처리방침 읽기",
    card1: "지원",
    card2: "개인정보",
    card3: "이용약관",
    docNotice: "내비게이션은 한국어로 표시됩니다. 지원 및 법률 문서 전문은 영문 기준본으로 제공됩니다.",
  },
};
