// Interface text and language handling.
//
// 'zh'    — 中文, the original site text
// 'taigi' — 台文 in Hàn-lô (Hanji mixed with Pe̍h-ōe-jī)
//
// Event text is not kept here. The Mandarin source stays in
// public/sources/<id>/timeline.csv and the Taigi version is beside it in
// public/sources/<id>/timeline.taigi.csv, matched by event_id.

export type Lang = 'zh' | 'taigi'

export const LANGS: { id: Lang; label: string; htmlLang: string }[] = [
  { id: 'zh',    label: '中文', htmlLang: 'zh-TW' },
  { id: 'taigi', label: '台文', htmlLang: 'nan-TW' },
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

export function applyLang(lang: Lang): void {
  document.documentElement.lang = LANGS.find(l => l.id === lang)!.htmlLang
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

export const UI: Record<Lang, UIText> = {
  zh: {
    docTitle:         '二二八事件時間軸・228 Massacre Timeline',
    langSwitch:       '語言',
    about:            '關於',
    title:            '二二八大屠殺事件時間軸',
    subtitle:         '1947年2月27日—5月16日・台灣',
    creditOriginal:   '原作網站：',
    creditAdded:      '・本版新增：台文翻譯',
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
    creditAdded:      '・本版加ê：台文翻譯',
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
}
