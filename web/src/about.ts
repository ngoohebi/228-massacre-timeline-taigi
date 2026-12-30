// Text of the About dialog and the source dialogs, in every language.
//
// The Mandarin book titles, authors and publishers are kept as published;
// the other languages add a translation beside them.

import type { Lang } from './i18n'

export interface SourceText {
  label:       string   // badge on each event
  title:       string
  author:      string
  publisher:   string
  description: string
  links:       string[] // link texts, in the order of SOURCE_LINKS
}

export const SOURCE_IDS = ['ey-1992', 'mmf2025']

export const SOURCE_LINKS: Record<string, string[]> = {
  'ey-1992': ['https://www.228.org.tw/incident-research1', 'https://www.kobo.com/tw/zh/ebook/GcO8yoYwjzSAmClmFn8INA'],
  'mmf2025': ['https://www.228.org.tw/', 'https://www.kobo.com/tw/zh/ebook/ig97vlbaaz65yvbafnjhfa'],
}

export interface AboutText {
  title:          string
  intro:          string
  eyHeading:      string
  eyMeta:         string
  eyEbookMeta:    string
  mmfHeading:     string
  mmfMeta:        string
  mmfEbookMeta:   string
  ebook:          string
  notices:        string[]
  projectHeading: string
  originalMeta:   string
  thisRepo:       string
  thisMeta:       string
}

const EY_TITLE  = '「二二八事件」研究報告'
const MMF_TITLE = '二二八事件責任歸屬研究報告'
const FOUNDATION = '財團法人二二八事件紀念基金會'
const ISBN = 'ISBN 978-626-995-170-3'

const ZH_LINKS = {
  ey:  [`行政院《「二二八事件」研究報告》摘要 - ${FOUNDATION}`, `行政院「二二八事件」研究報告 - 電子書（Kobo）${ISBN}`],
  mmf: [FOUNDATION, `二二八事件責任歸屬研究報告 - 電子書（Kobo）${ISBN}`],
}

