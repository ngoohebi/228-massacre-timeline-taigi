// Interface text and language handling.
//
// 'zh'    — 中文, the original site text
// 'taigi' — 台文 in Hàn-lô (Hanji mixed with Pe̍h-ōe-jī)
// the rest — AI translations from the Mandarin, not yet proofread
//
// Event text is not kept here. The Mandarin source stays in
// public/sources/<id>/timeline.csv and each translation is beside it in
// public/sources/<id>/timeline.<lang>.csv, matched by event_id. The text of the
// About and source dialogs is in about.ts.

export type Lang = 'zh' | 'taigi' | 'en' | 'ja' | 'ko' | 'yue' | 'de' | 'fr'

export const LANGS: { id: Lang; label: string; htmlLang: string }[] = [
  { id: 'zh',    label: '中文', htmlLang: 'zh-TW' },
  { id: 'taigi', label: '台文', htmlLang: 'nan-TW' },
  { id: 'en',    label: 'English',  htmlLang: 'en' },
  { id: 'ja',    label: '日本語',   htmlLang: 'ja' },
  { id: 'ko',    label: '한국어',   htmlLang: 'ko' },
  { id: 'yue',   label: '香港文',   htmlLang: 'yue-Hant-HK' },
  { id: 'de',    label: 'Deutsch',  htmlLang: 'de' },
  { id: 'fr',    label: 'Français', htmlLang: 'fr' },
]

const STORAGE_KEY = '228-timeline-lang'
const URL_PARAM   = 'lang'

function isLang(v: string | null): v is Lang {
  return LANGS.some(l => l.id === v)
}

// ?lang=… wins, so a shared link always opens in the sender's language;
// then the reader's last choice; then the original Mandarin.
export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get(URL_PARAM)
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch { /* storage blocked: fall through */ }
  return 'zh'
}

// Query string for a link that opens in `lang` ('' for the default language)
export function langQuery(lang: Lang): string {
  return lang === 'zh' ? '' : `?${URL_PARAM}=${lang}`
}

export function htmlLang(lang: Lang): string {
  return LANGS.find(l => l.id === lang)!.htmlLang
}

