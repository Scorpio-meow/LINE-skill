# 無障礙聲明

**繁體中文** | [English](/.github/ACCESSIBILITY_en.md) | [日本語](/.github/ACCESSIBILITY_ja.md) | [ไทย](/.github/ACCESSIBILITY_th.md) | [Bahasa Indonesia](/.github/ACCESSIBILITY_id.md) | [한국어](/.github/ACCESSIBILITY_ko.md)

我們希望使用螢幕閱讀器、螢幕放大、鍵盤或語音輸入，以及使用不同語言的開發者，都能使用這個 skill，也能參與貢獻。

## 範圍

本專案沒有網頁或圖形介面，內容是：

- Markdown 文件：六種語言的 README 與安裝指南、`SKILL.md`、`references/`
- 三支命令列 Python 腳本
- 開發用的評測素材

你用的 AI 工具和終端機，也會影響使用時的無障礙程度。

## 目前支援的項目

- 腳本只輸出純文字，不靠顏色、游標控制或動畫表達資訊，全部操作都能用鍵盤完成。
- 腳本把標準輸出設為 UTF-8，減少 Windows 主控台顯示中、日、泰、韓文時的亂碼。
- 文件用 Markdown 標題分段，可以用螢幕閱讀器的標題導覽跳到需要的段落。
- 幫你開發 LINE bot 時，skill 會提醒 Flex Message 等訊息要寫 `altText`：它會出現在通知、聊天列表與引用預覽裡。

## 支援的環境

- macOS、Linux、Windows（PowerShell、Windows Terminal），Python 3.8 以上。
- 能顯示 UTF-8 的終端機。
- 文件可以用 GitHub 網頁、Markdown 檢視器或純文字編輯器閱讀。

## 已知限制

- [安裝指南](/INSTALL.md)的「各工具的 skill 資料夾」是 5 欄 12 列的表格，在螢幕閱讀器或窄螢幕上不好讀。
- README 的「專案結構」用框線字元（`├──`、`└──`）畫目錄樹，螢幕閱讀器可能會逐一唸出。
- `SKILL.md`、`references/`、腳本的訊息與 `-h` 說明只有英文。
- 其他語言的文件是翻譯版本，內容不一致時以[繁中版](/README.md)為準。
- Claude、ChatGPT、Codex 等工具的介面由各家廠商提供，本專案無法控制。
- 還沒有用螢幕閱讀器做過系統性的測試。

## 回報障礙

[開一個「無障礙問題」issue](https://github.com/Scorpio-meow/LINE-skill/issues/new?template=accessibility.yml)，說明在哪裡遇到、使用的輔助科技與環境、遇到什麼困難。不方便公開的話，可以寄信到 yao921024@gmail.com。本專案由個人維護，沒有固定的回應時限，但每一則回報都會看。

也歡迎建議 skill 開發 LINE bot 時還應該提醒哪些無障礙事項。

最後更新：2026-12-26
