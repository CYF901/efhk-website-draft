# 香港腦癇症基金會 — 網站草稿框架
# Epilepsy Foundation of Hong Kong (EFHK) — Website Draft Framework

---

## 📋 項目簡介

這是香港腦癇症基金會（EFHK）官方網站的草稿框架，正在積極開發中。

## 🏗️ 網站架構

```
efhk-website-draft/
│
├── index.html                        ← 主頁
│
├── about/
│   └── index.html                    ← 關於我們
│
├── services/
│   └── index.html                    ← 服務範疇
│
├── news/
│   └── index.html                    ← 最新消息 / 媒體發布
│
├── education/
│   └── index.html                    ← 教育資源
│
├── information-hub/                  ← 🧠 腦癇症資訊中心
│   ├── index.html                    ← 主頁（入口）
│   ├── encyclopedia/
│   │   ├── index.html                ← 百科全書總覽
│   │   ├── vol1.html                 ← 📚 Volume 1: 基礎認識
│   │   ├── vol2.html                 ← 📚 Volume 2: 治療藥物
│   │   ├── vol3.html                 ← 📚 Volume 3: 日常生活
│   │   ├── vol4.html                 ← 📚 Volume 4: 心理社群
│   │   └── vol5.html                 ← 📚 Volume 5: 資源權益
│   ├── booklets/
│   │   └── index.html                ← 📋 懶人包 / 小冊子
│   ├── podcast/
│   │   └── index.html                ← 🎧 播客節目
│   ├── videos/
│   │   └── index.html                ← 📹 影片庫
│   ├── glossary/
│   │   └── index.html                ← 📖 詞彙 / 術語表
│   └── resources/
│       └── index.html                ← 🔗 外部資源連結
│
├── diary/                            ← 📓 腦癇日記
│   ├── index.html                    ← 主頁
│   ├── full.html                     ← 完整版
│   └── abbreviated.html              ← 簡化版
│
├── publications/                     ← 📚 Publications Hub
│   ├── index.html                    ← 主頁
│   ├── booklets/
│   │   └── index.html                ← 📋（連結至 information-hub/booklets/）
│   ├── annual-reports/
│   │   └── index.html                ← 年度報告
│   ├── research/
│   │   └── index.html                ← 研究報告
│   └── press-releases/
│       └── index.html                ← 媒體新聞稿
│
├── social-media/                     ← 📱 社交媒體中心
│   ├── index.html                    ← 主頁
│   ├── facebook.html                 ← Facebook
│   ├── instagram.html                ← Instagram
│   ├── linktree.html                 ← Linktree
│   ├── youtube.html                  ← 🎬（連結至 information-hub/videos/）
│   ├── podcast.html                  ← 🎧（連結至 information-hub/podcast/）
│   └── x-twitter.html                ← 🔜 X / Twitter（日後擴展）
│
├── events/                           ← 🎪 年度活動
│   ├── index.html                    ← 主頁
│   ├── epilepsy-day.html             ← 🌙 世界腦癇日
│   ├── rowing.html                   ← 🚣 室內賽艇日
│   ├── photo-competition.html        ← 📷 攝影比賽
│   └── renaming-day.html             ← 🎗️ 腦癇正名週年日
│
├── get-involved/                     ← 🤝 參與支持
│   ├── index.html                    ← 主頁
│   ├── donate.html                   ← 捐款支持
│   └── volunteer.html                ← 義工招募
│
├── contact/
│   └── index.html                    ← 聯絡我們
│
├── css/
│   └── style.css                     ← 品牌樣式（#f65b09 橙色）
│
├── js/
│   └── main.js                       ← 互動功能
│
├── images/
│
└── docs/                             ← 草稿存放
    ├── epilepsy-encyclopedia/
    └── other-resources/
```

## 🎨 品牌顏色

| 用途 | 顏色 |
|---|---|
| 主要按鈕/強調 | `#f65b09` |
| 連結/Hover | `#be1d25` |
| 捐款按鈕 | `#e12f22` |
| 底部Widget區 | `#f99c37` |
| 底部邊線 | `#fbb700` |
| 字體 | `Open Sans` + `Microsoft JhengHei` |

## 🔗 跨區域共享內容（無重複）

| 頁面 | 位置 | 同時可從以下訪問 |
|---|---|---|
| 🎧 播客 | `information-hub/podcast/index.html` | `social-media/podcast.html` |
| 📹 影片庫 | `information-hub/videos/index.html` | `social-media/youtube.html` |
| 📋 懶人包 | `information-hub/booklets/index.html` | `publications/booklets/` |

## 🚀 開發說明

- 所有頁面使用相同的 `css/style.css` 及 `js/main.js`
- 頁面層級使用 `../` 或 `../../` 路徑引用靜態資源
- 響應式設計，支援桌面及流動裝置
- 使用 CSS Grid + Flexbox 佈局

## 📌 現有社交媒體連結

- Facebook: https://www.facebook.com/EFHK.org
- Instagram: https://www.instagram.com/efhkorg/
- YouTube: http://www.youtube.com/@epilepsyfoundationHK
- Linktree: http://bit.ly/efhklink

## 📅 年度活動

- 🌙 世界腦癇日（每年2月第二個星期一）
- 🚣 室內賽艇日（年度籌款活動）
- 📷 腦癇症攝影比賽（年度）
- 🎗️ 腦癇正名週年日（每年6月27日）

---

&copy; 2026 香港腦癇症基金會 (EFHK)