export function applyLang(lang: Lang): void {
  document.documentElement.lang = htmlLang(lang)
  document.title = UI[lang].docTitle
  try { window.localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
  history.replaceState(null, '', window.location.pathname + langQuery(lang) + window.location.hash)
}

// ── Interface strings ──────────────────────────────────────────────────────

export interface UIText {
  docTitle:          string
  langSwitch:        string   // accessible name of the switch
  about:             string
  title:             string
  subtitle:          string
  creditOriginal:    string   // text before the original author's name
  creditAdded:       string   // text after it: what this copy adds
  todayInHistory:    string
  taiwanTime:        string
  martialLawPeriod:  string
  martialLawNow:     (index: number) => string
  martialLawLabels:  Record<number, string>
  all:               string
  before:            string
  after:             string
  region:            string
  timeline:          string
  swimlane:          string
  hour:              (h: string) => string
  time:              (h: number, m: number) => string
  // `full` always includes the year; otherwise 1947 is left out to save room
  date:              (y: number, m: number, d: number, full: boolean) => string
  sep:               string   // between a city and a place, and in the banner
  martialLawKeyword: string   // the words boxed in the event that declares it
  names:             Record<string, string>   // regions and cities; missing = keep the Chinese
  copyLink:          string
  copied:            string
  original:          string
  originalMandarin:  string
  originalReport:    string
  sourcePrefix:      string
  author:            string
  publisher:         string
  viewInTimeline:    string
  jumpToCurrent:     string
  now:               string
  close:             string
}

const pad = (m: number) => m.toString().padStart(2, '0')

const cjkDate = (y: number, m: number, d: number, full: boolean) =>
  (full || y !== 1947) ? `${y}年${m}月${d}日` : `${m}月${d}日`

const clock12 = (h: number) => h % 12 === 0 ? 12 : h % 12

const EN_MONTHS = 'January February March April May June July August September October November December'.split(' ')
const DE_MONTHS = 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split(' ')
const DE_SHORT  = 'Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez.'.split(' ')
const FR_MONTHS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ')
const FR_SHORT  = 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'.split(' ')

// Spellings shared by English, German and French
const LATIN_NAMES: Record<string, string> = {
  '台北': 'Taipei', '基隆': 'Keelung', '宜蘭': 'Yilan', '桃園': 'Taoyuan', '新竹': 'Hsinchu', '苗栗': 'Miaoli',
  '台中': 'Taichung', '彰化': 'Changhua', '南投': 'Nantou', '雲林': 'Yunlin', '嘉義': 'Chiayi',
  '台南': 'Tainan', '高雄': 'Kaohsiung', '屏東': 'Pingtung', '花蓮': 'Hualien', '台東': 'Taitung', '澎湖': 'Penghu',
  '台北市': 'Taipei', '基隆市': 'Keelung', '新竹市': 'Hsinchu', '台中市': 'Taichung', '嘉義市': 'Chiayi',
  '台南市': 'Tainan', '高雄市': 'Kaohsiung', '淡水': 'Tamsui', '埔里': 'Puli', '旗山': 'Cishan',
}

export const UI: Record<Lang, UIText> = {
  zh: {
    docTitle:         '二二八事件時間軸・228 Massacre Timeline',
    langSwitch:       '語言',
    about:            '關於',
    title:            '二二八大屠殺事件時間軸',
    subtitle:         '1947年2月27日—5月16日・台灣',
    creditOriginal:   '原作網站：',
    creditAdded:      '・本版新增：七種語言翻譯',
    todayInHistory:   '歷史上的今天',
    taiwanTime:       '台灣時間',
    martialLawPeriod: '戒嚴期間',
    martialLawNow:    i => `⚠ 第${i === 1 ? '一' : '二'}次戒嚴中`,
    martialLawLabels: { 1: '台北市臨時戒嚴令', 2: '全省戒嚴令' },
    all:              '全部',
    before:           '事件前',
    after:            '事件後',
    region:           '地區',
    timeline:         '時間軸',
    swimlane:         '並行',
    hour:             h => `${h}時`,
    time:             (h, m) => {
      const dh = h === 0 ? 12 : h > 12 ? h - 12 : h
      return `${h < 12 ? '上午' : '下午'}${dh}:${pad(m)}`
    },
    date:             cjkDate,
    sep:              '・',
    martialLawKeyword: '宣布戒嚴',
    names:            {},
    copyLink:         '複製連結',
    copied:           '✓ 已複製',
    original:         '原文',
    originalMandarin: '中文',
    originalReport:   '報告原文',
    sourcePrefix:     '資料來源：',
    author:           '著者',
    publisher:        '出版',
    viewInTimeline:   '在時間軸中查看 →',
    jumpToCurrent:    '跳至當前事件',
    now:              '現在',
    close:            '關閉',
  },
  taigi: {
    docTitle:         '二二八事件時間軸・台文',
    langSwitch:       '語言',
    about:            '紹介',
    title:            '二二八大屠殺事件時間軸',
    subtitle:         '1947年2月27日—5月16日・台灣',
    creditOriginal:   '原作網站：',
    creditAdded:      '・本版加ê：7種語言ê翻譯',
    todayInHistory:   '歷史上ê今á日',
    taiwanTime:       '台灣時間',
    martialLawPeriod: '戒嚴期間',
    martialLawNow:    i => `⚠ 第${i === 1 ? '一' : '二'}pái戒嚴中`,
    martialLawLabels: { 1: '台北市臨時戒嚴令', 2: '全省戒嚴令' },
    all:              '全部',
    before:           '事件進前',
    after:            '事件了後',
    region:           '所在',
    timeline:         '時間軸',
    swimlane:         '並排',
    hour:             h => `${Number(h)}點`,
    // Taigi names the part of the day, not just a.m./p.m.
    time:             (h, m) => {
      const part = h < 5 ? '半暝' : h < 12 ? '頂晡' : h === 12 ? '中晝' : h < 18 ? '下晡' : '暗時'
      const dh   = h === 0 ? 12 : h > 12 ? h - 12 : h
      return `${part}${dh}:${pad(m)}`
    },
    date:             cjkDate,
    sep:              '・',
    martialLawKeyword: '宣布戒嚴',
    names:            {},
    copyLink:         '複製連結',
    copied:           '✓ 複製好--ah',
    original:         '原文',
    originalMandarin: '中文原文',
    originalReport:   '報告原文',
    sourcePrefix:     '資料來源：',
    author:           '作者',
    publisher:        '出版',
    viewInTimeline:   '去時間軸看 →',
    jumpToCurrent:    '跳去chit-má ê事件',
    now:              'Chit-má',
    close:            '關掉',
  },
  en: {
    docTitle:         '228 Massacre Timeline',
    langSwitch:       'Language',
    about:            'About',
    title:            '228 Massacre Timeline',
    subtitle:         'February 27 – May 16, 1947 · Taiwan',
    creditOriginal:   'Original site: ',
    creditAdded:      ' · English version translated by AI, not proofread',
    todayInHistory:   'On this day',
    taiwanTime:       'Taiwan time',
    martialLawPeriod: 'Martial law period',
    martialLawNow:    i => `⚠ ${i === 1 ? 'First' : 'Second'} period of martial law`,
    martialLawLabels: { 1: 'Temporary martial law in Taipei', 2: 'Martial law across the province' },
    all:              'All',
    before:           'Before',
    after:            'After',
    region:           'Area',
    timeline:         'Timeline',
    swimlane:         'By area',
    hour:             h => `${h}:00`,
    time:             (h, m) => `${clock12(h)}:${pad(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`,
    date:             (y, m, d, full) => (full || y !== 1947) ? `${EN_MONTHS[m - 1]} ${d}, ${y}` : `${EN_MONTHS[m - 1].slice(0, 3)} ${d}`,
    sep:              ' · ',
    martialLawKeyword: 'declared martial law',
    names:            { ...LATIN_NAMES, '北部': 'North', '中部': 'Central', '南部': 'South', '東部': 'East', '其他': 'Other', '桃園縣': 'Taoyuan County', '新竹縣': 'Hsinchu County' },
    copyLink:         'Copy link',
    copied:           '✓ Copied',
    original:         'Original text',
    originalMandarin: 'Mandarin original',
    originalReport:   'Text of the report',
    sourcePrefix:     'Source: ',
    author:           'Author',
    publisher:        'Publisher',
    viewInTimeline:   'See in the timeline →',
    jumpToCurrent:    'Jump to the current event',
    now:              'Now',
    close:            'Close',
  },
  ja: {
    docTitle:         '二二八事件タイムライン',
    langSwitch:       '言語',
    about:            'このサイトについて',
    title:            '二二八大虐殺事件タイムライン',
    subtitle:         '1947年2月27日〜5月16日・台湾',
    creditOriginal:   '原作サイト：',
    creditAdded:      '・日本語版はAI翻訳（未校正）',
    todayInHistory:   '歴史の中の今日',
    taiwanTime:       '台湾時間',
    martialLawPeriod: '戒厳期間',
    martialLawNow:    i => `⚠ 第${i}次戒厳中`,
    martialLawLabels: { 1: '台北市臨時戒厳令', 2: '全省戒厳令' },
    all:              'すべて',
    before:           '事件前',
    after:            '事件後',
    region:           '地域',
    timeline:         '時系列',
    swimlane:         '地域別',
    hour:             h => `${Number(h)}時`,
    time:             (h, m) => `${h < 12 ? '午前' : '午後'}${h % 12}:${pad(m)}`,
    date:             cjkDate,
    sep:              '・',
    martialLawKeyword: '戒厳を布告',
    names:            { '其他': 'その他', '桃園縣': '桃園県', '新竹縣': '新竹県' },
    copyLink:         'リンクをコピー',
    copied:           '✓ コピーしました',
    original:         '原文',
    originalMandarin: '中国語の原文',
    originalReport:   '報告書の原文',
    sourcePrefix:     '出典：',
    author:           '著者',
    publisher:        '発行',
    viewInTimeline:   '時系列で見る →',
    jumpToCurrent:    '現在の出来事へ移動',
    now:              '現在',
    close:            '閉じる',
  },
  ko: {
    docTitle:         '2·28 사건 타임라인',
    langSwitch:       '언어',
    about:            '소개',
    title:            '2·28 대학살 타임라인',
    subtitle:         '1947년 2월 27일 ~ 5월 16일 · 대만',
    creditOriginal:   '원작 사이트: ',
    creditAdded:      ' · 한국어판은 AI 번역(미교정)',
    todayInHistory:   '역사 속 오늘',
    taiwanTime:       '대만 시간',
    martialLawPeriod: '계엄 기간',
    martialLawNow:    i => `⚠ 제${i}차 계엄 중`,
    martialLawLabels: { 1: '타이베이시 임시계엄령', 2: '성 전역 계엄령' },
    all:              '전체',
    before:           '사건 전',
    after:            '사건 후',
    region:           '지역',
    timeline:         '시간순',
    swimlane:         '지역별',
    hour:             h => `${Number(h)}시`,
    time:             (h, m) => `${h < 12 ? '오전' : '오후'} ${clock12(h)}:${pad(m)}`,
    date:             (y, m, d, full) => (full || y !== 1947) ? `${y}년 ${m}월 ${d}일` : `${m}월 ${d}일`,
    sep:              ' · ',
    martialLawKeyword: '계엄을 선포',
    names:            {
      '北部': '북부', '中部': '중부', '南部': '남부', '東部': '동부', '其他': '기타',
      '台北': '타이베이', '基隆': '지룽', '宜蘭': '이란', '桃園': '타오위안', '新竹': '신주', '苗栗': '먀오리',
      '台中': '타이중', '彰化': '장화', '南投': '난터우', '雲林': '윈린', '嘉義': '자이',
      '台南': '타이난', '高雄': '가오슝', '屏東': '핑둥', '花蓮': '화롄', '台東': '타이둥', '澎湖': '펑후',
      '台北市': '타이베이시', '基隆市': '지룽시', '桃園縣': '타오위안현', '新竹縣': '신주현', '新竹市': '신주시',
      '台中市': '타이중시', '嘉義市': '자이시', '台南市': '타이난시', '高雄市': '가오슝시',
      '淡水': '단수이', '埔里': '푸리', '旗山': '치산',
    },
    copyLink:         '링크 복사',
    copied:           '✓ 복사됨',
    original:         '원문',
    originalMandarin: '중국어 원문',
    originalReport:   '보고서 원문',
    sourcePrefix:     '출처: ',
    author:           '저자',
    publisher:        '발행',
    viewInTimeline:   '시간순으로 보기 →',
    jumpToCurrent:    '현재 사건으로 이동',
    now:              '지금',
    close:            '닫기',
  },
  yue: {
    docTitle:         '二二八事件時間線・香港文',
    langSwitch:       '語言',
    about:            '關於',
    title:            '二二八大屠殺事件時間線',
    subtitle:         '1947年2月27日—5月16日・台灣',
    creditOriginal:   '原作網站：',
    creditAdded:      '・香港文版由AI翻譯，未經校對',
    todayInHistory:   '歷史上嘅今日',
    taiwanTime:       '台灣時間',
    martialLawPeriod: '戒嚴期間',
    martialLawNow:    i => `⚠ 第${i === 1 ? '一' : '二'}次戒嚴中`,
    martialLawLabels: { 1: '台北市臨時戒嚴令', 2: '全省戒嚴令' },
    all:              '全部',
    before:           '事件之前',
    after:            '事件之後',
    region:           '地區',
    timeline:         '時間線',
    swimlane:         '並排',
    hour:             h => `${Number(h)}點`,
    time:             (h, m) => {
      const part = h < 6 ? '凌晨' : h < 12 ? '朝早' : h === 12 ? '中午' : h < 18 ? '下晝' : '夜晚'
      return `${part}${clock12(h)}:${pad(m)}`
    },
    date:             cjkDate,
    sep:              '・',
    martialLawKeyword: '宣布戒嚴',
    names:            {},
    copyLink:         '複製連結',
    copied:           '✓ 複製咗',
    original:         '原文',
    originalMandarin: '中文原文',
    originalReport:   '報告原文',
    sourcePrefix:     '資料來源：',
    author:           '作者',
    publisher:        '出版',
    viewInTimeline:   '去時間線睇 →',
    jumpToCurrent:    '跳去而家嘅事件',
    now:              '而家',
    close:            '閂咗佢',
  },
  de: {
    docTitle:         'Zeitleiste des 228-Massakers',
    langSwitch:       'Sprache',
    about:            'Info',
    title:            'Zeitleiste des 228-Massakers',
    subtitle:         '27. Februar – 16. Mai 1947 · Taiwan',
    creditOriginal:   'Originalseite: ',
    creditAdded:      ' · deutsche Fassung von KI übersetzt, nicht Korrektur gelesen',
    todayInHistory:   'Heute in der Geschichte',
    taiwanTime:       'Zeit in Taiwan',
    martialLawPeriod: 'Zeit des Kriegsrechts',
    martialLawNow:    i => `⚠ ${i === 1 ? 'Erstes' : 'Zweites'} Kriegsrecht`,
    martialLawLabels: { 1: 'Vorübergehendes Kriegsrecht in Taipei', 2: 'Kriegsrecht in der ganzen Provinz' },
    all:              'Alle',
    before:           'Davor',
    after:            'Danach',
    region:           'Gebiet',
    timeline:         'Zeitleiste',
    swimlane:         'Nach Gebiet',
    hour:             h => `${Number(h)} Uhr`,
    time:             (h, m) => m === 0 ? `${h} Uhr` : `${h}.${pad(m)} Uhr`,
    date:             (y, m, d, full) => (full || y !== 1947) ? `${d}. ${DE_MONTHS[m - 1]} ${y}` : `${d}. ${DE_SHORT[m - 1]}`,
    sep:              ' · ',
    martialLawKeyword: 'das Kriegsrecht',
    names:            { ...LATIN_NAMES, '北部': 'Norden', '中部': 'Mitte', '南部': 'Süden', '東部': 'Osten', '其他': 'Sonstige', '桃園縣': 'Kreis Taoyuan', '新竹縣': 'Kreis Hsinchu' },
    copyLink:         'Link kopieren',
    copied:           '✓ Kopiert',
    original:         'Originaltext',
    originalMandarin: 'Chinesisches Original',
    originalReport:   'Originaltext des Berichts',
    sourcePrefix:     'Quelle: ',
    author:           'Autor',
    publisher:        'Verlag',
    viewInTimeline:   'In der Zeitleiste ansehen →',
    jumpToCurrent:    'Zum aktuellen Ereignis',
    now:              'Jetzt',
    close:            'Schließen',
  },
  fr: {
    docTitle:         'Chronologie du Massacre du 28 février',
    langSwitch:       'Langue',
    about:            'À propos',
    title:            'Chronologie du Massacre du 28 février',
    subtitle:         '27 février – 16 mai 1947 · Taïwan',
    creditOriginal:   'Site d’origine : ',
    creditAdded:      ' · version française traduite par IA, non relue',
    todayInHistory:   'Ce jour dans l’histoire',
    taiwanTime:       'Heure de Taïwan',
    martialLawPeriod: 'Période de loi martiale',
    martialLawNow:    i => `⚠ ${i === 1 ? 'Première' : 'Seconde'} période de loi martiale`,
    martialLawLabels: { 1: 'Loi martiale temporaire à Taipei', 2: 'Loi martiale dans toute la province' },
    all:              'Tout',
    before:           'Avant',
    after:            'Après',
    region:           'Zone',
    timeline:         'Chronologie',
    swimlane:         'Par zone',
    hour:             h => `${Number(h)} h`,
    time:             (h, m) => m === 0 ? `${h} h` : `${h} h ${pad(m)}`,
    date:             (y, m, d, full) => {
      const day = d === 1 ? '1er' : `${d}`
      return (full || y !== 1947) ? `${day} ${FR_MONTHS[m - 1]} ${y}` : `${day} ${FR_SHORT[m - 1]}`
    },
    sep:              ' · ',
    martialLawKeyword: 'proclama la loi martiale',
    names:            { ...LATIN_NAMES, '北部': 'Nord', '中部': 'Centre', '南部': 'Sud', '東部': 'Est', '其他': 'Autre', '桃園縣': 'Comté de Taoyuan', '新竹縣': 'Comté de Hsinchu' },
    copyLink:         'Copier le lien',
    copied:           '✓ Copié',
    original:         'Texte original',
    originalMandarin: 'Original chinois',
    originalReport:   'Texte du rapport',
    sourcePrefix:     'Source : ',
    author:           'Auteur',
    publisher:        'Éditeur',
    viewInTimeline:   'Voir dans la chronologie →',
    jumpToCurrent:    'Aller à l’événement en cours',
    now:              'Maintenant',
    close:            'Fermer',
  },
}