export const SOURCE_TEXT: Record<Lang, Record<string, SourceText>> = {
  zh: {
    'ey-1992': {
      label: '行政院1992報告', title: EY_TITLE, author: '行政院研究二二八事件小組', publisher: FOUNDATION, links: ZH_LINKS.ey,
      description: '1991年行政院成立二二八研究小組，重新撰寫二二八事件調查報告，於1992年2月公開內容。此報告已修改過去「暴動」、「暴民」之說，對事件發生的經過敘述詳細，但囿於當時政治環境，未能觸及二二八責任歸屬的問題。',
    },
    'mmf2025': {
      label: '基金會2005報告', title: MMF_TITLE, author: FOUNDATION, publisher: FOUNDATION, links: ZH_LINKS.mmf,
      description: '財團法人二二八事件紀念基金會於2025年重新出版之二二八責任歸屬研究報告版本。',
    },
  },
  taigi: {
    'ey-1992': {
      label: '行政院1992報告', title: EY_TITLE, author: '行政院研究二二八事件小組', publisher: FOUNDATION, links: ZH_LINKS.ey,
      description: '1991年行政院成立二二八研究小組，重寫二二八事件ê調查報告，1992年2月公開內容。Chit份報告已經改掉過去「暴動」、「暴民」ê講法，對事件發生ê經過講kah chin詳細，m̄-koh受hit時ê政治環境限制，無去chhap tio̍h二二八責任歸屬ê問題。',
    },
    'mmf2025': {
      label: '基金會2005報告', title: MMF_TITLE, author: FOUNDATION, publisher: FOUNDATION, links: ZH_LINKS.mmf,
      description: '財團法人二二八事件紀念基金會tī 2025年重新出版ê二二八責任歸屬研究報告版本。',
    },
  },
  en: {
    'ey-1992': {
      label: 'Executive Yuan 1992',
      title: `Research Report on the 228 Incident (${EY_TITLE})`,
      author: 'Executive Yuan research group on the 228 Incident',
      publisher: 'Memorial Foundation of 228',
      description: 'In 1991 the Executive Yuan set up a 228 research group to write a new report of inquiry into the 228 Incident, which was made public in February 1992. The report dropped the earlier terms “riot” and “mob” and describes the course of events in detail, but in the political climate of the time it could not address the question of who was responsible.',
      links: ['Summary of the report, Memorial Foundation of 228 (in Chinese)', `E-book, Kobo (in Chinese), ${ISBN}`],
    },
    'mmf2025': {
      label: 'Foundation 2005',
      title: `Research Report on Responsibility for the 228 Incident (${MMF_TITLE})`,
      author: 'Memorial Foundation of 228',
      publisher: 'Memorial Foundation of 228',
      description: 'The edition of the research report on responsibility for the 228 Incident that the Memorial Foundation of 228 republished in 2025.',
      links: ['Memorial Foundation of 228', `E-book, Kobo (in Chinese), ${ISBN}`],
    },
  },
  ja: {
    'ey-1992': {
      label: '行政院1992年報告',
      title: `『「二二八事件」研究報告』`,
      author: '行政院「二二八事件」研究小組',
      publisher: '財団法人二二八事件紀念基金会',
      description: '1991年、行政院は二二八研究小組を設け、二二八事件の調査報告を書き改めて、1992年2月に内容を公開した。この報告は、それまでの「暴動」「暴民」という言い方を改め、事件の経過を詳しく述べているが、当時の政治環境の制約から、二二八事件の責任の所在という問題には踏み込めなかった。',
      links: ['報告書の要旨（中国語）・財団法人二二八事件紀念基金会', `電子書籍（Kobo、中国語）${ISBN}`],
    },
    'mmf2025': {
      label: '基金会2005年報告',
      title: `『二二八事件責任帰属研究報告』`,
      author: '財団法人二二八事件紀念基金会',
      publisher: '財団法人二二八事件紀念基金会',
      description: '財団法人二二八事件紀念基金会が2025年に再刊した、二二八事件の責任の所在に関する研究報告の版。',
      links: ['財団法人二二八事件紀念基金会', `電子書籍（Kobo、中国語）${ISBN}`],
    },
  },
  ko: {
    'ey-1992': {
      label: '행정원 1992년 보고',
      title: `《‘2·28 사건’ 연구보고》(${EY_TITLE})`,
      author: '행정원 2·28 사건 연구소조',
      publisher: '재단법인 2·28사건기념기금회',
      description: '1991년 행정원은 2·28 연구소조를 만들어 2·28 사건 조사 보고서를 다시 쓰게 하고, 1992년 2월 그 내용을 공개했다. 이 보고서는 과거의 ‘폭동’, ‘폭민’이라는 표현을 고치고 사건의 경과를 자세히 서술했으나, 당시 정치 환경의 제약으로 2·28의 책임 소재 문제는 다루지 못했다.',
      links: ['보고서 요약(중국어) - 재단법인 2·28사건기념기금회', `전자책(Kobo, 중국어) ${ISBN}`],
    },
    'mmf2025': {
      label: '기금회 2005년 보고',
      title: `《2·28 사건 책임 귀속 연구보고》(${MMF_TITLE})`,
      author: '재단법인 2·28사건기념기금회',
      publisher: '재단법인 2·28사건기념기금회',
      description: '재단법인 2·28사건기념기금회가 2025년에 다시 펴낸 2·28 책임 귀속 연구보고서 판본.',
      links: ['재단법인 2·28사건기념기금회', `전자책(Kobo, 중국어) ${ISBN}`],
    },
  },
  yue: {
    'ey-1992': {
      label: '行政院1992報告', title: EY_TITLE, author: '行政院研究二二八事件小組', publisher: FOUNDATION, links: ZH_LINKS.ey,
      description: '1991年行政院成立二二八研究小組，重新撰寫二二八事件調查報告，喺1992年2月公開內容。呢份報告改咗以前「暴動」、「暴民」嘅講法，對事件發生嘅經過講得好詳細，但係受當時政治環境限制，未能夠觸及二二八責任歸屬嘅問題。',
    },
    'mmf2025': {
      label: '基金會2005報告', title: MMF_TITLE, author: FOUNDATION, publisher: FOUNDATION, links: ZH_LINKS.mmf,
      description: '財團法人二二八事件紀念基金會喺2025年重新出版嘅二二八責任歸屬研究報告版本。',
    },
  },
  de: {
    'ey-1992': {
      label: 'Exekutiv-Yuan 1992',
      title: `Forschungsbericht zum 228-Zwischenfall (${EY_TITLE})`,
      author: 'Arbeitsgruppe des Exekutiv-Yuan zur Erforschung des 228-Zwischenfalls',
      publisher: 'Memorial Foundation of 228',
      description: '1991 setzte der Exekutiv-Yuan eine Arbeitsgruppe ein, die einen neuen Untersuchungsbericht zum 228-Zwischenfall verfasste; im Februar 1992 wurde er veröffentlicht. Der Bericht rückte von den früheren Bezeichnungen „Aufruhr“ und „Mob“ ab und schildert den Verlauf der Ereignisse ausführlich. Unter den damaligen politischen Verhältnissen konnte er die Frage der Verantwortung jedoch nicht behandeln.',
      links: ['Zusammenfassung des Berichts, Memorial Foundation of 228 (chinesisch)', `E-Book, Kobo (chinesisch), ${ISBN}`],
    },
    'mmf2025': {
      label: 'Stiftung 2005',
      title: `Forschungsbericht zur Verantwortung für den 228-Zwischenfall (${MMF_TITLE})`,
      author: 'Memorial Foundation of 228',
      publisher: 'Memorial Foundation of 228',
      description: 'Die 2025 von der Memorial Foundation of 228 neu herausgegebene Ausgabe des Forschungsberichts zur Verantwortung für den 228-Zwischenfall.',
      links: ['Memorial Foundation of 228', `E-Book, Kobo (chinesisch), ${ISBN}`],
    },
  },
  fr: {
    'ey-1992': {
      label: 'Yuan exécutif 1992',
      title: `Rapport de recherche sur l’Incident du 28 février (${EY_TITLE})`,
      author: 'Groupe de travail du Yuan exécutif sur l’Incident du 28 février',
      publisher: 'Memorial Foundation of 228',
      description: 'En 1991, le Yuan exécutif créa un groupe de travail chargé de rédiger un nouveau rapport d’enquête sur l’Incident du 28 février, rendu public en février 1992. Ce rapport abandonna les termes d’« émeute » et d’« émeutiers » employés jusque-là et retrace en détail le déroulement des faits, mais, dans le contexte politique de l’époque, il ne put aborder la question des responsabilités.',
      links: ['Résumé du rapport, Memorial Foundation of 228 (en chinois)', `Livre numérique, Kobo (en chinois), ${ISBN}`],
    },
    'mmf2025': {
      label: 'Fondation 2005',
      title: `Rapport de recherche sur les responsabilités dans l’Incident du 28 février (${MMF_TITLE})`,
      author: 'Memorial Foundation of 228',
      publisher: 'Memorial Foundation of 228',
      description: 'L’édition du rapport de recherche sur les responsabilités dans l’Incident du 28 février, republiée en 2025 par la Memorial Foundation of 228.',
      links: ['Memorial Foundation of 228', `Livre numérique, Kobo (en chinois), ${ISBN}`],
    },
  },
}

