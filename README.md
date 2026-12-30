# 二二八大屠殺事件時間軸・228 Massacre Timeline

**多語文版：台文（人工翻譯），英文／日文／韓文／香港文／德文／法文（AI翻譯）**

**感謝原中文版整理製作 → [mlouielu.github.io/228-massacre-timeline](https://mlouielu.github.io/228-massacre-timeline/)**

---

1947年2月27日至5月16日，二二八事件時間軸。依日期、地區逐條呈現史料記載，整合行政院1992年研究報告與二二八事件紀念基金會2005年責任歸屬報告。

[![](https://mlouielu.github.io/228-massacre-timeline/og-image.png)](https://mlouielu.github.io/228-massacre-timeline/)

| 時間軸 | 並行 |
|--------|------|
| ![Timeline view](assets/timeline.png) | ![Swimlane view](assets/swimlane.png) |

## 原作 Original project

本專案以 **[mlouielu/228-massacre-timeline](https://github.com/mlouielu/228-massacre-timeline)** 為基礎（原網站：[mlouielu.github.io/228-massacre-timeline](https://mlouielu.github.io/228-massacre-timeline/)）。

本站：[ngoohebi.github.io/228-massacre-timeline-taigi](https://ngoohebi.github.io/228-massacre-timeline-taigi/)

* **原作者 Louie Lu**：網站設計、程式與時間軸資料整理，以 BSD 3-Clause Clear 授權釋出（見 [LICENSE](LICENSE)）。
* **本版新增**：台文、英文、日文、韓文、香港文、德文、法文翻譯（AI 翻譯，未經人工校對）與語言切換。

The site, its code and the timeline data are by Louie Lu. This copy adds Taigi, English, Japanese, Korean, Hong Kong Cantonese, German and French translations (AI, not yet human-proofread) and the language switch.

## 台文版（漢羅，POJ）

Chit份副本加一ê台文版，用漢字kap白話字（POJ）lām寫。網站頂懸ê語言選單ē-tàng切換語言，網址後壁加`?lang=taigi`就直接開台文版。

* 台文翻譯是電腦（AI）翻ê，iáu未經過人校對；kap中文原文無kāng ê時，以中文原文為準。Ta̍k條事件下kha lóng ē-sái開「中文原文」對照。
* 事件ê台文：`web/public/sources/ey-1992/timeline.taigi.csv`、`web/public/sources/mmf2025/timeline.taigi.csv`，用`event_id`對應原底ê `timeline.csv`。
* 介面ê台文：`web/src/i18n.ts`；紹介kap資料來源ê說明：`web/src/about.ts`。
* 報告原文ê引用kap參考文獻無翻譯，保留中文。

## 其他語言 Other languages

| 語言 | 網址參數 | 事件譯文 |
|------|----------|----------|
| English | `?lang=en` | `timeline.en.csv` |
| 日本語 | `?lang=ja` | `timeline.ja.csv` |
| 한국어 | `?lang=ko` | `timeline.ko.csv` |
| 香港文 | `?lang=yue` | `timeline.yue.csv` |
| Deutsch | `?lang=de` | `timeline.de.csv` |
| Français | `?lang=fr` | `timeline.fr.csv` |

以上六種皆由 AI 自中文原文翻譯，未經人工校對；與原文不符時以中文原文為準，每條事件下方可展開原文對照。譯文檔與原 `timeline.csv` 同在 `web/public/sources/<來源>/`，以 `event_id` 對應。

These six were translated from the Mandarin by AI and have not been proofread. Where they differ from the Mandarin, the Mandarin is right; it can be opened under every event. Each file sits beside the original `timeline.csv` and is matched by `event_id`.

## 資料來源

**行政院1992報告版**

「二二八事件」研究報告

* 著者：行政院研究二二八事件小組（召集人：陳重光、葉明勳；總主筆：賴澤涵）
* 出版：財團法人二二八事件紀念基金會，2025年2月（原著作成於1992年）
* ISBN：978-626-995-170-3

**基金會2005報告版**

二二八事件責任歸屬研究報告

* 著者：財團法人二二八事件紀念基金會
* 出版：財團法人二二八事件紀念基金會，2006年2月

依著作權法第65條（合理使用）原則引用原著作片段，用於非商業、教育性質之歷史研究。