export const ABOUT: Record<Lang, AboutText> = {
  zh: {
    title:          '關於本站',
    intro:          '本站為非商業、教育性質之歷史資料整理，時間軸內容依據以下來源整理：',
    eyHeading:      '行政院1992報告版',
    eyMeta:         '著者：行政院研究二二八事件小組／出版：財團法人二二八事件紀念基金會',
    eyEbookMeta:    'ISBN 978-626-995-170-3・行政院版原著作成於1992年',
    mmfHeading:     '基金會2005報告版',
    mmfMeta:        '著者：財團法人二二八事件紀念基金會／初版：2006年2月',
    mmfEbookMeta:   ISBN,
    ebook:          '電子書版本（Kobo）',
    notices:        ['本站依著作權法第65條（合理使用）原則引用原著作片段，原著作之著作權仍歸屬於財團法人二二八事件紀念基金會及原著作者。'],
    projectHeading: '原作與本版',
    originalMeta:   '原作者 Louie Lu：網站設計、程式與時間軸資料整理（BSD 3-Clause Clear 授權）',
    thisRepo:       '本版原始碼',
    thisMeta:       '本版在原作上新增：台文、英文、日文、韓文、香港文、德文、法文翻譯（AI 翻譯，未經人工校對）與語言切換',
  },
  taigi: {
    title:          '本站紹介',
    intro:          '本站是非商業、教育性質ê歷史資料整理，時間軸ê內容照下kha chia ê來源整理：',
    eyHeading:      '行政院1992報告版',
    eyMeta:         '作者：行政院研究二二八事件小組／出版：財團法人二二八事件紀念基金會',
    eyEbookMeta:    'ISBN 978-626-995-170-3・行政院版ê原著是1992年寫ê',
    mmfHeading:     '基金會2005報告版',
    mmfMeta:        '作者：財團法人二二八事件紀念基金會／初版：2006年2月',
    mmfEbookMeta:   ISBN,
    ebook:          '電子書版本（Kobo）',
    notices:        [
      '台文版用漢羅寫，羅馬字是白話字（POJ）。台文ê翻譯是電腦（AI）翻ê，iáu未經過人校對，可能有m̄-tio̍h ê所在。若kap中文原文無kāng，請以中文原文為準：ta̍k條事件下kha lóng ē-sái開「中文原文」來對照。',
      '本站照著作權法第65條（合理使用）ê原則引用原著ê片段，原著ê著作權iáu是屬財團法人二二八事件紀念基金會kap原作者。',
    ],
    projectHeading: '原作kap本版',
    originalMeta:   '原作者 Louie Lu：網站設計、程式kap時間軸資料整理（BSD 3-Clause Clear授權）',
    thisRepo:       '本版ê程式碼',
    thisMeta:       '本版tī原作頂懸加ê：台文、英文、日文、韓文、香港文、德文、法文ê翻譯（AI翻ê，iáu未經過人校對）kap語言切換',
  },
  en: {
    title:          'About this site',
    intro:          'This is a non-commercial, educational collection of historical material. The timeline is based on these sources:',
    eyHeading:      'Executive Yuan report, 1992',
    eyMeta:         'Author: Executive Yuan research group on the 228 Incident / Publisher: Memorial Foundation of 228',
    eyEbookMeta:    'In Chinese · ISBN 978-626-995-170-3 · the Executive Yuan report was written in 1992',
    mmfHeading:     'Foundation report, 2005',
    mmfMeta:        'Author: Memorial Foundation of 228 / First edition: February 2006',
    mmfEbookMeta:   `In Chinese · ${ISBN}`,
    ebook:          'E-book (Kobo)',
    notices:        [
      'The English version was translated from the Mandarin by computer (AI). Nobody has proofread it yet, so it may contain mistakes. Where it differs from the Mandarin original, go by the original: open “Mandarin original” under any event to compare. People’s names are in the Wade-Giles style common in Taiwan and may differ from the spelling a person used.',
      'Passages from the original works are quoted under Article 65 (fair use) of Taiwan’s Copyright Act. Copyright in those works remains with the Memorial Foundation of 228 and their authors.',
    ],
    projectHeading: 'The original and this version',
    originalMeta:   'By Louie Lu: site design, code and timeline data (BSD 3-Clause Clear License)',
    thisRepo:       'Source code of this version',
    thisMeta:       'Added here: Taigi, English, Japanese, Korean, Hong Kong Cantonese, German and French translations (by AI, not yet proofread) and the language menu',
  },
  ja: {
    title:          'このサイトについて',
    intro:          '本サイトは、非営利・教育目的で歴史資料をまとめたものです。内容は次の資料に基づいています。',
    eyHeading:      '行政院1992年報告版',
    eyMeta:         '著者：行政院「二二八事件」研究小組／発行：財団法人二二八事件紀念基金会',
    eyEbookMeta:    '中国語・ISBN 978-626-995-170-3・行政院版の原著は1992年に成立',
    mmfHeading:     '基金会2005年報告版',
    mmfMeta:        '著者：財団法人二二八事件紀念基金会／初版：2006年2月',
    mmfEbookMeta:   `中国語・${ISBN}`,
    ebook:          '電子書籍版（Kobo）',
    notices:        [
      '日本語版は、中国語の原文をコンピューター（AI）が翻訳したものです。まだ人の校正を受けておらず、誤りが含まれている可能性があります。原文と食い違う場合は原文を優先してください。各項目の下の「中国語の原文」を開くと、原文と照らし合わせることができます。',
      '本サイトは、台湾の著作権法第65条（合理的使用）に基づいて原著の一部を引用しています。原著の著作権は、財団法人二二八事件紀念基金会および原著者に帰属します。',
    ],
    projectHeading: '原作とこの版',
    originalMeta:   '原作者 Louie Lu：サイトのデザイン、プログラム、時系列データの整理（BSD 3-Clause Clear ライセンス）',
    thisRepo:       'この版のソースコード',
    thisMeta:       'この版で加えたもの：台湾語・英語・日本語・韓国語・香港の広東語・ドイツ語・フランス語の翻訳（AI翻訳、未校正）と言語の切り替え',
  },
  ko: {
    title:          '이 사이트 소개',
    intro:          '이 사이트는 비영리·교육 목적으로 역사 자료를 정리한 것입니다. 타임라인의 내용은 다음 자료를 바탕으로 합니다.',
    eyHeading:      '행정원 1992년 보고서',
    eyMeta:         '저자: 행정원 2·28 사건 연구소조 / 발행: 재단법인 2·28사건기념기금회',
    eyEbookMeta:    '중국어 · ISBN 978-626-995-170-3 · 행정원판 원저는 1992년에 작성됨',
    mmfHeading:     '기금회 2005년 보고서',
    mmfMeta:        '저자: 재단법인 2·28사건기념기금회 / 초판: 2006년 2월',
    mmfEbookMeta:   `중국어 · ${ISBN}`,
    ebook:          '전자책(Kobo)',
    notices:        [
      '한국어판은 중국어 원문을 컴퓨터(AI)가 번역한 것입니다. 아직 사람이 교정하지 않아 잘못된 부분이 있을 수 있습니다. 원문과 다를 때는 원문을 기준으로 삼아 주십시오. 각 사건 아래의 ‘중국어 원문’을 열면 비교해 볼 수 있습니다.',
      '이 사이트는 대만 저작권법 제65조(합리적 이용)에 따라 원저의 일부를 인용합니다. 원저의 저작권은 재단법인 2·28사건기념기금회와 원저자에게 있습니다.',
    ],
    projectHeading: '원작과 이 판',
    originalMeta:   '원작자 Louie Lu: 사이트 디자인, 프로그램, 타임라인 자료 정리(BSD 3-Clause Clear 라이선스)',
    thisRepo:       '이 판의 소스 코드',
    thisMeta:       '이 판에서 추가한 것: 대만어·영어·일본어·한국어·홍콩 광둥어·독일어·프랑스어 번역(AI 번역, 미교정)과 언어 전환',
  },
  yue: {
    title:          '關於本站',
    intro:          '本站係非商業、教育性質嘅歷史資料整理，時間線嘅內容係根據以下來源整理：',
    eyHeading:      '行政院1992報告版',
    eyMeta:         '作者：行政院研究二二八事件小組／出版：財團法人二二八事件紀念基金會',
    eyEbookMeta:    'ISBN 978-626-995-170-3・行政院版原著喺1992年寫成',
    mmfHeading:     '基金會2005報告版',
    mmfMeta:        '作者：財團法人二二八事件紀念基金會／初版：2006年2月',
    mmfEbookMeta:   ISBN,
    ebook:          '電子書版本（Kobo）',
    notices:        [
      '香港文版係由電腦（AI）根據中文原文翻譯，仲未經人手校對，可能會有錯。如果同中文原文有出入，請以中文原文為準：每條事件下面都可以打開「中文原文」對照。',
      '本站依照台灣著作權法第65條（合理使用）嘅原則引用原著片段，原著嘅著作權仍然屬於財團法人二二八事件紀念基金會同原作者。',
    ],
    projectHeading: '原作同本版',
    originalMeta:   '原作者 Louie Lu：網站設計、程式同時間線資料整理（BSD 3-Clause Clear 授權）',
    thisRepo:       '本版原始碼',
    thisMeta:       '本版喺原作上面加咗：台文、英文、日文、韓文、香港文、德文、法文翻譯（AI翻譯，未經人手校對）同語言切換',
  },
  de: {
    title:          'Über diese Seite',
    intro:          'Diese Seite ist eine nicht kommerzielle Zusammenstellung historischen Materials für Bildungszwecke. Die Zeitleiste stützt sich auf folgende Quellen:',
    eyHeading:      'Bericht des Exekutiv-Yuan, 1992',
    eyMeta:         'Autor: Arbeitsgruppe des Exekutiv-Yuan zur Erforschung des 228-Zwischenfalls / Verlag: Memorial Foundation of 228',
    eyEbookMeta:    'Chinesisch · ISBN 978-626-995-170-3 · der Bericht des Exekutiv-Yuan entstand 1992',
    mmfHeading:     'Bericht der Stiftung, 2005',
    mmfMeta:        'Autor: Memorial Foundation of 228 / Erstausgabe: Februar 2006',
    mmfEbookMeta:   `Chinesisch · ${ISBN}`,
    ebook:          'E-Book (Kobo)',
    notices:        [
      'Die deutsche Fassung wurde vom Computer (KI) aus dem Chinesischen übersetzt. Sie wurde noch von niemandem Korrektur gelesen und kann Fehler enthalten. Bei Abweichungen gilt das chinesische Original: Unter jedem Ereignis lässt es sich mit „Chinesisches Original“ zum Vergleich öffnen. Personennamen stehen in der in Taiwan üblichen Wade-Giles-Umschrift und können von der Schreibweise abweichen, die die Person selbst benutzte.',
      'Auszüge aus den Originalwerken werden nach Artikel 65 (angemessene Nutzung) des taiwanischen Urheberrechtsgesetzes zitiert. Die Rechte an den Werken verbleiben bei der Memorial Foundation of 228 und den Verfassern.',
    ],
    projectHeading: 'Das Original und diese Fassung',
    originalMeta:   'Von Louie Lu: Gestaltung, Programmcode und Daten der Zeitleiste (Lizenz BSD 3-Clause Clear)',
    thisRepo:       'Quellcode dieser Fassung',
    thisMeta:       'Hier ergänzt: Übersetzungen ins Taiwanische, Englische, Japanische, Koreanische, Hongkong-Kantonesische, Deutsche und Französische (KI, noch nicht Korrektur gelesen) und die Sprachauswahl',
  },
  fr: {
    title:          'À propos de ce site',
    intro:          'Ce site rassemble des documents historiques à des fins éducatives et non commerciales. La chronologie s’appuie sur les sources suivantes :',
    eyHeading:      'Rapport du Yuan exécutif, 1992',
    eyMeta:         'Auteur : groupe de travail du Yuan exécutif sur l’Incident du 28 février / Éditeur : Memorial Foundation of 228',
    eyEbookMeta:    'En chinois · ISBN 978-626-995-170-3 · le rapport du Yuan exécutif date de 1992',
    mmfHeading:     'Rapport de la Fondation, 2005',
    mmfMeta:        'Auteur : Memorial Foundation of 228 / Première édition : février 2006',
    mmfEbookMeta:   `En chinois · ${ISBN}`,
    ebook:          'Livre numérique (Kobo)',
    notices:        [
      'La version française a été traduite du chinois par ordinateur (IA). Personne ne l’a encore relue ; elle peut contenir des erreurs. En cas de différence, c’est l’original chinois qui fait foi : ouvrez « Original chinois » sous chaque événement pour comparer. Les noms de personnes suivent la transcription Wade-Giles courante à Taïwan et peuvent différer de la graphie employée par la personne elle-même.',
      'Les extraits des ouvrages originaux sont cités au titre de l’article 65 (usage loyal) de la loi taïwanaise sur le droit d’auteur. Les droits restent à la Memorial Foundation of 228 et aux auteurs.',
    ],
    projectHeading: 'L’original et cette version',
    originalMeta:   'Par Louie Lu : conception du site, code et données de la chronologie (licence BSD 3-Clause Clear)',
    thisRepo:       'Code source de cette version',
    thisMeta:       'Ajouts de cette version : traductions en taïwanais, anglais, japonais, coréen, cantonais de Hong Kong, allemand et français (par IA, non relues) et choix de la langue',
  },
}

export const REPORT_TITLES: Record<string, string> = { 'ey-1992': EY_TITLE, 'mmf2025': MMF_TITLE }
