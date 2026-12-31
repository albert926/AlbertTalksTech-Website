/*
 * AlbertTalksTech — Multi-language i18n + Auto-Detection (System + Cloudflare IP Geo)
 * Supports 8 popular languages: EN, 繁體中文, 简体中文, 日本語, 한국어, Español, Français, Deutsch.
 * Priority: ?lang= URL param -> saved manual pick -> navigator.languages -> Cloudflare /api/locale (CF-IPCountry).
 */

import { CONTENT_I18N } from "./i18n-content.js";

const STORAGE_KEY = "att-lang";

export const LANGUAGES = [
  { code: "en", short: "EN", native: "English" },
  { code: "zh-Hant", short: "繁", native: "繁體中文" },
  { code: "zh-Hans", short: "简", native: "简体中文" },
  { code: "ja", short: "JA", native: "日本語" },
  { code: "ko", short: "KO", native: "한국어" },
  { code: "es", short: "ES", native: "Español" },
  { code: "fr", short: "FR", native: "Français" },
  { code: "de", short: "DE", native: "Deutsch" }
];

const SUPPORTED_CODES = new Set(LANGUAGES.map((l) => l.code));

export function normalizeLang(raw) {
  if (!raw || typeof raw !== "string") return null;
  const s = raw.trim().toLowerCase().replace(/_/g, "-");
  if (s === "zh-hant" || s === "zh-tw" || s === "zh-hk" || s === "zh-mo" || s.startsWith("zh-hant-")) return "zh-Hant";
  if (s === "zh-hans" || s === "zh-cn" || s === "zh-sg" || s === "zh-my" || s === "zh" || s.startsWith("zh-hans-")) return "zh-Hans";
  if (s.startsWith("ja")) return "ja";
  if (s.startsWith("ko")) return "ko";
  if (s.startsWith("es")) return "es";
  if (s.startsWith("fr")) return "fr";
  if (s.startsWith("de")) return "de";
  if (s.startsWith("en")) return "en";
  return null;
}

const UI = {
  en: {
    autoLabel: "Auto",
    autoSystem: "System",
    autoIp: "IP",
    langMenuLabel: "Choose language",
    skipLink: "Skip to content",
    navHome: "Home",
    navPhotos: "Photos",
    navAlbums: "Albums",
    navGuides: "Guides",
    navHomelab: "Homelab",
    navBuilds: "Builds",
    navAsk: "Ask",
    navTop: "Top ↑",
    catAll: "All",
    catPlanes: "Planes",
    catBirds: "Birds",
    catFireworks: "Fireworks",
    catAviation: "Aviation",
    catHomelab: "Homelab",
    catHardware: "3D & Hardware",
    catGeneral: "General",
    viewArch: "Arch",
    viewGrid: "Grid",
    viewStrip: "Strip",
    exifFocal: "Focal length",
    exifAperture: "Aperture",
    exifShutter: "Shutter",
    exifIso: "ISO",
    exifLocation: "Location",
    exifGear: "Gear",
    inspectPhoto: "Inspect photo",
    inspectExif: "Inspect EXIF",
    whyIRunIt: "Why I run it",
    rightNow: "Right now",
    upNext: "Up next",
    sendQuestion: "Send Question",
    sendingToAlbert: "Sending to Albert...",
    cooldownWait: (s) => `Sent — wait ${s}s before sending another`,
    toastCopied: "Message copied",
    toastSent: "Question sent to Albert",
    toastWait: (s) => `Please wait ${s}s`,
    confirmWithEmail: (contact) => `Confirmation emailed from noreply@alberttalkstech.com to ${contact}. I'll reply soon.`,
    confirmNoEmail: (contact) => `Sent to albert@alberttalkstech.com. I'll get back to you via ${contact}.`,
    play: "Play",
    pause: "Pause",
    rawTag: "RAW",
    editedTag: "Edited",
    zoomSkip: "Skip to all photos ↓",
    zoomOpenPhoto: "Open photo",
    zoomSwapToRf: "LENS SWAP · EF 24-105mm (Black) → RF 100-500mm (White)",
    zoomSwapToEf: "LENS SWAP · RF 100-500mm (White) → EF 24-105mm (Black)",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter} at ${aperture}, ${iso}`,
    birdLabel: "BIRD",
    birdScanning: "SCANNING CANOPY",
    birdTracking: "AF TRACKING...",
    birdLocked: "AF LOCK · EYE",
    birdPrompt: "Move your 500mm viewfinder through the leaves to lock Eye-AF on the hidden bird.",
    birdHintMsg: "Watch the golden rustle in the canopy, aim your 500mm lens there!",
    birdSpottedIn: (title, s) => `${title} · spotted in ${s}s`,
    panMode: "1/125s · PANNING MODE",
    panTracking: (pct) => `TRACKING: ${pct}%`,
    panSharpness: (pct) => `SHARPNESS: ${pct}%`,
    panPrompt: "Press Launch Takeoff, then keep the AF box locked on the climbing jet.",
    panActivePrompt: "Track the jet smoothly with your cursor or finger as it rotates and climbs!",
    panVerdictSharp: (pct) => `Tack-sharp pan (${pct}%)!`,
    panVerdictDecent: (pct) => `Decent track (${pct}%), slight motion blur`,
    panVerdictMiss: (pct) => `Missed focus (${pct}%), keep the AF box on the nose`,
    copyLabel: (tab) => `Copy ${tab}`,
    copiedLabel: "Copied",
    copyFailedLabel: "Copy failed",
    copiedToast: "Copied to clipboard",
    esp32SketchTab: "ESP32 Sketch",
    demoActive: (idx, title) => `active = ${idx} (${title})`,
    slideOf: (i, total) => `Slide ${i} of ${total}`,
    goToSlide: (i) => `Go to slide ${i}`,
    boringSitePlatform: "Boring Site",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    topoMeshLabel: "HEADSCALE + TAILSCALE MESH",
    titleAlbums: "Albums | AlbertTalksTech",
    albumsPageTitle: "Places I've been.",
    albumsPageLead: "Short field notes and photo albums from trips, spotting spots, and cities I shoot in. Every album photo is served directly from my home NAS.",
    albumBackAll: "← All albums",
    albumPhotoCount: (n) => (n === 1 ? "1 photo" : `${n} photos`),
    albumNoPhotos: "No photos uploaded to this album yet.",
    albumsEmpty: "No albums yet."
  },
  "zh-Hant": {
    autoLabel: "自動偵測",
    autoSystem: "系統語言",
    autoIp: "IP 地區",
    langMenuLabel: "選擇語言",
    skipLink: "跳至主要內容",
    navHome: "首頁",
    navPhotos: "攝影作品",
    navAlbums: "旅拍相簿",
    navGuides: "程式教學",
    navHomelab: "家庭伺服器",
    navBuilds: "硬體製作",
    navAsk: "問我問題",
    navTop: "回到頂部 ↑",
    catAll: "全部",
    catPlanes: "飛機",
    catBirds: "鳥類",
    catFireworks: "煙花",
    catAviation: "航空攝影",
    catHomelab: "家庭伺服器",
    catHardware: "3D 與硬體",
    catGeneral: "一般問題",
    viewArch: "扇形",
    viewGrid: "網格",
    viewStrip: "底片列",
    exifFocal: "焦距",
    exifAperture: "光圈",
    exifShutter: "快門",
    exifIso: "ISO",
    exifLocation: "地點",
    exifGear: "器材",
    inspectPhoto: "檢視相片",
    inspectExif: "檢視 EXIF",
    whyIRunIt: "為什麼自架",
    rightNow: "最近在忙",
    upNext: "接下來想做",
    sendQuestion: "送出問題",
    sendingToAlbert: "正在寄給 Albert...",
    cooldownWait: (s) => `已送出 — 請等 ${s} 秒再發問`,
    toastCopied: "已複製訊息",
    toastSent: "問題已寄給 Albert",
    toastWait: (s) => `請稍候 ${s} 秒`,
    confirmWithEmail: (contact) => `確認信已從 noreply@alberttalkstech.com 寄至 ${contact}，我會盡快回覆。`,
    confirmNoEmail: (contact) => `已寄至 albert@alberttalkstech.com，我會透過 ${contact} 聯絡你。`,
    play: "播放",
    pause: "暫停",
    rawTag: "RAW 原檔",
    editedTag: "後製成品",
    // Page titles
    titleHome: "AlbertTalksTech | 拍飛機、架伺服器與做硬體",
    titlePhotos: "攝影作品 | AlbertTalksTech",
    titleGuides: "程式教學 | AlbertTalksTech",
    titleHomelab: "家庭伺服器 | AlbertTalksTech",
    titleBuilds: "關於我與硬體製作 | AlbertTalksTech",
    titleAsk: "問我問題 | AlbertTalksTech",
    // Home hero & sections
    heroTitleHtml: "嗨，我是 Albert。<br>我拍飛機、架伺服器，也自己做硬體。",
    heroSubtitle: "我今年 13 歲。一半的時間我拿著 500mm 鏡頭站在跑道或海旁拍飛機；另一半時間我在折騰自己的 Linux 伺服器、3D 列印零件，或是焊接 ESP32。",
    heroBtnPhotos: "直接看相片",
    heroBtnGames: "玩觀景窗小遊戲",
    globeHint: "拖曳旋轉",
    homePhotosTitle: "飛機、飛鳥與煙花",
    homePhotosLead: "十二張在香港和廈門拍的實拍作品。滑動扇形相簿、點擊相片看背後的故事，再拖動 RAW 滑桿看看修圖前後的差別。",
    compareTitle: "相機直出 RAW 與修圖成品對比",
    compareLeadHome: "左右拖動滑桿。左邊是 SD 卡直出的平淡 RAW 檔，右邊是完成調色的成品。",
    compareLeadPhotos: "拖動滑桿看看真實 RAW 檔在調色之前有多平淡。",
    bannerKicker: "不用套版網站 · 自己在家架主機",
    bannerTitle: "每張相片都是我拍的，伺服器也是。",
    bannerCopy: "沒有 Wix、沒有 Squarespace、也沒有雲端帳單。整個網站都跑在我家裡的 Raspberry Pi 5 和 Ryzen 7 家庭伺服器上。",
    bannerBtnHomelab: "看看我的家庭伺服器",
    bannerLinkBuilds: "瀏覽硬體製作 →",
    playTitle: "覺得你也拍得到嗎？",
    playLead: "親自試試看。用 500mm 鏡頭在香港公園樹林裡找出藏起來的小鳥，或平穩追焦起飛中的客機不讓機鼻糊掉。",
    playTabBird: "01 · 尋找小鳥",
    playTabPan: "02 · 跑道追焦",
    birdPrompt: "移動你的 500mm 觀景窗穿過樹葉，用眼部對焦鎖定藏起來的小鳥。",
    birdHint: "樹葉晃動提示",
    birdSnap: "按下快門",
    birdNext: "下一隻鳥 →",
    panPrompt: "按下「開始起飛」，然後讓對焦框穩穩鎖定爬升中的客機。",
    panStart: "開始起飛",
    panRetry: "再追焦一次 →",
    exploreTitle: "接下來去哪裡看",
    exploreLead: "隨便挑一個坑跳進去。我拍的相片、寫的程式、架的主機和列印的作品都有專屬頁面。",
    dirPhotosDesc: "扇形相簿、網格、底片列、EXIF 燈箱，以及真實未修 RAW 與調色成品對比滑桿。",
    dirPhotosArrow: "12 張作品 →",
    dirGuidesName: "程式教學",
    dirGuidesDesc: "學習如何做出 RAW 對比滑桿、扇形相簿、Scroll-Snap 輪播與無障礙複製按鈕，附可直接複製的程式碼。",
    dirGuidesArrow: "4 篇教學 →",
    dirHomelabName: "家庭伺服器",
    dirHomelabDesc: "四台主機（Raspberry Pi 5、Ryzen 7 迷你電腦、Synology DS925+ NAS 與 Raspberry Pi 4）負責網站、遊戲伺服器、本地 DNS 與 RAW 備份。",
    dirHomelabArrow: "4 台節點 →",
    dirBuildsName: "關於與製作",
    dirBuildsDesc: "關於 Albert、接下來的計畫、3D 列印支架與拍機配件、自製 PCB，以及可直接複製的 ESP32 入門程式碼。",
    dirBuildsArrow: "硬體專案 →",
    dirAskName: "問我問題",
    dirAskDesc: "關於拍機器材、家庭伺服器安全與 3D 列印的常見問答，也可以直接寄問題到我的信箱。",
    dirAskArrow: "問答與表單 →",
    connectTitle: "在網路上找到我",
    askQuestionLink: "問我一個問題 →",
    noteYoutube: "硬體製作、拆解與書桌上的短片記錄。",
    noteInstagram: "拍飛機作品、飛鳥、煙花與工作台日常進度。",
    noteGithub: "程式碼、Docker Compose 設定檔、ESP32 程式與這個網站。",
    noteEmail: "器材或家庭伺服器相關問題都會直接寄到我的信箱。",
    noteBoring: "我最早做的「這是一個無聊的網站」作品，現已獨立保存於子網域。",
    footerLegalHtml: '&copy; 2026 AlbertTalksTech。攝影作品採用 <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a> 授權（需標註出處、限非商業分享、禁止修改或裁切；商業使用請先詢問）。程式碼片段採用 <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT 授權</a>。',
    // Photos page
    photosPageTitle: "飛機、飛鳥與煙花。",
    photosPageLead: "十二張用 Canon EOS R 在香港和廈門拍下的真實作品。點擊任一張相片即可查看相機參數與拍攝故事。",
    photosGalleryTitle: "作品集",
    photosGalleryLead: "滑動扇形相簿、切換網格，或拖曳底片列。這裡沒有任何 AI 生成圖或圖庫相片。",
    guideCalloutStrong: "想把這個滑桿或扇形相簿放到自己的網站嗎？",
    guideCalloutSpan: "直接到程式教學拿純 HTML、CSS 和 JS — 不需要笨重的框架。",
    guideCalloutBtn: "打開程式教學",
    // Guides page
    guidesPageTitle: "拿走我的介面程式碼。",
    guidesPageLead: "玩玩看即時互動示範，看看滑桿和輪播是怎麼運作的，然後把程式碼直接複製到你的網站。",
    guidesHeading: "互動示範與程式碼片段",
    guidesLead: "零笨重框架，只有真正讀得懂的乾淨 HTML、CSS 和 JavaScript。",
    guideFilterSliders: "滑桿與介面",
    guideFilterCarousels: "輪播效果",
    // Homelab page
    homelabPageTitle: "四台機器，零座機櫃。",
    homelabPageLead: "房間裡沒有吵死人的資料中心機櫃 — 只有一台 Raspberry Pi 5 邊緣閘道、一台 Ryzen 7 迷你電腦、一台 Synology DS925+ NAS，以及幫全家擋廣告的 Raspberry Pi 4。",
    homelabSectionTitle: "各司其職",
    homelabSectionLead: "盒子越大＝工作越重。點擊任一台主機查看它跑的服務與自架原因。",
    topoSubtitle: "依角色區分大小與顏色。點擊任何機器即可在下方檢視服務細節。",
    topoLegCompute: "運算與邊緣",
    topoLegStorage: "儲存與郵件",
    topoLegDns: "區域網路 DNS",
    topoMeshDesc: "連接全部四台主機的私人點對點加密通道，零對外開放 SSH 連接埠",
    // Builds page
    buildsPageTitle: "我列印、焊接與折騰的東西。",
    buildsPageLead: "用游標卡尺量尺寸、列印樹莓派支架與鏡頭蓋扣、畫雙層 PCB，並把 ESP32 感測器接進家庭網路。",
    aboutTitle: "關於我",
    factName: "名字",
    factAge: "年齡",
    tabNow: "現在",
    tabNext: "接下來",
    aboutLeadProse: "某個週末我站在跑道或海旁等乾淨的黃昏光線；下個週末我就在整理 Docker Compose 設定檔、拿卡尺量支架，或在書桌上焊接 ESP32 開發板。",
    benchTabFunctional: "實用零件",
    benchTabCamera: "相機配件",
    benchTabRack: "主機支架",
    benchTabEsp32: "ESP32",
    benchTabPcb: "自製 PCB",
    benchTabSolder: "焊接與外殼",
    projectsTitle: "我做過的其他網站",
    projectsLead: "仍在家庭伺服器上持續運作的趣味專案與早期實驗。",
    esp32Title: "ESP32 MQTT 入門範本",
    esp32Lead: "可直接複製貼上的範本，把桌上的 ESP32 節點連上區域網路 MQTT 伺服器。",
    moreGuidesLink: "更多教學 →",
    // Ask page
    askPageTitle: "有問題嗎？儘管問我。",
    askPageLead: "拍飛機器材、家庭伺服器踩坑經驗、3D 列印，或是這個網站的任何細節 — 留言給我，我真的會回。",
    askSectionTitle: "常見問答與收件匣",
    askSectionLead: "先看看左邊的快速解答，或在右邊直接寄新問題到我的信箱。",
    askFormTitle: "問我任何事",
    askNameLabel: "你的名字",
    askOptional: "（選填）",
    askNameHint: "例如 Alex",
    askContactLabel: "我該怎麼回覆你？",
    askContactHintHtml: '留下 Email 會收到來自 <span class="mono">noreply@alberttalkstech.com</span> 的確認信，也可以留 Instagram / GitHub 帳號。',
    askContactPlaceholder: "you@example.com 或 @instagram_handle",
    askContactErr: "請填寫 Email 或社群帳號，我才能回覆你。",
    askTopicLegend: "主題",
    askQuestionLabel: "你的問題",
    askQuestionHint: "至少 8 個字元。請保持友善，不要填寫隱私資訊。",
    askQuestionPlaceholder: "新手拍飛機推薦從哪顆鏡頭開始？",
    askQuestionErr: "請輸入至少 8 個字元的問題。",
    confirmTitle: "問題已送出",
    confirmReceiptLabel: "確認你的問題",
    askAnother: "再問一個問題",
    zoomSkip: "跳至全部作品 ↓",
    zoomOpenPhoto: "開啟相片",
    zoomSwapToRf: "更換鏡頭 · EF 24-105mm（黑鏡）→ RF 100-500mm（白鏡）",
    zoomSwapToEf: "更換鏡頭 · RF 100-500mm（白鏡）→ EF 24-105mm（黑鏡）",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter}、${aperture}、${iso}`,
    birdLabel: "目標",
    birdScanning: "掃描樹冠中",
    birdTracking: "追蹤對焦中...",
    birdLocked: "眼部對焦鎖定",
    birdHintMsg: "留意樹冠裡閃過的金色漣漪，把 500mm 鏡頭移過去！",
    birdSpottedIn: (title, s) => `${title} · ${s} 秒內拍到`,
    panMode: "1/125s · 追焦模式",
    panTracking: (pct) => `追蹤中：${pct}%`,
    panSharpness: (pct) => `銳利度：${pct}%`,
    panActivePrompt: "隨著客機抬頭爬升，用游標或手指平穩追著它移動！",
    panVerdictSharp: (pct) => `追焦超銳利（${pct}%）！`,
    panVerdictDecent: (pct) => `追焦還不錯（${pct}%），略有一點動態模糊`,
    panVerdictMiss: (pct) => `沒對到焦（${pct}%），讓對焦框穩穩鎖在機鼻上`,
    copyLabel: (tab) => `複製 ${tab}`,
    copiedLabel: "已複製",
    copyFailedLabel: "複製失敗",
    copiedToast: "已複製到剪貼簿",
    esp32SketchTab: "ESP32 程式",
    demoActive: (idx, title) => `目前項目 = ${idx}（${title}）`,
    slideOf: (i, total) => `第 ${i} / ${total} 張`,
    goToSlide: (i) => `前往第 ${i} 張`,
    boringSitePlatform: "無聊網站",
    themeToDark: "切換深色模式",
    themeToLight: "切換淺色模式",
    topoMeshLabel: "HEADSCALE + TAILSCALE 網狀內網",
    titleAlbums: "旅拍相簿 | AlbertTalksTech",
    albumsPageTitle: "我去過的地方。",
    albumsPageLead: "各地拍機點與旅行的簡短筆記和相簿。每張相簿相片都直接從我家裡的 NAS 載入。",
    albumBackAll: "← 所有相簿",
    albumPhotoCount: (n) => `${n} 張相片`,
    albumNoPhotos: "這本相簿還沒有上傳相片。",
    albumsEmpty: "目前還沒有相簿。"
  },
  "zh-Hans": {
    autoLabel: "自动检测",
    autoSystem: "系统语言",
    autoIp: "IP 地区",
    langMenuLabel: "选择语言",
    skipLink: "跳至主要内容",
    navHome: "首页",
    navPhotos: "摄影作品",
    navAlbums: "旅拍相册",
    navGuides: "代码教程",
    navHomelab: "家庭服务器",
    navBuilds: "硬件制作",
    navAsk: "问我问题",
    navTop: "回到顶部 ↑",
    catAll: "全部",
    catPlanes: "飞机",
    catBirds: "鸟类",
    catFireworks: "烟花",
    catAviation: "航空摄影",
    catHomelab: "家庭服务器",
    catHardware: "3D 与硬件",
    catGeneral: "常规问题",
    viewArch: "扇形",
    viewGrid: "网格",
    viewStrip: "胶片条",
    exifFocal: "焦距",
    exifAperture: "光圈",
    exifShutter: "快门",
    exifIso: "ISO",
    exifLocation: "地点",
    exifGear: "器材",
    inspectPhoto: "查看照片",
    inspectExif: "查看 EXIF",
    whyIRunIt: "为什么自建",
    rightNow: "最近在忙",
    upNext: "接下来想做",
    sendQuestion: "发送问题",
    sendingToAlbert: "正在发给 Albert...",
    cooldownWait: (s) => `已发送 — 请等待 ${s} 秒再提问`,
    toastCopied: "已复制消息",
    toastSent: "问题已发送给 Albert",
    toastWait: (s) => `请稍候 ${s} 秒`,
    confirmWithEmail: (contact) => `确认邮件已从 noreply@alberttalkstech.com 发至 ${contact}，我会尽快回复。`,
    confirmNoEmail: (contact) => `已发至 albert@alberttalkstech.com，我会通过 ${contact} 联系你。`,
    play: "播放",
    pause: "暂停",
    rawTag: "RAW 原图",
    editedTag: "后期成品",
    titleHome: "AlbertTalksTech | 拍飞机、搭服务器与做硬件",
    titlePhotos: "摄影作品 | AlbertTalksTech",
    titleGuides: "代码教程 | AlbertTalksTech",
    titleHomelab: "家庭服务器 | AlbertTalksTech",
    titleBuilds: "关于我与硬件制作 | AlbertTalksTech",
    titleAsk: "问我问题 | AlbertTalksTech",
    heroTitleHtml: "嗨，我是 Albert。<br>我拍飞机、搭服务器，也自己做硬件。",
    heroSubtitle: "我今年 13 岁。一半时间我扛着 500mm 镜头站在跑道或海边拍飞机；另一半时间我在折腾自己的 Linux 服务器、3D 打印零件，或者焊接 ESP32。",
    heroBtnPhotos: "直接看照片",
    heroBtnGames: "玩取景器小游戏",
    globeHint: "拖动旋转",
    homePhotosTitle: "飞机、飞鸟与烟花",
    homePhotosLead: "十二张在香港和厦门拍的实拍作品。滑动扇形相册、点击照片看背后的故事，再拖动 RAW 滑块看看调色前后的变化。",
    compareTitle: "相机直出 RAW 与调色成品对比",
    compareLeadHome: "左右拖动滑块。左边是 SD 卡直出的平淡 RAW 文件，右边是完成调色的成品。",
    compareLeadPhotos: "拖动滑块看看真实 RAW 文件在调色之前有多平淡。",
    bannerKicker: "不用模板建站 · 自己在家架主机",
    bannerTitle: "每张照片都是我拍的，服务器也是。",
    bannerCopy: "没有 Wix、没有 Squarespace、也没有云账单。整个网站都跑在我家里的 Raspberry Pi 5 和 Ryzen 7 家庭服务器上。",
    bannerBtnHomelab: "看看我的家庭服务器",
    bannerLinkBuilds: "浏览硬件制作 →",
    playTitle: "觉得你也能拍到吗？",
    playLead: "亲自试试看。用 500mm 镜头在香港公园树林里找到藏起来的小鸟，或者平稳追焦起飞中的客机不让机头拍糊。",
    playTabBird: "01 · 寻找小鸟",
    playTabPan: "02 · 跑道追焦",
    birdPrompt: "移动你的 500mm 取景器穿过树叶，用眼部对焦锁定藏起来的小鸟。",
    birdHint: "树叶晃动提示",
    birdSnap: "按下快门",
    birdNext: "下一只鸟 →",
    panPrompt: "按下「开始起飞」，然后让对焦框稳稳锁定爬升中的客机。",
    panStart: "开始起飞",
    panRetry: "再追焦一次 →",
    exploreTitle: "接下来去哪里看",
    exploreLead: "随便挑一个方向点进去。我拍的照片、写的代码、搭的主机和打印的作品都有独立页面。",
    dirPhotosDesc: "扇形相册、网格、胶片条、EXIF 灯箱，以及真实未修 RAW 与后期成品对比滑块。",
    dirPhotosArrow: "12 张作品 →",
    dirGuidesName: "代码教程",
    dirGuidesDesc: "学习如何制作 RAW 对比滑块、扇形相册、Scroll-Snap 轮播和无障碍复制按钮，附可直接复制的代码。",
    dirGuidesArrow: "4 篇教程 →",
    dirHomelabName: "家庭服务器",
    dirHomelabDesc: "四台主机（Raspberry Pi 5、Ryzen 7 迷你主机、Synology DS925+ NAS 与 Raspberry Pi 4）运行网站、游戏服、本地 DNS 与 RAW 备份。",
    dirHomelabArrow: "4 台节点 →",
    dirBuildsName: "关于与制作",
    dirBuildsDesc: "关于 Albert、接下来的计划、3D 打印支架与拍机配件、自制 PCB，以及可直接复制的 ESP32 入门代码。",
    dirBuildsArrow: "硬件项目 →",
    dirAskName: "问我问题",
    dirAskDesc: "关于拍机器材、家庭服务器安全与 3D 打印的常见问答，也可以直接发问题到我的邮箱。",
    dirAskArrow: "问答与表单 →",
    connectTitle: "在网上找到我",
    askQuestionLink: "问我一个问题 →",
    noteYoutube: "硬件制作、拆解和书桌上的短视频记录。",
    noteInstagram: "拍飞机照片、飞鸟、烟花和工作台日常进展。",
    noteGithub: "代码、Docker Compose 配置、ESP32 程序和这个网站。",
    noteEmail: "器材或家庭服务器相关问题都会直达我的邮箱。",
    noteBoring: "我最早做的「这是一个无聊的网站」项目，现已归档运行在独立子域名上。",
    footerLegalHtml: '&copy; 2026 AlbertTalksTech。摄影作品采用 <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a> 协议（需署名、仅限非商业分享、禁止修改或裁剪；商业用途请先联系）。代码片段采用 <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT 协议</a>。',
    photosPageTitle: "飞机、飞鸟与烟花。",
    photosPageLead: "十二张用 Canon EOS R 在香港和厦门拍下的真实作品。点击任意一张照片即可查看相机参数与拍摄故事。",
    photosGalleryTitle: "作品集",
    photosGalleryLead: "滑动扇形相册、切换网格，或拖动胶片条。这里没有任何 AI 生成图或图库素材。",
    guideCalloutStrong: "想把这个滑块或扇形相册放到你自己的网站上吗？",
    guideCalloutSpan: "直接去代码教程复制纯 HTML、CSS 和 JS — 无需笨重框架。",
    guideCalloutBtn: "打开代码教程",
    guidesPageTitle: "拿走我的界面代码。",
    guidesPageLead: "体验实时交互演示，看看滑块和轮播是如何实现的，然后直接把代码复制到你的网站。",
    guidesHeading: "实时演示与代码片段",
    guidesLead: "零笨重框架，只有真正读得懂的干净 HTML、CSS 和 JavaScript。",
    guideFilterSliders: "滑块与界面",
    guideFilterCarousels: "轮播效果",
    homelabPageTitle: "四台机器，零个机柜。",
    homelabPageLead: "卧室里没有吵闹的数据中心机柜 — 只有一台 Raspberry Pi 5 边缘网关、一台 Ryzen 7 迷你主机、一台 Synology DS925+ NAS，以及帮全家拦截广告的 Raspberry Pi 4。",
    homelabSectionTitle: "各司其职",
    homelabSectionLead: "盒子越大＝任务越重。点击任意主机查看它运行的服务和自建原因。",
    topoSubtitle: "按角色区分大小与颜色。点击任意机器即可在下方查看服务详情。",
    topoLegCompute: "计算与边缘",
    topoLegStorage: "存储与邮件",
    topoLegDns: "局域网 DNS",
    topoMeshDesc: "连接全部四台主机的私有端到端加密隧道，零对外暴露 SSH 端口",
    buildsPageTitle: "我打印、焊接与折腾的东西。",
    buildsPageLead: "用游标卡尺测尺寸、打印树莓派支架与镜头盖扣、画双层 PCB，并把 ESP32 传感器接入家庭网络。",
    aboutTitle: "关于我",
    factName: "名字",
    factAge: "年龄",
    tabNow: "现在",
    tabNext: "接下来",
    aboutLeadProse: "这个周末我站在跑道或海边等干净的黄昏光线；下个周末我就在整理 Docker Compose 配置、拿卡尺量支架，或者在书桌上焊接 ESP32 开发板。",
    benchTabFunctional: "实用零件",
    benchTabCamera: "相机配件",
    benchTabRack: "主机支架",
    benchTabEsp32: "ESP32",
    benchTabPcb: "自制 PCB",
    benchTabSolder: "焊接与外壳",
    projectsTitle: "我做过的其他网站",
    projectsLead: "仍在家庭服务器上持续运行的趣味项目与早期实验。",
    esp32Title: "ESP32 MQTT 入门模板",
    esp32Lead: "可直接复制粘贴的模板，将桌上的 ESP32 节点接入局域网 MQTT 服务器。",
    moreGuidesLink: "更多教程 →",
    askPageTitle: "有问题吗？尽管问我。",
    askPageLead: "拍飞机器材、家庭服务器踩坑经验、3D 打印，或者这个网站的任何细节 — 留言给我，我真的会回。",
    askSectionTitle: "常见问答与收件箱",
    askSectionLead: "先看看左边的快速解答，或者在右边直接发新问题到我的邮箱。",
    askFormTitle: "问我任何事",
    askNameLabel: "你的名字",
    askOptional: "（选填）",
    askNameHint: "例如 Alex",
    askContactLabel: "我该如何回复你？",
    askContactHintHtml: '留下邮箱会收到来自 <span class="mono">noreply@alberttalkstech.com</span> 的确认邮件，也可以留 Instagram / GitHub 账号。',
    askContactPlaceholder: "you@example.com 或 @instagram_handle",
    askContactErr: "请填写邮箱或社交账号，我才能回复你。",
    askTopicLegend: "主题",
    askQuestionLabel: "你的问题",
    askQuestionHint: "至少 8 个字符。请保持友善，不要填写隐私信息。",
    askQuestionPlaceholder: "新手拍飞机推荐从哪支镜头开始？",
    askQuestionErr: "请输入至少 8 个字符的问题。",
    confirmTitle: "问题已发送",
    confirmReceiptLabel: "核对你的问题",
    askAnother: "再问一个问题",
    zoomSkip: "跳至全部作品 ↓",
    zoomOpenPhoto: "打开照片",
    zoomSwapToRf: "更换镜头 · EF 24-105mm（黑镜）→ RF 100-500mm（白镜）",
    zoomSwapToEf: "更换镜头 · RF 100-500mm（白镜）→ EF 24-105mm（黑镜）",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter}、${aperture}、${iso}`,
    birdLabel: "目标",
    birdScanning: "扫描树冠中",
    birdTracking: "追踪对焦中...",
    birdLocked: "眼部对焦锁定",
    birdHintMsg: "留意树冠里闪过的金色涟漪，把 500mm 镜头移过去！",
    birdSpottedIn: (title, s) => `${title} · ${s} 秒内拍到`,
    panMode: "1/125s · 追焦模式",
    panTracking: (pct) => `追踪中：${pct}%`,
    panSharpness: (pct) => `锐利度：${pct}%`,
    panActivePrompt: "随着客机抬头爬升，用光标或手指平稳追着它移动！",
    panVerdictSharp: (pct) => `追焦超锐利（${pct}%）！`,
    panVerdictDecent: (pct) => `追焦还不错（${pct}%），略有一点动态模糊`,
    panVerdictMiss: (pct) => `没对上焦（${pct}%），让对焦框稳稳锁在机鼻上`,
    copyLabel: (tab) => `复制 ${tab}`,
    copiedLabel: "已复制",
    copyFailedLabel: "复制失败",
    copiedToast: "已复制到剪贴板",
    esp32SketchTab: "ESP32 程序",
    demoActive: (idx, title) => `当前项 = ${idx}（${title}）`,
    slideOf: (i, total) => `第 ${i} / ${total} 张`,
    goToSlide: (i) => `前往第 ${i} 张`,
    boringSitePlatform: "无聊网站",
    themeToDark: "切换深色模式",
    themeToLight: "切换浅色模式",
    topoMeshLabel: "HEADSCALE + TAILSCALE 网状内网",
    titleAlbums: "旅拍相册 | AlbertTalksTech",
    albumsPageTitle: "我去过的地方。",
    albumsPageLead: "各地拍机点与旅行的简短笔记和相册。每张相册照片都直接从我家里的 NAS 加载。",
    albumBackAll: "← 所有相册",
    albumPhotoCount: (n) => `${n} 张照片`,
    albumNoPhotos: "这本相册还没有上传照片。",
    albumsEmpty: "目前还没有相册。"
  },
  ja: {
    autoLabel: "自動検出",
    autoSystem: "システム言語",
    autoIp: "IP 地域",
    langMenuLabel: "言語を選択",
    skipLink: "本文へスキップ",
    navHome: "ホーム",
    navPhotos: "写真",
    navAlbums: "アルバム",
    navGuides: "コードガイド",
    navHomelab: "ホームラボ",
    navBuilds: "ハードウェア",
    navAsk: "質問する",
    navTop: "トップへ ↑",
    catAll: "すべて",
    catPlanes: "飛行機",
    catBirds: "野鳥",
    catFireworks: "花火",
    catAviation: "航空写真",
    catHomelab: "ホームラボ",
    catHardware: "3D & ハードウェア",
    catGeneral: "その他",
    viewArch: "アーチ",
    viewGrid: "グリッド",
    viewStrip: "フィルム",
    exifFocal: "焦点距離",
    exifAperture: "絞り",
    exifShutter: "シャッター",
    exifIso: "ISO",
    exifLocation: "撮影地",
    exifGear: "機材",
    inspectPhoto: "写真を見る",
    inspectExif: "EXIF を見る",
    whyIRunIt: "運用する理由",
    rightNow: "いま夢中なこと",
    upNext: "次にやりたいこと",
    sendQuestion: "質問を送信",
    sendingToAlbert: "Albert に送信中...",
    cooldownWait: (s) => `送信済み — 次まで ${s} 秒お待ちください`,
    toastCopied: "コピーしました",
    toastSent: "Albert に質問を送りました",
    toastWait: (s) => `${s} 秒お待ちください`,
    confirmWithEmail: (contact) => `確認メールを noreply@alberttalkstech.com から ${contact} へ送りました。追って返信します。`,
    confirmNoEmail: (contact) => `albert@alberttalkstech.com へ送信しました。${contact} 宛に返信します。`,
    play: "再生",
    pause: "一時停止",
    rawTag: "RAW",
    editedTag: "現像後",
    titleHome: "AlbertTalksTech | 飛行機・ホームラボ・ハードウェア",
    titlePhotos: "写真 | AlbertTalksTech",
    titleGuides: "コードガイド | AlbertTalksTech",
    titleHomelab: "ホームラボ | AlbertTalksTech",
    titleBuilds: "プロフィール & 制作物 | AlbertTalksTech",
    titleAsk: "質問する | AlbertTalksTech",
    heroTitleHtml: "こんにちは、Albert です。<br>飛行機を撮り、サーバーを運用し、ハードウェアを作っています。",
    heroSubtitle: "13歳です。半分の時間は 500mm レンズを持って滑走路や港に立っています。残りの時間は自宅の Linux サーバーをいじったり、3D プリンタでパーツを作ったり、ESP32 をはんだ付けしています。",
    heroBtnPhotos: "写真を見る",
    heroBtnGames: "ファインダーゲームで遊ぶ",
    globeHint: "ドラッグで回転",
    homePhotosTitle: "飛行機、野鳥、そして花火",
    homePhotosLead: "香港と廈門で撮影した12枚の実写フォト。アーチを回し、気になる写真をクリックして撮影裏話や EXIF を見て、RAW スライダーで現像前後を比べてみてください。",
    compareTitle: "撮って出し RAW vs. 現像後",
    compareLeadHome: "バーをドラッグしてみてください。左が SD カード直出しのフラットな RAW、右が仕上げたカラーグレーディングです。",
    compareLeadPhotos: "バーをドラッグして、現像前の RAW がどれほどフラットか比べてみてください。",
    bannerKicker: "テンプレート不使用 · 自宅サーバー運用",
    bannerTitle: "写真もサーバーも、全部自分の手で。",
    bannerCopy: "Wix も Squarespace もクラウド請求書もなし。このサイトはすべて自宅の Raspberry Pi 5 と Ryzen 7 ホームラボで動いています。",
    bannerBtnHomelab: "ホームラボをのぞく",
    bannerLinkBuilds: "ハードウェア制作を見る →",
    playTitle: "あなたにも撮れるかな？",
    playLead: "挑戦してみてください。500mm レンズで香港公園の葉陰に隠れた野鳥を探したり、離陸するジェット機をブレずに流し撮りしてみましょう。",
    playTabBird: "01 · 野鳥を探す",
    playTabPan: "02 · 滑走路流し撮り",
    birdPrompt: "500mm のファインダーを動かして葉陰の野鳥に瞳 AF を合わせましょう。",
    birdHint: "葉の揺れヒント",
    birdSnap: "シャッターを切る",
    birdNext: "次の野鳥 →",
    panPrompt: "「離陸開始」を押して、上昇するジェット機に AF 枠を合わせ続けましょう。",
    panStart: "離陸開始",
    panRetry: "もう一度挑戦 →",
    exploreTitle: "次に見るページ",
    exploreLead: "気になるトピックを選んでください。写真、コード、サーバー、3D プリントごとに専用ページがあります。",
    dirPhotosDesc: "扇形アーチ、グリッド、フィルムストリップ、EXIF ライトボックス、そしてリアルな RAW 現像比較スライダー。",
    dirPhotosArrow: "12 枚の写真 →",
    dirGuidesName: "コードガイド",
    dirGuidesDesc: "RAW 比較スライダー、扇形アーチカルーセル、スクロールスナップ、コピーボタンの作り方をコピペ可能なコード付きで解説。",
    dirGuidesArrow: "4 つのガイド →",
    dirHomelabName: "ホームラボ",
    dirHomelabDesc: "4 台のマシン（Raspberry Pi 5、Ryzen 7 ミニ PC、Synology DS925+ NAS、Raspberry Pi 4）で Web、ゲームサーバー、ローカル DNS、RAW バックアップを運用。",
    dirHomelabArrow: "4 ノード →",
    dirBuildsName: "プロフィール & 制作物",
    dirBuildsDesc: "Albert について、次に作りたいもの、3D プリント製マウント、自作 PCB、コピペで使える ESP32 スターターコード。",
    dirBuildsArrow: "ハードウェア →",
    dirAskName: "質問する",
    dirAskDesc: "撮影機材、ホームラボのセキュリティ、3D プリントに関する Q&A と、直接メールが届く質問フォーム。",
    dirAskArrow: "Q&A + フォーム →",
    connectTitle: "SNS・リンク",
    askQuestionLink: "質問を送る →",
    noteYoutube: "電子工作、分解動画、デスクからのショートクリップ。",
    noteInstagram: "航空写真、野鳥、花火、作業台の進捗。",
    noteGithub: "コード、Docker Compose、ESP32 スケッチ、このサイトのソース。",
    noteEmail: "機材やホームラボの質問は直接受信箱に届きます。",
    noteBoring: "最初に作ったジョークサイト「This is a boring website」のアーカイブ。",
    footerLegalHtml: '&copy; 2026 AlbertTalksTech. 写真は <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a> ライセンス（クレジット必須・非営利のみ・改変禁止）。コードスニペットは <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT ライセンス</a>。',
    photosPageTitle: "飛行機、野鳥、そして花火。",
    photosPageLead: "Canon EOS R で香港と廈門で撮影した12枚の写真。各フレームをクリックすると設定とエピソードが見られます。",
    photosGalleryTitle: "ギャラリー",
    photosGalleryLead: "アーチをめくり、グリッドを開き、フィルムストリップを操作。AI 画像や素材写真は一枚もありません。",
    guideCalloutStrong: "このスライダーやアーチを自分のサイトにも載せたいですか？",
    guideCalloutSpan: "重いフレームワーク不要。コードガイドから素の HTML / CSS / JS をそのまま使えます。",
    guideCalloutBtn: "コードガイドを開く",
    guidesPageTitle: "UI コードをどうぞ。",
    guidesPageLead: "ライブデモを触ってスライダーやカルーセルの仕組みを確かめ、自分のサイトにコピペしてください。",
    guidesHeading: "ライブデモ & スニペット",
    guidesLead: "重いフレームワークなし。読みやすい素の HTML、CSS、JavaScript だけです。",
    guideFilterSliders: "スライダー & UI",
    guideFilterCarousels: "カルーセル",
    homelabPageTitle: "4 台のマシン、ラックなし。",
    homelabPageLead: "うるさいサーバーラックは置いていません。Raspberry Pi 5、Ryzen 7 ミニ PC、Synology DS925+ NAS、そして家全体の広告をブロックする Raspberry Pi 4 だけです。",
    homelabSectionTitle: "それぞれの役割",
    homelabSectionLead: "大きい箱ほど重い処理を担当。マシンをクリックすると稼働サービスと自前運用の理由が見られます。",
    topoSubtitle: "役割ごとにサイズと色分けをしています。マシンをクリックして詳細を確認してください。",
    topoLegCompute: "演算 & エッジ",
    topoLegStorage: "ストレージ & メール",
    topoLegDns: "ネットワーク DNS",
    topoMeshDesc: "SSH ポートを公開せず 4 台すべてを安全につなぐプライベート P2P メッシュ",
    buildsPageTitle: "作って、はんだ付けして、壊す日々。",
    buildsPageLead: "ノギスで測って Pi マウントやレンズキャップホルダーを印刷し、2 層 PCB を設計し、ESP32 センサーを自宅ネットワークにつないでいます。",
    aboutTitle: "プロフィール",
    factName: "名前",
    factAge: "年齢",
    tabNow: "現在",
    tabNext: "これから",
    aboutLeadProse: "ある週末は夕暮れの光を待って滑走路や港へ。次の週末は Docker Compose を整理したり、ノギスでブラケットを測ったり、机で ESP32 をはんだ付けしています。",
    benchTabFunctional: "実用パーツ",
    benchTabCamera: "カメラ用品",
    benchTabRack: "Pi & PC マウント",
    benchTabEsp32: "ESP32",
    benchTabPcb: "自作 PCB",
    benchTabSolder: "はんだ付け",
    projectsTitle: "ほかに作ったサイト",
    projectsLead: "ホームラボで今も動かしているサブプロジェクトや初期の実験。",
    esp32Title: "ESP32 MQTT スタータースケッチ",
    esp32Lead: "デスク上の ESP32 ノードをローカルの MQTT ブローカーに接続するためのコピペ用ボイラープレート。",
    moreGuidesLink: "他のガイドを見る →",
    askPageTitle: "質問があればどうぞ。",
    askPageLead: "撮影機材、ホームラボの失敗談、3D プリント、このサイトの仕組みまで、気軽に送ってください。ちゃんと返信します。",
    askSectionTitle: "よくある質問 & 受信箱",
    askSectionLead: "左の Q&A をチェックするか、右のフォームから直接メッセージを送れます。",
    askFormTitle: "何でも聞いてください",
    askNameLabel: "お名前",
    askOptional: "（任意）",
    askNameHint: "例: Alex",
    askContactLabel: "返信先",
    askContactHintHtml: 'メールアドレスを入力すると <span class="mono">noreply@alberttalkstech.com</span> から確認メールが届きます。Instagram / GitHub ID でも OK です。',
    askContactPlaceholder: "you@example.com または @instagram_handle",
    askContactErr: "返信できるようメールアドレスか ID を入力してください。",
    askTopicLegend: "トピック",
    askQuestionLabel: "質問内容",
    askQuestionHint: "8 文字以上。個人情報は書かないでください。",
    askQuestionPlaceholder: "飛行機撮影を始めるならどのレンズがおすすめですか？",
    askQuestionErr: "8 文字以上で質問を入力してください。",
    confirmTitle: "送信しました",
    confirmReceiptLabel: "送信内容の確認",
    askAnother: "別の質問を送る",
    zoomSkip: "すべての写真へ ↓",
    zoomOpenPhoto: "写真を開く",
    zoomSwapToRf: "レンズ交換 · EF 24-105mm（黒）→ RF 100-500mm（白）",
    zoomSwapToEf: "レンズ交換 · RF 100-500mm（白）→ EF 24-105mm（黒）",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter}・${aperture}・${iso}`,
    birdLabel: "ターゲット",
    birdScanning: "樹冠をスキャン中",
    birdTracking: "AF 追尾中...",
    birdLocked: "瞳 AF ロック",
    birdHintMsg: "葉の間の金色のかすかな揺れに注目して、500mm レンズを向けてみて！",
    birdSpottedIn: (title, s) => `${title} · ${s}秒で撮影`,
    panMode: "1/125s · 流し撮りモード",
    panTracking: (pct) => `追尾中: ${pct}%`,
    panSharpness: (pct) => `シャープネス: ${pct}%`,
    panActivePrompt: "上昇する機体にカーソルや指を滑らかに合わせて追いかけよう！",
    panVerdictSharp: (pct) => `完璧な流し撮り（${pct}%）！`,
    panVerdictDecent: (pct) => `まずまずの追尾（${pct}%）、少しブレあり`,
    panVerdictMiss: (pct) => `ピンぼけ（${pct}%）、AF 枠を機首に合わせ続けて`,
    copyLabel: (tab) => `${tab} をコピー`,
    copiedLabel: "コピーしました",
    copyFailedLabel: "コピー失敗",
    copiedToast: "クリップボードにコピーしました",
    esp32SketchTab: "ESP32 スケッチ",
    demoActive: (idx, title) => `表示中 = ${idx}（${title}）`,
    slideOf: (i, total) => `${i} / ${total} 枚目`,
    goToSlide: (i) => `${i} 枚目のスライドへ`,
    boringSitePlatform: "Boring Site",
    themeToDark: "ダークモードに切替",
    themeToLight: "ライトモードに切替",
    topoMeshLabel: "HEADSCALE + TAILSCALE メッシュ",
    titleAlbums: "アルバム | AlbertTalksTech",
    albumsPageTitle: "訪れた場所。",
    albumsPageLead: "旅行や撮影スポットの短いメモと写真アルバム。すべてのアルバム写真は自宅の NAS から直接配信しています。",
    albumBackAll: "← すべてのアルバム",
    albumPhotoCount: (n) => `${n} 枚`,
    albumNoPhotos: "このアルバムにはまだ写真がありません。",
    albumsEmpty: "アルバムはまだありません。"
  },
  ko: {
    autoLabel: "자동 감지",
    autoSystem: "시스템 언어",
    autoIp: "IP 지역",
    langMenuLabel: "언어 선택",
    skipLink: "본문으로 건너뛰기",
    navHome: "홈",
    navPhotos: "사진",
    navAlbums: "앨범",
    navGuides: "코드 가이드",
    navHomelab: "홈랩",
    navBuilds: "하드웨어",
    navAsk: "질문하기",
    navTop: "맨 위로 ↑",
    catAll: "전체",
    catPlanes: "비행기",
    catBirds: "새",
    catFireworks: "불꽃놀이",
    catAviation: "항공 사진",
    catHomelab: "홈랩",
    catHardware: "3D & 하드웨어",
    catGeneral: "일반",
    viewArch: "아치",
    viewGrid: "그리드",
    viewStrip: "필름",
    exifFocal: "초점 거리",
    exifAperture: "조리개",
    exifShutter: "셔터 속도",
    exifIso: "ISO",
    exifLocation: "위치",
    exifGear: "장비",
    inspectPhoto: "사진 보기",
    inspectExif: "EXIF 보기",
    whyIRunIt: "직접 운영하는 이유",
    rightNow: "요즘 하는 것",
    upNext: "다음 계획",
    sendQuestion: "질문 보내기",
    sendingToAlbert: "Albert에게 전송 중...",
    cooldownWait: (s) => `전송됨 — ${s}초 후에 다시 보낼 수 있어요`,
    toastCopied: "메시지가 복사되었습니다",
    toastSent: "Albert에게 질문이 전송되었습니다",
    toastWait: (s) => `${s}초만 기다려 주세요`,
    confirmWithEmail: (contact) => `noreply@alberttalkstech.com에서 ${contact}(으)로 확인 메일을 보냈어요. 곧 답장할게요.`,
    confirmNoEmail: (contact) => `albert@alberttalkstech.com으로 전송했어요. ${contact}(으)로 답장드릴게요.`,
    play: "재생",
    pause: "일시정지",
    rawTag: "RAW",
    editedTag: "보정 후",
    titleHome: "AlbertTalksTech | 비행기, 홈랩, 하드웨어",
    titlePhotos: "사진 | AlbertTalksTech",
    titleGuides: "코드 가이드 | AlbertTalksTech",
    titleHomelab: "홈랩 | AlbertTalksTech",
    titleBuilds: "소개 & 제작기 | AlbertTalksTech",
    titleAsk: "질문하기 | AlbertTalksTech",
    heroTitleHtml: "안녕, 난 Albert야.<br>비행기를 찍고, 서버를 돌리고, 하드웨어를 만들어.",
    heroSubtitle: "13살입니다. 절반의 시간은 500mm 렌즈를 들고 활주로나 항구에 서 있고, 나머지 절반은 Linux 서버를 만지거나 3D 프린팅을 하고 ESP32를 납땜합니다.",
    heroBtnPhotos: "사진 보러 가기",
    heroBtnGames: "뷰파인더 미니게임",
    globeHint: "드래그해서 회전",
    homePhotosTitle: "비행기, 새, 그리고 불꽃놀이",
    homePhotosLead: "홍콩과 샤먼에서 직접 찍은 12장의 사진. 부채꼴 아치를 돌려 보고, 사진을 클릭해 이야기를 확인한 뒤 RAW 슬라이더로 보정 전후를 비교해 보세요.",
    compareTitle: "카메라 원본 RAW vs. 보정 완료",
    compareLeadHome: "막대를 드래그해 보세요. 왼쪽은 SD 카드에서 바로 꺼낸 RAW 파일, 오른쪽은 색보정을 마친 결과물입니다.",
    compareLeadPhotos: "막대를 드래그해 색보정 전 실제 RAW 파일이 얼마나 밋밋한지 확인해 보세요.",
    bannerKicker: "템플릿 없음 · 집에서 직접 호스팅",
    bannerTitle: "사진도 내 것, 서버도 내 것.",
    bannerCopy: "Wix도, Squarespace도, 클라우드 요금도 없습니다. 이 사이트는 전부 집 책상 위의 Raspberry Pi 5와 Ryzen 7 홈랩에서 돌아갑니다.",
    bannerBtnHomelab: "홈랩 구경하기",
    bannerLinkBuilds: "하드웨어 제작 보기 →",
    playTitle: "직접 찍어볼 수 있을까요?",
    playLead: "직접 도전해 보세요. 500mm 렌즈로 홍콩 공원 나뭇잎 사이에 숨은 새를 찾거나, 이륙하는 여객기를 흔들리지 않게 패닝해 보세요.",
    playTabBird: "01 · 새 찾기",
    playTabPan: "02 · 활주로 패닝",
    birdPrompt: "500mm 뷰파인더를 움직여 나뭇잎 사이 숨은 새에 Eye-AF를 맞춰 보세요.",
    birdHint: "나뭇잎 힌트",
    birdSnap: "셔터 누르기",
    birdNext: "다음 새 →",
    panPrompt: "이륙 시작을 누른 뒤 상승하는 제트기에 AF 박스를 계속 맞춰 주세요.",
    panStart: "이륙 시작",
    panRetry: "다시 도전 →",
    exploreTitle: "다음으로 둘러보기",
    exploreLead: "관심 있는 주제를 골라 보세요. 사진, 코드, 홈랩, 하드웨어마다 전용 페이지가 있습니다.",
    dirPhotosDesc: "부채꼴 아치, 그리드, 필름스트립, EXIF 라이트박스, 실제 RAW vs. 보정 비교 슬라이더.",
    dirPhotosArrow: "사진 12장 →",
    dirGuidesName: "코드 가이드",
    dirGuidesDesc: "RAW 비교 슬라이더, 부채꼴 아치, 스크롤 스냅 캐러셀, 복사 버튼을 바로 붙여넣을 수 있는 코드와 함께 배워 보세요.",
    dirGuidesArrow: "가이드 4개 →",
    dirHomelabName: "홈랩",
    dirHomelabDesc: "4대의 머신(Raspberry Pi 5, Ryzen 7 미니 PC, Synology DS925+ NAS, Raspberry Pi 4)으로 웹사이트, 게임 서버, 로컬 DNS, RAW 백업을 운영합니다.",
    dirHomelabArrow: "노드 4개 →",
    dirBuildsName: "소개 & 제작기",
    dirBuildsDesc: "Albert 소개, 다음 프로젝트, 3D 프린팅 마운트, 커스텀 PCB, ESP32 스타터 코드.",
    dirBuildsArrow: "하드웨어 →",
    dirAskName: "질문하기",
    dirAskDesc: "촬영 장비, 홈랩 보안, 3D 프린팅 Q&A와 내 메일함으로 바로 전송되는 질문 폼.",
    dirAskArrow: "Q&A + 폼 →",
    connectTitle: "온라인에서 만나기",
    askQuestionLink: "질문 보내기 →",
    noteYoutube: "하드웨어 제작, 분해 영상, 책상 위 짧은 클립.",
    noteInstagram: "비행기 스포팅 사진, 새, 불꽃놀이, 작업대 진행 상황.",
    noteGithub: "코드, Docker Compose, ESP32 스케치, 그리고 이 사이트.",
    noteEmail: "장비나 홈랩 관련 질문은 내 메일함으로 바로 도착합니다.",
    noteBoring: "처음 만들었던 장난 웹사이트('This is a boring website') 아카이브.",
    footerLegalHtml: '&copy; 2026 AlbertTalksTech. 사진은 <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a> 라이선스(출처 표기 필수, 비상업적 공유만 허용, 수정 금지). 코드 스니펫은 <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT 라이선스</a>.',
    photosPageTitle: "비행기, 새, 그리고 불꽃놀이.",
    photosPageLead: "Canon EOS R로 홍콩과 샤먼에서 촬영한 12장의 실제 사진. 아무 사진이나 눌러 카메라 설정과 비하인드를 확인하세요.",
    photosGalleryTitle: "갤러리",
    photosGalleryLead: "아치를 넘기고, 그리드를 열고, 필름스트립을 훑어보세요. AI 이미지나 스톡 사진은 단 한 장도 없습니다.",
    guideCalloutStrong: "이 슬라이더나 아치 캐러셀을 내 사이트에도 넣고 싶나요?",
    guideCalloutSpan: "무거운 프레임워크 없이 코드 가이드에서 순수 HTML, CSS, JS를 가져가세요.",
    guideCalloutBtn: "코드 가이드 열기",
    guidesPageTitle: "내 UI 코드를 가져가세요.",
    guidesPageLead: "라이브 데모를 직접 만져보고 슬라이더와 캐러셀이 어떻게 동작하는지 확인한 뒤 코드를 복사해 가세요.",
    guidesHeading: "라이브 데모 & 스니펫",
    guidesLead: "무거운 프레임워크 없이 읽기 쉬운 순수 HTML, CSS, JavaScript만 담았습니다.",
    guideFilterSliders: "슬라이더 & UI",
    guideFilterCarousels: "캐러셀",
    homelabPageTitle: "머신 4대, 서버 랙은 제로.",
    homelabPageLead: "방에 시끄러운 데이터센터 랙은 없어요. Raspberry Pi 5 게이트웨이, Ryzen 7 미니 PC, Synology DS925+ NAS, 그리고 집 전체 광고를 막아 주는 Raspberry Pi 4뿐입니다.",
    homelabSectionTitle: "역할 분담",
    homelabSectionLead: "상자가 클수록 더 무거운 일을 합니다. 머신을 클릭해 실행 중인 서비스와 운영 이유를 확인하세요.",
    topoSubtitle: "역할에 따라 크기와 색상을 구분했습니다. 머신을 클릭해 아래에서 세부 정보를 확인하세요.",
    topoLegCompute: "연산 & 엣지",
    topoLegStorage: "스토리지 & 메일",
    topoLegDns: "네트워크 DNS",
    topoMeshDesc: "SSH 포트를 외부에 열지 않고 4대 모두를 연결하는 프라이빗 P2P 터널",
    buildsPageTitle: "출력하고, 납땜하고, 고치는 것들.",
    buildsPageLead: "캘리퍼스로 치수를 재고, Pi 마운트와 렌즈캡 홀더를 출력하고, 2층 PCB를 설계하고, ESP32 센서를 홈 네트워크에 연결합니다.",
    aboutTitle: "소개",
    factName: "이름",
    factAge: "나이",
    tabNow: "지금",
    tabNext: "다음",
    aboutLeadProse: "어떤 주말에는 노을빛을 기다리며 활주로나 항구에 서 있고, 다음 주말에는 Docker Compose를 정리하거나 브래킷 치수를 재고 책상에서 ESP32를 납땜합니다.",
    benchTabFunctional: "실용 부품",
    benchTabCamera: "카메라 마운트",
    benchTabRack: "Pi & PC 마운트",
    benchTabEsp32: "ESP32",
    benchTabPcb: "커스텀 PCB",
    benchTabSolder: "납땜 & 케이스",
    projectsTitle: "내가 만든 다른 사이트",
    projectsLead: "홈랩에서 지금도 돌아가고 있는 사이드 프로젝트와 초기 실험들.",
    esp32Title: "ESP32 MQTT 스타터 스케치",
    esp32Lead: "책상 위 ESP32 노드를 로컬 홈랩 MQTT 브로커에 연결하는 복붙용 보일러플레이트.",
    moreGuidesLink: "가이드 더 보기 →",
    askPageTitle: "궁금한 게 있나요? 물어보세요.",
    askPageLead: "비행기 촬영 장비, 홈랩 시행착오, 3D 프린팅, 사이트 구조까지 무엇이든 남겨 주세요. 직접 답장합니다.",
    askSectionTitle: "자주 묻는 질문 & 메일함",
    askSectionLead: "왼쪽에서 빠른 답변을 보거나 오른쪽 폼으로 새 질문을 바로 보낼 수 있어요.",
    askFormTitle: "무엇이든 물어보세요",
    askNameLabel: "이름",
    askOptional: "(선택)",
    askNameHint: "예: Alex",
    askContactLabel: "어디로 답장할까요?",
    askContactHintHtml: '이메일을 남기면 <span class="mono">noreply@alberttalkstech.com</span>에서 확인 메일이 발송됩니다. Instagram / GitHub 아이디도 좋아요.',
    askContactPlaceholder: "you@example.com 또는 @instagram_handle",
    askContactErr: "답장할 수 있도록 이메일 또는 아이디를 입력해 주세요.",
    askTopicLegend: "주제",
    askQuestionLabel: "질문 내용",
    askQuestionHint: "8자 이상. 친절하게 작성하고 개인정보는 적지 마세요.",
    askQuestionPlaceholder: "비행기 촬영 입문용 렌즈 추천해 줄 수 있나요?",
    askQuestionErr: "질문을 8자 이상 입력해 주세요.",
    confirmTitle: "질문이 전송되었습니다",
    confirmReceiptLabel: "보낸 질문 확인",
    askAnother: "다른 질문 보내기",
    zoomSkip: "모든 사진 보기 ↓",
    zoomOpenPhoto: "사진 열기",
    zoomSwapToRf: "렌즈 교체 · EF 24-105mm (블랙) → RF 100-500mm (화이트)",
    zoomSwapToEf: "렌즈 교체 · RF 100-500mm (화이트) → EF 24-105mm (블랙)",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter}, ${aperture}, ${iso}`,
    birdLabel: "타깃",
    birdScanning: "나뭇잎 스캔 중",
    birdTracking: "AF 추적 중...",
    birdLocked: "Eye-AF 잠금",
    birdHintMsg: "나뭇잎 사이의 황금빛 흔들림을 보고 500mm 렌즈를 조준하세요!",
    birdSpottedIn: (title, s) => `${title} · ${s}초 만에 포착`,
    panMode: "1/125s · 패닝 모드",
    panTracking: (pct) => `추적: ${pct}%`,
    panSharpness: (pct) => `선명도: ${pct}%`,
    panActivePrompt: "이륙해 상승하는 비행기를 커서나 손가락으로 부드럽게 따라가세요!",
    panVerdictSharp: (pct) => `칼핀 패닝 (${pct}%)!`,
    panVerdictDecent: (pct) => `괜찮은 추적 (${pct}%), 약간의 모션 블러`,
    panVerdictMiss: (pct) => `초점 빗나감 (${pct}%), AF 박스를 기수에 맞추세요`,
    copyLabel: (tab) => `${tab} 복사`,
    copiedLabel: "복사됨",
    copyFailedLabel: "복사 실패",
    copiedToast: "클립보드에 복사되었습니다",
    esp32SketchTab: "ESP32 스케치",
    demoActive: (idx, title) => `활성 = ${idx} (${title})`,
    slideOf: (i, total) => `${total}개 중 ${i}번 슬라이드`,
    goToSlide: (i) => `${i}번 슬라이드로 이동`,
    boringSitePlatform: "Boring Site",
    themeToDark: "다크 모드로 전환",
    themeToLight: "라이트 모드로 전환",
    topoMeshLabel: "HEADSCALE + TAILSCALE 메시",
    titleAlbums: "앨범 | AlbertTalksTech",
    albumsPageTitle: "다녀온 곳들.",
    albumsPageLead: "여행지와 스포팅 포인트의 짧은 기록과 사진 앨범입니다. 모든 앨범 사진은 집 NAS에서 직접 불러옵니다.",
    albumBackAll: "← 모든 앨범",
    albumPhotoCount: (n) => `${n}장`,
    albumNoPhotos: "아직 이 앨범에 업로드된 사진이 없습니다.",
    albumsEmpty: "아직 앨범이 없습니다."
  },
  es: {
    autoLabel: "Auto",
    autoSystem: "Sistema",
    autoIp: "IP",
    langMenuLabel: "Elegir idioma",
    skipLink: "Saltar al contenido",
    navHome: "Inicio",
    navPhotos: "Fotos",
    navAlbums: "Álbumes",
    navGuides: "Guías",
    navHomelab: "Homelab",
    navBuilds: "Proyectos",
    navAsk: "Preguntar",
    navTop: "Arriba ↑",
    catAll: "Todo",
    catPlanes: "Aviones",
    catBirds: "Aves",
    catFireworks: "Fuegos",
    catAviation: "Aviación",
    catHomelab: "Homelab",
    catHardware: "3D y Hardware",
    catGeneral: "General",
    viewArch: "Arco",
    viewGrid: "Cuadrícula",
    viewStrip: "Tira",
    exifFocal: "Distancia focal",
    exifAperture: "Apertura",
    exifShutter: "Obturación",
    exifIso: "ISO",
    exifLocation: "Ubicación",
    exifGear: "Equipo",
    inspectPhoto: "Ver foto",
    inspectExif: "Ver EXIF",
    whyIRunIt: "Por qué lo uso",
    rightNow: "Ahora mismo",
    upNext: "Lo siguiente",
    sendQuestion: "Enviar pregunta",
    sendingToAlbert: "Enviando a Albert...",
    cooldownWait: (s) => `Enviado — espera ${s}s antes de enviar otra`,
    toastCopied: "Mensaje copiado",
    toastSent: "Pregunta enviada a Albert",
    toastWait: (s) => `Espera ${s}s`,
    confirmWithEmail: (contact) => `Confirmación enviada desde noreply@alberttalkstech.com a ${contact}. Responderé pronto.`,
    confirmNoEmail: (contact) => `Enviado a albert@alberttalkstech.com. Te responderé vía ${contact}.`,
    play: "Reanudar",
    pause: "Pausar",
    rawTag: "RAW",
    editedTag: "Editada",
    titleHome: "AlbertTalksTech | Aviones, Homelab y Hardware",
    titlePhotos: "Fotos | AlbertTalksTech",
    titleGuides: "Guías de Código | AlbertTalksTech",
    titleHomelab: "El Homelab | AlbertTalksTech",
    titleBuilds: "Sobre mí y Proyectos | AlbertTalksTech",
    titleAsk: "Pregúntame | AlbertTalksTech",
    heroTitleHtml: "Hola, soy Albert.<br>Fotografío aviones, administro servidores y construyo hardware.",
    heroSubtitle: "Tengo 13 años. La mitad del tiempo estoy junto a una pista o bahía con un objetivo de 500mm. La otra mitad rompo mis servidores Linux, imprimo piezas en 3D o sueldo un ESP32.",
    heroBtnPhotos: "Ir a las fotos",
    heroBtnGames: "Jugar en el visor",
    globeHint: "Arrastra para girar",
    homePhotosTitle: "Aviones, aves y fuegos artificiales",
    homePhotosLead: "Doce fotos reales de Hong Kong y Xiamen. Gira el arco, haz clic en cualquier foto para ver su historia y arrastra el deslizador RAW para ver el antes y después.",
    compareTitle: "Directo de cámara vs. después de editar",
    compareLeadHome: "Arrastra la barra. A la izquierda está el archivo RAW plano de mi tarjeta SD; a la derecha, el acabado final.",
    compareLeadPhotos: "Arrastra la barra para ver lo plano que se ve un RAW real antes del revelado.",
    bannerKicker: "SIN PLANTILLAS · ALOJADO EN CASA",
    bannerTitle: "Cada foto es mía. El servidor también.",
    bannerCopy: "Sin Wix, sin Squarespace y sin facturas en la nube. Todo este sitio funciona en mi propia Raspberry Pi 5 y mi homelab Ryzen 7 en casa.",
    bannerBtnHomelab: "Explorar el homelab",
    bannerLinkBuilds: "Ver proyectos de hardware →",
    playTitle: "¿Crees que podrías fotografiarlos?",
    playLead: "Pruébalo tú mismo. Busca aves escondidas en Hong Kong Park a 500mm o haz un barrido suave a un avión despegando.",
    playTabBird: "01 · Encuentra el ave",
    playTabPan: "02 · Barrido en pista",
    birdPrompt: "Mueve el visor de 500mm entre las hojas para enfocar el ave escondida.",
    birdHint: "Pista de hojas",
    birdSnap: "Tomar foto",
    birdNext: "Siguiente ave →",
    panPrompt: "Pulsa Iniciar despegue y mantén el cuadro AF sobre el avión subiendo.",
    panStart: "Iniciar despegue",
    panRetry: "Intentar de nuevo →",
    exploreTitle: "A dónde ir después",
    exploreLead: "Elige una sección. Todo lo que fotografío, programo, alojo o imprimo tiene su propia página.",
    dirPhotosDesc: "Arco en abanico, cuadrícula, tira de película, visor EXIF y comparador real de RAW vs. editado.",
    dirPhotosArrow: "12 fotos →",
    dirGuidesName: "Guías de Código",
    dirGuidesDesc: "Aprende a crear el comparador RAW, el carrusel en arco, scroll-snap y cajas de copia con fragmentos listos para pegar.",
    dirGuidesArrow: "4 guías →",
    dirHomelabName: "El Homelab",
    dirHomelabDesc: "Cuatro equipos (Raspberry Pi 5, Mini PC Ryzen 7, NAS Synology DS925+ y Raspberry Pi 4) para webs, servidores de juegos, DNS local y copias RAW.",
    dirHomelabArrow: "4 nodos →",
    dirBuildsName: "Sobre mí y Proyectos",
    dirBuildsDesc: "Sobre Albert, próximos proyectos, soportes impresos en 3D, PCBs propios y un código inicial para ESP32.",
    dirBuildsArrow: "Hardware →",
    dirAskName: "Pregúntame",
    dirAskDesc: "Preguntas frecuentes sobre equipo de spotting, seguridad del homelab e impresión 3D, más un formulario directo a mi correo.",
    dirAskArrow: "FAQ + Formulario →",
    connectTitle: "Encuéntrame en línea",
    askQuestionLink: "Hacer una pregunta →",
    noteYoutube: "Proyectos tech, desmontajes y clips cortos desde mi escritorio.",
    noteInstagram: "Fotos de aviones, aves, fuegos artificiales y avances del taller.",
    noteGithub: "Código, archivos Docker Compose, sketches ESP32 y este sitio.",
    noteEmail: "Las preguntas sobre equipo o homelabs llegan directo a mi bandeja.",
    noteBoring: "Mi proyecto original de broma («This is a boring website»), archivado en su propio subdominio.",
    footerLegalHtml: '&copy; 2026 AlbertTalksTech. Fotos bajo licencia <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a> (crédito obligatorio, uso no comercial, sin ediciones). Código bajo <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">licencia MIT</a>.',
    photosPageTitle: "Aviones, aves y fuegos artificiales.",
    photosPageLead: "Doce fotos reales de Hong Kong y Xiamen con mi Canon EOS R. Haz clic en cualquiera para ver los ajustes y su historia.",
    photosGalleryTitle: "La galería",
    photosGalleryLead: "Recorre el arco, abre la cuadrícula o desliza la tira. Nada aquí es IA ni de archivo.",
    guideCalloutStrong: "¿Quieres este comparador o carrusel en tu sitio?",
    guideCalloutSpan: "Copia el HTML, CSS y JS puro en las Guías de Código — sin frameworks pesados.",
    guideCalloutBtn: "Abrir Guías de Código",
    guidesPageTitle: "Copia mi código de interfaz.",
    guidesPageLead: "Prueba las demos interactivas, entiende cómo funcionan y pega el código en tu propio proyecto.",
    guidesHeading: "Demos en vivo y fragmentos",
    guidesLead: "Cero frameworks pesados. Solo HTML, CSS y JavaScript limpio que sí se entiende.",
    guideFilterSliders: "Sliders y UI",
    guideFilterCarousels: "Carruseles",
    homelabPageTitle: "Cuatro máquinas, cero rack de servidores.",
    homelabPageLead: "Sin racks ruidosos en mi habitación: solo una Raspberry Pi 5 de borde, un Mini PC Ryzen 7, un NAS Synology DS925+ y una Raspberry Pi 4 bloqueando anuncios.",
    homelabSectionTitle: "Qué hace cada una",
    homelabSectionLead: "Caja más grande = tarea más pesada. Haz clic en cualquier máquina para ver qué ejecuta.",
    topoSubtitle: "Tamaño y color según su rol. Haz clic en cualquier máquina para ver sus servicios abajo.",
    topoLegCompute: "Cómputo y Borde",
    topoLegStorage: "Almacenamiento y Correo",
    topoLegDns: "DNS de Red",
    topoMeshDesc: "Túnel privado punto a punto entre las cuatro máquinas sin exponer puertos SSH",
    buildsPageTitle: "Lo que imprimo, sueldo y rompo.",
    buildsPageLead: "Midendo piezas con calibre, imprimiendo soportes para Pi y tapas de objetivo, diseñando PCBs de 2 capas y conectando sensores ESP32.",
    aboutTitle: "Sobre mí",
    factName: "Nombre",
    factAge: "Edad",
    tabNow: "Ahora",
    tabNext: "Pronto",
    aboutLeadProse: "Un fin de semana estoy cerca de una pista esperando luz dorada. El siguiente ordeno Docker Compose, mido un soporte con calibre o sueldo un ESP32.",
    benchTabFunctional: "Funcionales",
    benchTabCamera: "Soportes Cámara",
    benchTabRack: "Soportes Pi y PC",
    benchTabEsp32: "ESP32",
    benchTabPcb: "PCBs",
    benchTabSolder: "Soldadura",
    projectsTitle: "Otros sitios que construí",
    projectsLead: "Proyectos paralelos y experimentos antiguos que siguen activos en mi homelab.",
    esp32Title: "Plantilla ESP32 MQTT",
    esp32Lead: "Código listo para copiar y conectar un nodo ESP32 de escritorio a un broker MQTT local.",
    moreGuidesLink: "Más guías →",
    askPageTitle: "¿Tienes una pregunta? Pregúntame.",
    askPageLead: "Equipo de spotting, errores del homelab, impresión 3D o cómo funciona este sitio — escríbeme y te responderé.",
    askSectionTitle: "Preguntas frecuentes y buzón",
    askSectionLead: "Revisa las respuestas rápidas a la izquierda o envíame algo nuevo a la derecha.",
    askFormTitle: "Pregúntame lo que quieras",
    askNameLabel: "Tu nombre",
    askOptional: "(opcional)",
    askNameHint: "Ejemplo: Alex",
    askContactLabel: "¿Cómo puedo responderte?",
    askContactHintHtml: 'Deja tu correo para recibir confirmación desde <span class="mono">noreply@alberttalkstech.com</span>, o tu usuario de Instagram / GitHub.',
    askContactPlaceholder: "tu@ejemplo.com o @usuario_instagram",
    askContactErr: "Introduce un correo o usuario para que pueda responderte.",
    askTopicLegend: "Tema",
    askQuestionLabel: "Tu pregunta",
    askQuestionHint: "Al menos 8 caracteres. Sé amable y evita datos privados.",
    askQuestionPlaceholder: "¿Con qué objetivo debería empezar para plane spotting?",
    askQuestionErr: "Escribe una pregunta de al menos 8 caracteres.",
    confirmTitle: "Pregunta enviada",
    confirmReceiptLabel: "Revisa tu pregunta",
    askAnother: "Hacer otra pregunta",
    zoomSkip: "Ir a todas las fotos ↓",
    zoomOpenPhoto: "Abrir foto",
    zoomSwapToRf: "CAMBIO DE LENTE · EF 24-105mm (Negro) → RF 100-500mm (Blanco)",
    zoomSwapToEf: "CAMBIO DE LENTE · RF 100-500mm (Blanco) → EF 24-105mm (Negro)",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter} a ${aperture}, ${iso}`,
    birdLabel: "AVE",
    birdScanning: "EXPLORANDO COPA",
    birdTracking: "SIGUIENDO AF...",
    birdLocked: "AF BLOQUEADO · OJO",
    birdHintMsg: "¡Fíjate en el destello dorado entre las hojas y apunta tu 500mm allí!",
    birdSpottedIn: (title, s) => `${title} · capturada en ${s}s`,
    panMode: "1/125s · MODO BARRIDO",
    panTracking: (pct) => `SEGUIMIENTO: ${pct}%`,
    panSharpness: (pct) => `NITIDEZ: ${pct}%`,
    panActivePrompt: "¡Sigue el avión suavemente con el cursor o el dedo mientras asciende!",
    panVerdictSharp: (pct) => `¡Barrido nítido (${pct}%)!`,
    panVerdictDecent: (pct) => `Buen seguimiento (${pct}%), ligero desenfoque`,
    panVerdictMiss: (pct) => `Sin foco (${pct}%), mantén el cuadro AF en el morro`,
    copyLabel: (tab) => `Copiar ${tab}`,
    copiedLabel: "Copiado",
    copyFailedLabel: "Error al copiar",
    copiedToast: "Copiado al portapapeles",
    esp32SketchTab: "Sketch ESP32",
    demoActive: (idx, title) => `activo = ${idx} (${title})`,
    slideOf: (i, total) => `Diapositiva ${i} de ${total}`,
    goToSlide: (i) => `Ir a la diapositiva ${i}`,
    boringSitePlatform: "Sitio Aburrido",
    themeToDark: "Cambiar a modo oscuro",
    themeToLight: "Cambiar a modo claro",
    topoMeshLabel: "MALLA HEADSCALE + TAILSCALE",
    titleAlbums: "Álbumes | AlbertTalksTech",
    albumsPageTitle: "Lugares que he visitado.",
    albumsPageLead: "Notas breves de viaje y álbumes de fotos de los sitios donde disparo. Cada foto se sirve directamente desde mi NAS.",
    albumBackAll: "← Todos los álbumes",
    albumPhotoCount: (n) => (n === 1 ? "1 foto" : `${n} fotos`),
    albumNoPhotos: "Todavía no hay fotos en este álbum.",
    albumsEmpty: "Aún no hay álbumes."
  },
  fr: {
    autoLabel: "Auto",
    autoSystem: "Système",
    autoIp: "IP",
    langMenuLabel: "Choisir la langue",
    skipLink: "Aller au contenu",
    navHome: "Accueil",
    navPhotos: "Photos",
    navAlbums: "Albums",
    navGuides: "Guides",
    navHomelab: "Homelab",
    navBuilds: "Projets",
    navAsk: "Questions",
    navTop: "Haut ↑",
    catAll: "Tout",
    catPlanes: "Avions",
    catBirds: "Oiseaux",
    catFireworks: "Feux d'artifice",
    catAviation: "Aviation",
    catHomelab: "Homelab",
    catHardware: "3D & Matériel",
    catGeneral: "Général",
    viewArch: "Arche",
    viewGrid: "Grille",
    viewStrip: "Pellicule",
    exifFocal: "Focale",
    exifAperture: "Ouverture",
    exifShutter: "Vitesse",
    exifIso: "ISO",
    exifLocation: "Lieu",
    exifGear: "Matériel",
    inspectPhoto: "Voir la photo",
    inspectExif: "Voir EXIF",
    whyIRunIt: "Pourquoi je l'héberge",
    rightNow: "En ce moment",
    upNext: "À venir",
    sendQuestion: "Envoyer la question",
    sendingToAlbert: "Envoi à Albert...",
    cooldownWait: (s) => `Envoyé — attendez ${s}s avant d'en envoyer une autre`,
    toastCopied: "Message copié",
    toastSent: "Question envoyée à Albert",
    toastWait: (s) => `Veuillez patienter ${s}s`,
    confirmWithEmail: (contact) => `Confirmation envoyée de noreply@alberttalkstech.com à ${contact}. Je répondrai vite.`,
    confirmNoEmail: (contact) => `Envoyé à albert@alberttalkstech.com. Je vous répondrai via ${contact}.`,
    play: "Lire",
    pause: "Pause",
    rawTag: "RAW",
    editedTag: "Retouchée",
    titleHome: "AlbertTalksTech | Avions, Homelab et Matériel",
    titlePhotos: "Photos | AlbertTalksTech",
    titleGuides: "Guides de Code | AlbertTalksTech",
    titleHomelab: "Le Homelab | AlbertTalksTech",
    titleBuilds: "À propos & Projets | AlbertTalksTech",
    titleAsk: "Me poser une question | AlbertTalksTech",
    heroTitleHtml: "Salut, je suis Albert.<br>Je photographie des avions, j'héberge des serveurs et je construis du matériel.",
    heroSubtitle: "J'ai 13 ans. La moitié du temps, je suis au bord d'une piste avec un 500mm. L'autre moitié, je bidouille mes serveurs Linux, j'imprime en 3D ou je soude un ESP32.",
    heroBtnPhotos: "Voir les photos",
    heroBtnGames: "Mini-jeux du viseur",
    globeHint: "Glisser pour tourner",
    homePhotosTitle: "Avions, oiseaux et feux d'artifice",
    homePhotosLead: "Douze vraies photos de Hong Kong et Xiamen. Faites tourner l'arche, cliquez sur une image pour son histoire, puis glissez le curseur RAW pour voir la retouche.",
    compareTitle: "Brut de capteur vs. après retouche",
    compareLeadHome: "Glissez la barre. À gauche le fichier RAW brut de ma carte SD, à droite le rendu final.",
    compareLeadPhotos: "Glissez la barre pour voir à quel point un vrai fichier RAW est plat avant l'étalonnage.",
    bannerKicker: "SANS TEMPLATE · HÉBERGÉ À LA MAISON",
    bannerTitle: "Chaque photo est la mienne. Le serveur aussi.",
    bannerCopy: "Ni Wix, ni Squarespace, ni facture cloud. Tout ce site tourne sur mon propre Raspberry Pi 5 et mon homelab Ryzen 7 à la maison.",
    bannerBtnHomelab: "Découvrir le homelab",
    bannerLinkBuilds: "Voir les projets matériel →",
    playTitle: "Vous pensez pouvoir les capturer ?",
    playLead: "Essayez vous-même. Repérez les oiseaux cachés à Hong Kong Park au 500mm, ou suivez un avion au décollage sans flou.",
    playTabBird: "01 · Repérer l'oiseau",
    playTabPan: "02 · Filé sur piste",
    birdPrompt: "Déplacez le viseur 500mm dans le feuillage pour verrouiller l'AF sur l'oiseau.",
    birdHint: "Indice feuillage",
    birdSnap: "Déclencher",
    birdNext: "Oiseau suivant →",
    panPrompt: "Cliquez sur Lancer le décollage puis gardez le cadre AF sur l'avion.",
    panStart: "Lancer le décollage",
    panRetry: "Réessayer →",
    exploreTitle: "Où aller ensuite",
    exploreLead: "Choisissez un sujet. Tout ce que je photographie, code, héberge ou imprime a sa propre page.",
    dirPhotosDesc: "Arche en éventail, grille, pellicule, visionneuse EXIF et comparateur RAW vs. retouche.",
    dirPhotosArrow: "12 photos →",
    dirGuidesName: "Guides de Code",
    dirGuidesDesc: "Apprenez à créer le comparateur RAW, le carrousel en arche, le scroll-snap et les boîtes de copie.",
    dirGuidesArrow: "4 guides →",
    dirHomelabName: "Le Homelab",
    dirHomelabDesc: "Quatre machines (Raspberry Pi 5, Mini PC Ryzen 7, NAS Synology DS925+ et Raspberry Pi 4) pour mes sites, serveurs de jeu, DNS local et sauvegardes RAW.",
    dirHomelabArrow: "4 nœuds →",
    dirBuildsName: "À propos & Projets",
    dirBuildsDesc: "À propos d'Albert, projets à venir, supports imprimés en 3D, PCB maison et code de démarrage ESP32.",
    dirBuildsArrow: "Matériel →",
    dirAskName: "Me contacter",
    dirAskDesc: "FAQ sur le matériel photo, la sécurité homelab et l'impression 3D, plus un formulaire direct.",
    dirAskArrow: "FAQ + Formulaire →",
    connectTitle: "Me trouver en ligne",
    askQuestionLink: "Poser une question →",
    noteYoutube: "Projets tech, démontages et courts clips depuis mon bureau.",
    noteInstagram: "Photos d'avions, oiseaux, feux d'artifice et avancées de l'atelier.",
    noteGithub: "Code, Docker Compose, sketches ESP32 et ce site.",
    noteEmail: "Les questions sur le matériel ou le homelab arrivent directement chez moi.",
    noteBoring: "Mon premier site blague (« This is a boring website »), archivé sur son sous-domaine.",
    footerLegalHtml: '&copy; 2026 AlbertTalksTech. Photos sous licence <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a> (crédit requis, usage non commercial, sans modification). Extraits de code sous <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">licence MIT</a>.',
    photosPageTitle: "Avions, oiseaux et feux d'artifice.",
    photosPageLead: "Douze vraies photos prises au Canon EOS R à Hong Kong et Xiamen. Cliquez sur une image pour les réglages et l'histoire.",
    photosGalleryTitle: "La galerie",
    photosGalleryLead: "Parcourez l'arche, ouvrez la grille ou faites défiler la pellicule. Aucune image IA ni banque d'images.",
    guideCalloutStrong: "Envie de ce comparateur ou de cette arche sur votre site ?",
    guideCalloutSpan: "Récupérez le HTML, CSS et JS pur dans les Guides de Code — sans framework lourd.",
    guideCalloutBtn: "Ouvrir les Guides",
    guidesPageTitle: "Empruntez mon code UI.",
    guidesPageLead: "Testez les démos en direct, comprenez leur fonctionnement et copiez le code dans votre projet.",
    guidesHeading: "Démos & extraits",
    guidesLead: "Zéro framework lourd. Juste du HTML, CSS et JavaScript propre et lisible.",
    guideFilterSliders: "Sliders & UI",
    guideFilterCarousels: "Carrousels",
    homelabPageTitle: "Quatre machines, zéro baie serveur.",
    homelabPageLead: "Pas de rack bruyant dans ma chambre : juste un Raspberry Pi 5, un Mini PC Ryzen 7, un NAS Synology DS925+ et un Raspberry Pi 4 qui bloque les pubs.",
    homelabSectionTitle: "Qui fait quoi",
    homelabSectionLead: "Plus la boîte est grande, plus la charge est lourde. Cliquez sur une machine pour voir ses services.",
    topoSubtitle: "Taille et couleur selon le rôle. Cliquez sur une machine pour inspecter ses services ci-dessous.",
    topoLegCompute: "Calcul & Edge",
    topoLegStorage: "Stockage & Mail",
    topoLegDns: "DNS Réseau",
    topoMeshDesc: "Tunnel pair-à-pair privé reliant les 4 machines sans aucun port SSH exposé",
    buildsPageTitle: "Ce que j'imprime, soude et casse.",
    buildsPageLead: "Mesurer au pied à coulisse, imprimer des supports Pi et porte-bouchons, router des PCB 2 couches et connecter des capteurs ESP32.",
    aboutTitle: "À propos",
    factName: "Prénom",
    factAge: "Âge",
    tabNow: "Maintenant",
    tabNext: "Ensuite",
    aboutLeadProse: "Un week-end je guette la lumière dorée près d'une piste. Le suivant je range mes fichiers Docker Compose, je mesure un support ou je soude un ESP32.",
    benchTabFunctional: "Fonctionnel",
    benchTabCamera: "Supports Photo",
    benchTabRack: "Supports Pi & PC",
    benchTabEsp32: "ESP32",
    benchTabPcb: "PCB",
    benchTabSolder: "Soudure",
    projectsTitle: "Autres sites créés",
    projectsLead: "Projets annexes et anciennes expériences toujours en ligne sur mon homelab.",
    esp32Title: "Modèle ESP32 MQTT",
    esp32Lead: "Code prêt à copier pour connecter un nœud ESP32 de bureau à un broker MQTT local.",
    moreGuidesLink: "Plus de guides →",
    askPageTitle: "Une question ? Demandez-moi.",
    askPageLead: "Matériel photo, erreurs homelab, impression 3D ou fonctionnement de ce site — écrivez-moi, je réponds vraiment.",
    askSectionTitle: "FAQ & boîte de réception",
    askSectionLead: "Consultez les réponses rapides à gauche ou envoyez une nouvelle question à droite.",
    askFormTitle: "Demandez-moi n'importe quoi",
    askNameLabel: "Votre nom",
    askOptional: "(facultatif)",
    askNameHint: "Exemple : Alex",
    askContactLabel: "Comment vous répondre ?",
    askContactHintHtml: 'Laissez votre e-mail pour une confirmation depuis <span class="mono">noreply@alberttalkstech.com</span>, ou un pseudo Instagram / GitHub.',
    askContactPlaceholder: "vous@exemple.com ou @pseudo_instagram",
    askContactErr: "Indiquez un e-mail ou un pseudo pour que je puisse répondre.",
    askTopicLegend: "Sujet",
    askQuestionLabel: "Votre question",
    askQuestionHint: "Au moins 8 caractères. Restez courtois et évitez les infos privées.",
    askQuestionPlaceholder: "Quel objectif recommandes-tu pour débuter le spotting ?",
    askQuestionErr: "Saisissez une question d'au moins 8 caractères.",
    confirmTitle: "Question envoyée",
    confirmReceiptLabel: "Votre question",
    askAnother: "Poser une autre question",
    zoomSkip: "Aller à toutes les photos ↓",
    zoomOpenPhoto: "Ouvrir la photo",
    zoomSwapToRf: "CHANGEMENT D'OBJECTIF · EF 24-105mm (Noir) → RF 100-500mm (Blanc)",
    zoomSwapToEf: "CHANGEMENT D'OBJECTIF · RF 100-500mm (Blanc) → EF 24-105mm (Noir)",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter} à ${aperture}, ${iso}`,
    birdLabel: "OISEAU",
    birdScanning: "ANALYSE DU FEUILLAGE",
    birdTracking: "SUIVI AF...",
    birdLocked: "AF VERROUILLÉ · ŒIL",
    birdHintMsg: "Repérez le frémissement doré dans les feuilles et visez avec votre 500mm !",
    birdSpottedIn: (title, s) => `${title} · repéré en ${s}s`,
    panMode: "1/125s · MODE FILÉ",
    panTracking: (pct) => `SUIVI : ${pct}%`,
    panSharpness: (pct) => `NETTETÉ : ${pct}%`,
    panActivePrompt: "Suivez l'avion avec fluidité au curseur ou au doigt pendant sa montée !",
    panVerdictSharp: (pct) => `Filé ultra-net (${pct}%) !`,
    panVerdictDecent: (pct) => `Bon suivi (${pct}%), léger flou de mouvement`,
    panVerdictMiss: (pct) => `Mise au point ratée (${pct}%), gardez le cadre AF sur le nez`,
    copyLabel: (tab) => `Copier ${tab}`,
    copiedLabel: "Copié",
    copyFailedLabel: "Échec de la copie",
    copiedToast: "Copié dans le presse-papiers",
    esp32SketchTab: "Sketch ESP32",
    demoActive: (idx, title) => `actif = ${idx} (${title})`,
    slideOf: (i, total) => `Diapositive ${i} sur ${total}`,
    goToSlide: (i) => `Aller à la diapositive ${i}`,
    boringSitePlatform: "Site Ennuyeux",
    themeToDark: "Passer en mode sombre",
    themeToLight: "Passer en mode clair",
    topoMeshLabel: "MAILLAGE HEADSCALE + TAILSCALE",
    titleAlbums: "Albums | AlbertTalksTech",
    albumsPageTitle: "Lieux visités.",
    albumsPageLead: "Courts carnets de terrain et albums photo de mes voyages et spots photo. Chaque photo est servie directement depuis mon NAS.",
    albumBackAll: "← Tous les albums",
    albumPhotoCount: (n) => (n === 1 ? "1 photo" : `${n} photos`),
    albumNoPhotos: "Aucune photo dans cet album pour l'instant.",
    albumsEmpty: "Aucun album pour l'instant."
  },
  de: {
    autoLabel: "Auto",
    autoSystem: "System",
    autoIp: "IP",
    langMenuLabel: "Sprache wählen",
    skipLink: "Zum Inhalt springen",
    navHome: "Start",
    navPhotos: "Fotos",
    navAlbums: "Alben",
    navGuides: "Guides",
    navHomelab: "Homelab",
    navBuilds: "Projekte",
    navAsk: "Fragen",
    navTop: "Nach oben ↑",
    catAll: "Alle",
    catPlanes: "Flugzeuge",
    catBirds: "Vögel",
    catFireworks: "Feuerwerk",
    catAviation: "Luftfahrt",
    catHomelab: "Homelab",
    catHardware: "3D & Hardware",
    catGeneral: "Allgemein",
    viewArch: "Fächer",
    viewGrid: "Raster",
    viewStrip: "Filmstreifen",
    exifFocal: "Brennweite",
    exifAperture: "Blende",
    exifShutter: "Belichtung",
    exifIso: "ISO",
    exifLocation: "Ort",
    exifGear: "Ausrüstung",
    inspectPhoto: "Foto ansehen",
    inspectExif: "EXIF ansehen",
    whyIRunIt: "Warum ich es betreibe",
    rightNow: "Aktuell",
    upNext: "Als Nächstes",
    sendQuestion: "Frage senden",
    sendingToAlbert: "Sende an Albert...",
    cooldownWait: (s) => `Gesendet — bitte ${s}s warten`,
    toastCopied: "Nachricht kopiert",
    toastSent: "Frage an Albert gesendet",
    toastWait: (s) => `Bitte ${s}s warten`,
    confirmWithEmail: (contact) => `Bestätigung von noreply@alberttalkstech.com an ${contact} gesendet. Ich melde mich bald.`,
    confirmNoEmail: (contact) => `An albert@alberttalkstech.com gesendet. Ich antworte über ${contact}.`,
    play: "Start",
    pause: "Pause",
    rawTag: "RAW",
    editedTag: "Bearbeitet",
    titleHome: "AlbertTalksTech | Flugzeuge, Homelab & Hardware",
    titlePhotos: "Fotos | AlbertTalksTech",
    titleGuides: "Code-Guides | AlbertTalksTech",
    titleHomelab: "Das Homelab | AlbertTalksTech",
    titleBuilds: "Über mich & Projekte | AlbertTalksTech",
    titleAsk: "Frag mich | AlbertTalksTech",
    heroTitleHtml: "Hi, ich bin Albert.<br>Ich fotografiere Flugzeuge, betreibe Server und baue Hardware.",
    heroSubtitle: "Ich bin 13. Die halbe Zeit stehe ich mit einem 500mm-Objektiv an der Startbahn oder am Hafen. Die andere Hälfte tüftle ich an Linux-Servern, 3D-Drucken oder einem ESP32.",
    heroBtnPhotos: "Zu den Fotos",
    heroBtnGames: "Sucher-Minispiele spielen",
    globeHint: "Ziehen zum Drehen",
    homePhotosTitle: "Flugzeuge, Vögel und Feuerwerk",
    homePhotosLead: "Zwölf echte Aufnahmen aus Hongkong und Xiamen. Blättere durch den Fächer, klicke auf ein Bild für die Geschichte und ziehe den RAW-Regler.",
    compareTitle: "Direkt aus der Kamera vs. nach dem Edit",
    compareLeadHome: "Ziehe den Regler. Links die flache RAW-Datei direkt von der SD-Karte, rechts der fertige Look.",
    compareLeadPhotos: "Ziehe den Regler, um zu sehen, wie flach ein echtes RAW vor dem Color Grading aussieht.",
    bannerKicker: "KEIN BAUKASTEN · ZUHAUSE GEHOSTET",
    bannerTitle: "Jedes Foto ist meins. Der Server auch.",
    bannerCopy: "Kein Wix, kein Squarespace, keine Cloud-Rechnung. Diese ganze Website läuft auf meinem eigenen Raspberry Pi 5 und Ryzen 7 Homelab zuhause.",
    bannerBtnHomelab: "Ins Homelab schauen",
    bannerLinkBuilds: "Hardware-Projekte ansehen →",
    playTitle: "Schaffst du diese Shots auch?",
    playLead: "Probier es aus. Finde versteckte Singvögel im Hong Kong Park bei 500mm oder ziehe sauber mit einem startenden Jet mit.",
    playTabBird: "01 · Vogel finden",
    playTabPan: "02 · Runway-Mitzieher",
    birdPrompt: "Bewege den 500mm-Sucher durch das Laub, bis der Augen-AF den Vogel erfasst.",
    birdHint: "Blätter-Hinweis",
    birdSnap: "Auslösen",
    birdNext: "Nächster Vogel →",
    panPrompt: "Klicke auf Start freigeben und halte das AF-Feld auf dem steigenden Jet.",
    panStart: "Start freigeben",
    panRetry: "Nochmal versuchen →",
    exploreTitle: "Wohin als Nächstes",
    exploreLead: "Such dir ein Thema aus. Alles, was ich fotografiere, programmiere, hoste oder drucke, hat eine eigene Seite.",
    dirPhotosDesc: "Fächer-Galerie, Raster, Filmstreifen, EXIF-Lightbox und echter RAW-vs.-Edit-Vergleichsregler.",
    dirPhotosArrow: "12 Fotos →",
    dirGuidesName: "Code-Guides",
    dirGuidesDesc: "Lerne, wie RAW-Slider, Fächer-Karussell, Scroll-Snap und Kopierboxen funktionieren – mit Code zum Kopieren.",
    dirGuidesArrow: "4 Guides →",
    dirHomelabName: "Das Homelab",
    dirHomelabDesc: "Vier Rechner (Raspberry Pi 5, Ryzen 7 Mini-PC, Synology DS925+ NAS und Raspberry Pi 4) für Websites, Gameserver, lokales DNS und RAW-Backups.",
    dirHomelabArrow: "4 Nodes →",
    dirBuildsName: "Über mich & Projekte",
    dirBuildsDesc: "Über Albert, kommende Projekte, 3D-gedruckte Halterungen, eigene Platinen und ein ESP32-Starter-Sketch.",
    dirBuildsArrow: "Hardware →",
    dirAskName: "Frag mich",
    dirAskDesc: "Q&A zu Spotting-Ausrüstung, Homelab-Sicherheit und 3D-Druck sowie ein Formular direkt in mein Postfach.",
    dirAskArrow: "Q&A + Formular →",
    connectTitle: "Finde mich online",
    askQuestionLink: "Frage stellen →",
    noteYoutube: "Tech-Builds, Teardowns und kurze Clips von meinem Schreibtisch.",
    noteInstagram: "Planespotting-Fotos, Vögel, Feuerwerk und Werkbank-Updates.",
    noteGithub: "Code, Docker-Compose-Dateien, ESP32-Sketches und diese Website.",
    noteEmail: "Fragen zu Ausrüstung oder Homelabs landen direkt in meinem Postfach.",
    noteBoring: "Mein erstes Spaßprojekt („This is a boring website“), archiviert auf eigener Subdomain.",
    footerLegalHtml: '&copy; 2026 AlbertTalksTech. Fotos unter <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a> (Namensnennung, nicht-kommerziell, keine Bearbeitung). Code-Snippets unter <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT-Lizenz</a>.',
    photosPageTitle: "Flugzeuge, Vögel und Feuerwerk.",
    photosPageLead: "Zwölf echte Aufnahmen aus Hongkong und Xiamen mit meiner Canon EOS R. Klicke auf ein Bild für Kameraeinstellungen und Story.",
    photosGalleryTitle: "Die Galerie",
    photosGalleryLead: "Blättere im Fächer, öffne das Raster oder scrolle den Filmstreifen. Nichts hier ist KI oder Stock.",
    guideCalloutStrong: "Willst du diesen Slider oder Fächer auf deiner eigenen Seite?",
    guideCalloutSpan: "Hol dir das reine HTML, CSS und JS in den Code-Guides – ganz ohne schwere Frameworks.",
    guideCalloutBtn: "Code-Guides öffnen",
    guidesPageTitle: "Klau meinen UI-Code.",
    guidesPageLead: "Spiele mit den Live-Demos, schau dir an wie Slider und Karussells funktionieren und kopiere den Code direkt in deine Seite.",
    guidesHeading: "Live-Demos & Snippets",
    guidesLead: "Null schwere Frameworks. Nur sauberes HTML, CSS und JavaScript, das man wirklich lesen kann.",
    guideFilterSliders: "Slider & UI",
    guideFilterCarousels: "Karussells",
    homelabPageTitle: "Vier Rechner, null Server-Rack.",
    homelabPageLead: "Kein lautes Rechenzentrum im Zimmer – nur ein Raspberry Pi 5 Edge-Gateway, ein Ryzen 7 Mini-PC, ein Synology DS925+ NAS und ein Raspberry Pi 4 als Werbeblocker.",
    homelabSectionTitle: "Wer macht was",
    homelabSectionLead: "Größere Box = schwerere Aufgabe. Klicke auf einen Rechner, um Dienste und Gründe zu sehen.",
    topoSubtitle: "Nach Rolle skaliert und farblich markiert. Klicke auf einen Rechner für Details unten.",
    topoLegCompute: "Compute & Edge",
    topoLegStorage: "Speicher & Mail",
    topoLegDns: "Netzwerk-DNS",
    topoMeshDesc: "Privater Peer-to-Peer-Tunnel für alle vier Rechner ohne offene SSH-Ports",
    buildsPageTitle: "Was ich drucke, löte und kaputtmache.",
    buildsPageLead: "Teile mit dem Messschieber ausmessen, Pi-Halterungen drucken, 2-Lagen-PCBs routen und ESP32-Sensoren ins Heimnetz bringen.",
    aboutTitle: "Über mich",
    factName: "Name",
    factAge: "Alter",
    tabNow: "Aktuell",
    tabNext: "Demnächst",
    aboutLeadProse: "Ein Wochenende warte ich an der Startbahn auf gutes Abendlicht. Das nächste räume ich Docker Compose auf, messe eine Halterung aus oder löte einen ESP32.",
    benchTabFunctional: "Funktional",
    benchTabCamera: "Kamera-Halter",
    benchTabRack: "Pi- & PC-Halter",
    benchTabEsp32: "ESP32",
    benchTabPcb: "PCBs",
    benchTabSolder: "Löten",
    projectsTitle: "Weitere Websites von mir",
    projectsLead: "Nebenprojekte und ältere Experimente, die noch live in meinem Homelab laufen.",
    esp32Title: "ESP32 MQTT Starter-Sketch",
    esp32Lead: "Kopierfertige Vorlage, um einen ESP32-Node mit einem lokalen MQTT-Broker im Homelab zu verbinden.",
    moreGuidesLink: "Mehr Guides →",
    askPageTitle: "Hast du eine Frage? Frag mich.",
    askPageLead: "Planespotting-Ausrüstung, Homelab-Fehler, 3D-Druck oder wie diese Seite funktioniert – schreib mir, ich antworte wirklich.",
    askSectionTitle: "Häufige Fragen & Postfach",
    askSectionLead: "Schau links in die schnellen Antworten oder schick mir rechts direkt eine neue Frage.",
    askFormTitle: "Frag mich alles",
    askNameLabel: "Dein Name",
    askOptional: "(optional)",
    askNameHint: "Beispiel: Alex",
    askContactLabel: "Wie kann ich antworten?",
    askContactHintHtml: 'Hinterlasse deine E-Mail für eine Bestätigung von <span class="mono">noreply@alberttalkstech.com</span> oder einen Instagram-/GitHub-Namen.',
    askContactPlaceholder: "du@beispiel.de oder @instagram_name",
    askContactErr: "Bitte gib eine E-Mail oder einen Benutzernamen an, damit ich antworten kann.",
    askTopicLegend: "Thema",
    askQuestionLabel: "Deine Frage",
    askQuestionHint: "Mindestens 8 Zeichen. Bleib freundlich und teile keine privaten Daten.",
    askQuestionPlaceholder: "Welches Objektiv eignet sich für den Einstieg ins Planespotting?",
    askQuestionErr: "Bitte gib eine Frage mit mindestens 8 Zeichen ein.",
    confirmTitle: "Frage gesendet",
    confirmReceiptLabel: "Deine Frage prüfen",
    askAnother: "Noch eine Frage stellen",
    zoomSkip: "Zu allen Fotos springen ↓",
    zoomOpenPhoto: "Foto öffnen",
    zoomSwapToRf: "OBJEKTIVWECHSEL · EF 24-105mm (Schwarz) → RF 100-500mm (Weiß)",
    zoomSwapToEf: "OBJEKTIVWECHSEL · RF 100-500mm (Weiß) → EF 24-105mm (Schwarz)",
    zoomMeta: (loc, shutter, aperture, iso) => `${loc} · ${shutter} bei ${aperture}, ${iso}`,
    birdLabel: "VOGEL",
    birdScanning: "LAUB WIRD GESCANNT",
    birdTracking: "AF-VERFOLGUNG...",
    birdLocked: "AUGEN-AF GESPERRT",
    birdHintMsg: "Achte auf das goldene Rascheln im Laub und richte dein 500mm dorthin!",
    birdSpottedIn: (title, s) => `${title} · in ${s}s entdeckt`,
    panMode: "1/125s · MITZIEHER-MODUS",
    panTracking: (pct) => `TRACKING: ${pct}%`,
    panSharpness: (pct) => `SCHÄRFE: ${pct}%`,
    panActivePrompt: "Folge dem Jet ruhig mit Maus oder Finger beim Abheben und Steigen!",
    panVerdictSharp: (pct) => `Knackscharfer Mitzieher (${pct}%)!`,
    panVerdictDecent: (pct) => `Gutes Tracking (${pct}%), leichte Bewegungsunschärfe`,
    panVerdictMiss: (pct) => `Fokus verfehlt (${pct}%), halte das AF-Feld auf der Nase`,
    copyLabel: (tab) => `${tab} kopieren`,
    copiedLabel: "Kopiert",
    copyFailedLabel: "Kopieren fehlgeschlagen",
    copiedToast: "In die Zwischenablage kopiert",
    esp32SketchTab: "ESP32-Sketch",
    demoActive: (idx, title) => `aktiv = ${idx} (${title})`,
    slideOf: (i, total) => `Folie ${i} von ${total}`,
    goToSlide: (i) => `Zu Folie ${i} wechseln`,
    boringSitePlatform: "Boring Site",
    themeToDark: "Zum Dunkelmodus wechseln",
    themeToLight: "Zum Hellmodus wechseln",
    topoMeshLabel: "HEADSCALE + TAILSCALE MESH",
    titleAlbums: "Alben | AlbertTalksTech",
    albumsPageTitle: "Orte, an denen ich war.",
    albumsPageLead: "Kurze Reiseberichte und Fotoalben von meinen Trips und Spotting-Orten. Jedes Albumfoto kommt direkt von meinem NAS.",
    albumBackAll: "← Alle Alben",
    albumPhotoCount: (n) => (n === 1 ? "1 Foto" : `${n} Fotos`),
    albumNoPhotos: "In diesem Album sind noch keine Fotos.",
    albumsEmpty: "Noch keine Alben."
  }
};

let currentLang = "en";
let detectionSource = "system"; // "url" | "manual" | "system" | "ip"
let detectedCountry = null;

const originalTextMap = new WeakMap();
const originalHtmlMap = new WeakMap();
const originalAttrMap = new WeakMap();

function rememberText(el) {
  if (!originalTextMap.has(el)) originalTextMap.set(el, el.textContent);
}
function rememberHtml(el) {
  if (!originalHtmlMap.has(el)) originalHtmlMap.set(el, el.innerHTML);
}
function rememberAttr(el, attr) {
  let map = originalAttrMap.get(el);
  if (!map) {
    map = new Map();
    originalAttrMap.set(el, map);
  }
  if (!map.has(attr)) map.set(attr, el.getAttribute(attr));
}

function setText(selectorOrEl, value) {
  const el = typeof selectorOrEl === "string" ? document.querySelector(selectorOrEl) : selectorOrEl;
  if (!el) return;
  rememberText(el);
  el.textContent = currentLang === "en" || value == null ? originalTextMap.get(el) : value;
}

function setHtml(selectorOrEl, value) {
  const el = typeof selectorOrEl === "string" ? document.querySelector(selectorOrEl) : selectorOrEl;
  if (!el) return;
  rememberHtml(el);
  el.innerHTML = currentLang === "en" || value == null ? originalHtmlMap.get(el) : value;
}

function setAttr(selectorOrEl, attr, value) {
  const el = typeof selectorOrEl === "string" ? document.querySelector(selectorOrEl) : selectorOrEl;
  if (!el) return;
  rememberAttr(el, attr);
  const orig = originalAttrMap.get(el)?.get(attr);
  const target = currentLang === "en" || value == null ? orig : value;
  if (target == null) el.removeAttribute(attr);
  else el.setAttribute(attr, target);
}

export function getActiveLang() {
  return currentLang;
}

export function t(key, ...args) {
  const pack = UI[currentLang] || UI.en;
  const val = pack[key] !== undefined ? pack[key] : UI.en[key];
  if (typeof val === "function") return val(...args);
  return val !== undefined ? val : key;
}

export function localizePhoto(photo) {
  if (!photo || currentLang === "en") return photo;
  const ov = CONTENT_I18N[currentLang]?.photos?.[photo.id];
  return ov ? { ...photo, ...ov } : photo;
}

export function localizeObsessions(key, items) {
  if (currentLang === "en") return items;
  return CONTENT_I18N[currentLang]?.obsessions?.[key] || items;
}

export function localizeBench(key, item) {
  if (!item || currentLang === "en") return item;
  const ov = CONTENT_I18N[currentLang]?.bench?.[key];
  return ov ? { ...item, ...ov } : item;
}

export function localizeHomelab(node) {
  if (!node || currentLang === "en") return node;
  const ov = CONTENT_I18N[currentLang]?.homelab?.[node.id];
  return ov ? { ...node, ...ov } : node;
}

export function localizeQa(item) {
  if (!item || currentLang === "en") return item;
  const ov = CONTENT_I18N[currentLang]?.qa?.[item.id];
  return ov ? { ...item, ...ov } : item;
}

function detectSystemLang() {
  const list = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  for (const raw of list) {
    const norm = normalizeLang(raw);
    if (norm && SUPPORTED_CODES.has(norm)) return norm;
  }
  return null;
}

function getStoredLang() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val && SUPPORTED_CODES.has(val) ? val : null;
  } catch {
    return null;
  }
}

function getPageKind() {
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith("/photos.html") || path.endsWith("/photos")) return "photos";
  if (path.endsWith("/albums.html") || path.endsWith("/albums")) return "albums";
  if (path.endsWith("/guides.html") || path.endsWith("/guides")) return "guides";
  if (path.endsWith("/homelab.html") || path.endsWith("/homelab")) return "homelab";
  if (path.endsWith("/builds.html") || path.endsWith("/builds")) return "builds";
  if (path.endsWith("/ask.html") || path.endsWith("/ask")) return "ask";
  return "home";
}

function applyDomTranslations() {
  const dict = UI[currentLang] || UI.en;
  document.documentElement.lang = currentLang;

  // Title per page
  const page = getPageKind();
  const titleKeys = {
    home: "titleHome",
    photos: "titlePhotos",
    albums: "titleAlbums",
    guides: "titleGuides",
    homelab: "titleHomelab",
    builds: "titleBuilds",
    ask: "titleAsk"
  };
  const titleEl = document.querySelector("title");
  if (titleEl) setText(titleEl, dict[titleKeys[page]]);

  // Shared chrome
  setText(".skip-link", dict.skipLink);
  setText(".theme-state-to-dark .visually-hidden", dict.themeToDark);
  setText(".theme-state-to-light .visually-hidden", dict.themeToLight);

  const navMap = {
    "index.html": dict.navHome,
    "photos.html": dict.navPhotos,
    "albums.html": dict.navAlbums,
    "guides.html": dict.navGuides,
    "homelab.html": dict.navHomelab,
    "builds.html": dict.navBuilds,
    "ask.html": dict.navAsk
  };
  document.querySelectorAll(".site-nav a, .site-footer-nav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (href === "#top") {
      setText(a, dict.navTop);
      return;
    }
    for (const [file, label] of Object.entries(navMap)) {
      if (href.endsWith(file)) {
        setText(a, label);
        break;
      }
    }
  });

  // Breadcrumbs
  const crumbLink = document.querySelector(".page-crumb a");
  if (crumbLink) setText(crumbLink, dict.navHome);
  const crumbCurrent = document.querySelector(".page-crumb > span:last-child");
  if (crumbCurrent) {
    const crumbLabels = {
      photos: dict.navPhotos,
      albums: dict.navAlbums,
      guides: dict.navGuides,
      homelab: dict.navHomelab,
      builds: dict.navBuilds,
      ask: dict.navAsk
    };
    if (crumbLabels[page]) setText(crumbCurrent, crumbLabels[page]);
  }

  // Footer legal
  setHtml(".footer-legal p", dict.footerLegalHtml);

  // Common photo filters & view segmented
  document.querySelectorAll("[data-photo-filter]").forEach((btn) => {
    const f = btn.dataset.photoFilter;
    const map = { all: dict.catAll, planes: dict.catPlanes, birds: dict.catBirds, fireworks: dict.catFireworks };
    if (map[f]) setText(btn, map[f]);
  });
  const seg = document.getElementById("gallery-view-seg");
  if (seg) {
    const segBtns = seg.querySelectorAll(":scope > button[value]");
    const vMap = { arch: dict.viewArch, grid: dict.viewGrid, strip: dict.viewStrip };
    segBtns.forEach((b) => {
      if (vMap[b.value]) setText(b, vMap[b.value]);
    });
    if (typeof seg.refresh === "function") seg.refresh();
  }
  setText("#arch-inspect", dict.inspectExif);
  const filmstripLabel = document.querySelector("#filmstrip-inspect .lg-button__label") || document.getElementById("filmstrip-inspect");
  if (filmstripLabel) setText(filmstripLabel, dict.inspectExif);
  const rawBody = document.querySelector(".compare-tag-left .lg-panel__body") || document.querySelector(".compare-tag-left");
  const editedBody = document.querySelector(".compare-tag-right .lg-panel__body") || document.querySelector(".compare-tag-right");
  if (rawBody) setText(rawBody, dict.rawTag);
  if (editedBody) setText(editedBody, dict.editedTag);
  setText("#compare-title", dict.compareTitle);

  // Compare preset buttons
  const presets = CONTENT_I18N[currentLang]?.comparePresets;
  document.querySelectorAll("[data-compare-id]").forEach((btn) => {
    const id = btn.dataset.compareId;
    setText(btn, presets?.[id]);
  });

  // Connect section (home & ask)
  setText("#connect-title", dict.connectTitle);
  setText(".connect-section .hero-text-link", dict.askQuestionLink);
  document.querySelectorAll(".link-row").forEach((row) => {
    const href = row.getAttribute("href") || "";
    const note = row.querySelector(".link-note");
    if (!note) return;
    if (href.includes("youtube.com")) setText(note, dict.noteYoutube);
    else if (href.includes("instagram.com")) setText(note, dict.noteInstagram);
    else if (href.includes("github.com")) setText(note, dict.noteGithub);
    else if (href.startsWith("mailto:")) setText(note, dict.noteEmail);
    else if (href.includes("boring.alberttalkstech.com")) {
      setText(note, dict.noteBoring);
      setText(row.querySelector(".link-platform"), dict.boringSitePlatform);
    }
  });

  // Home page specifics
  if (page === "home") {
    setHtml("#hero-title", dict.heroTitleHtml);
    setText(".hero-subtitle", dict.heroSubtitle);
    setText(".hero-actions .att-btn-primary", dict.heroBtnPhotos);
    setText(".hero-actions .hero-text-link", dict.heroBtnGames);
    setText(".globe-hint", dict.globeHint);
    const heroInspect =
      document.querySelector(".hero-overlay-bar [data-open-photo] .lg-button__label > span") ||
      document.querySelector(".hero-overlay-bar [data-open-photo] > span");
    if (heroInspect) setText(heroInspect, dict.inspectPhoto);

    const misc = CONTENT_I18N[currentLang]?.misc;
    setText("#bird-af-state", misc?.birdScanning);
    setText("#bird-reveal-title", misc?.birdSpotted);
    setText("#pan-reveal-title", misc?.panSharp);
    setText("#pan-sharpness", misc?.panMode);

    setText("#photos-title", dict.homePhotosTitle);
    setText("#photos .section-lead", dict.homePhotosLead);
    setText(".compare-lead", dict.compareLeadHome);

    setText(".editorial-banner-kicker", dict.bannerKicker);
    setText("#banner-title", dict.bannerTitle);
    setText(".editorial-banner-copy", dict.bannerCopy);
    setText(".editorial-banner-actions .att-btn-primary", dict.bannerBtnHomelab);
    setText(".editorial-banner-link", dict.bannerLinkBuilds);

    setText("#play-title", dict.playTitle);
    setText("#camera-play .section-lead", dict.playLead);
    setText('[data-play-mode="bird"]', dict.playTabBird);
    setText('[data-play-mode="pan"]', dict.playTabPan);
    setText("#bird-prompt", dict.birdPrompt);
    setText("#bird-hint", dict.birdHint);
    const snapSpan = document.querySelector("#bird-snap span:last-child");
    if (snapSpan) setText(snapSpan, dict.birdSnap);
    setText("#bird-next", dict.birdNext);
    setText("#pan-prompt", dict.panPrompt);
    setText("#pan-start", dict.panStart);
    setText("#pan-retry", dict.panRetry);

    setText("#explore-title", dict.exploreTitle);
    setText("#explore .section-lead", dict.exploreLead);
    document.querySelectorAll(".topic-dir-row").forEach((row) => {
      const href = row.getAttribute("href") || "";
      const nameEl = row.querySelector(".topic-dir-name");
      const descEl = row.querySelector(".topic-dir-desc");
      const arrowEl = row.querySelector(".topic-dir-arrow");
      if (href.endsWith("photos.html")) {
        setText(nameEl, dict.navPhotos);
        setText(descEl, dict.dirPhotosDesc);
        setText(arrowEl, dict.dirPhotosArrow);
      } else if (href.endsWith("guides.html")) {
        setText(nameEl, dict.dirGuidesName);
        setText(descEl, dict.dirGuidesDesc);
        setText(arrowEl, dict.dirGuidesArrow);
      } else if (href.endsWith("homelab.html")) {
        setText(nameEl, dict.dirHomelabName);
        setText(descEl, dict.dirHomelabDesc);
        setText(arrowEl, dict.dirHomelabArrow);
      } else if (href.endsWith("builds.html")) {
        setText(nameEl, dict.dirBuildsName);
        setText(descEl, dict.dirBuildsDesc);
        setText(arrowEl, dict.dirBuildsArrow);
      } else if (href.endsWith("ask.html")) {
        setText(nameEl, dict.dirAskName);
        setText(descEl, dict.dirAskDesc);
        setText(arrowEl, dict.dirAskArrow);
      }
    });
  }

  // Albums page specifics
  if (page === "albums") {
    setText("#albums-index-view .page-title", dict.albumsPageTitle);
    setText("#albums-index-view .page-lead", dict.albumsPageLead);
    setText("#album-photos-heading", dict.navPhotos);
  }

  // Photos page specifics
  if (page === "photos") {
    setText(".page-title", dict.photosPageTitle);
    setText(".page-lead", dict.photosPageLead);
    setText(".zoom-skip-btn", dict.zoomSkip);
    setText("#zoom-inspect", dict.zoomOpenPhoto);
    setText("#photos-title", dict.photosGalleryTitle);
    setText("#photos .section-lead", dict.photosGalleryLead);
    setText(".compare-lead", dict.compareLeadPhotos);
    setText(".guide-callout-copy strong", dict.guideCalloutStrong);
    setText(".guide-callout-copy span", dict.guideCalloutSpan);
    setText(".guide-callout .att-btn-primary", dict.guideCalloutBtn);
  }

  // Guides page specifics
  if (page === "guides") {
    setText(".page-title", dict.guidesPageTitle);
    setText(".page-lead", dict.guidesPageLead);
    setText("#guides-heading", dict.guidesHeading);
    setText("#guides-list .section-lead", dict.guidesLead);
    setText('[data-guide-filter="all"]', dict.catAll);
    setText('[data-guide-filter="sliders"]', dict.guideFilterSliders);
    setText('[data-guide-filter="carousels"]', dict.guideFilterCarousels);

    const gDict = CONTENT_I18N[currentLang]?.guides;
    ["guide-compare", "guide-arch", "guide-snap", "guide-copy"].forEach((id) => {
      const art = document.getElementById(id);
      if (!art) return;
      const g = gDict?.[id];
      setText(art.querySelector(".guide-title"), g?.title);
      setText(art.querySelector(".guide-badge"), g?.badge);
      setText(art.querySelector(".guide-summary"), g?.summary);
      if (g?.points) {
        art.querySelectorAll(".guide-points li").forEach((li, i) => {
          setHtml(li, g.points[i]);
        });
      } else {
        art.querySelectorAll(".guide-points li").forEach((li) => {
          setHtml(li, null);
        });
      }
      const demoLabel = art.querySelector(".guide-demo-bar > span:first-child, .snap-demo-top > span:first-child");
      if (demoLabel) setText(demoLabel, g?.demoBar);
    });
    setText("#demo-arch-prev", gDict?.prev);
    setText("#demo-arch-next", gDict?.next);
    setText('[data-snap-dir="-1"]', gDict?.prev);
    setText('[data-snap-dir="1"]', gDict?.next);
  }

  // Homelab page specifics
  if (page === "homelab") {
    setText(".page-title", dict.homelabPageTitle);
    setText(".page-lead", dict.homelabPageLead);
    setText("#homelab-title", dict.homelabSectionTitle);
    setText("#homelab .section-lead", dict.homelabSectionLead);
    setText(".topo-subtitle", dict.topoSubtitle);
    const legendItems = document.querySelectorAll(".topo-legend li");
    if (legendItems[0]) setHtml(legendItems[0], `<span class="topo-dot topo-dot-primary" aria-hidden="true"></span>${dict.topoLegCompute || "Compute &amp; Edge"}`);
    if (legendItems[1]) setHtml(legendItems[1], `<span class="topo-dot topo-dot-storage" aria-hidden="true"></span>${dict.topoLegStorage || "Storage &amp; Mail"}`);
    if (legendItems[2]) setHtml(legendItems[2], `<span class="topo-dot topo-dot-dns" aria-hidden="true"></span>${dict.topoLegDns || "Network DNS"}`);
    setText(".topo-mesh-label", dict.topoMeshLabel);
    setText(".topo-mesh-desc", dict.topoMeshDesc);

    const topoDict = CONTENT_I18N[currentLang]?.topo;
    document.querySelectorAll("[data-topo-node]").forEach((nodeEl) => {
      const key = nodeEl.dataset.topoNode;
      const ov = topoDict?.[key];
      setText(nodeEl.querySelector(".topo-role"), ov?.role);
      setText(nodeEl.querySelector(".topo-summary"), ov?.summary);
      setText(nodeEl.querySelector(".topo-flow"), ov?.flow);
    });
  }

  // Builds page specifics
  if (page === "builds") {
    setText(".page-title", dict.buildsPageTitle);
    setText(".page-lead", dict.buildsPageLead);
    setText("#about-title", dict.aboutTitle);
    const factDts = document.querySelectorAll(".facts-dl dt");
    if (factDts[0]) setText(factDts[0], dict.factName);
    if (factDts[1]) setText(factDts[1], dict.factAge);
    setText('[data-obs-tab="now"]', dict.tabNow);
    setText('[data-obs-tab="next"]', dict.tabNext);
    setText(".body-prose-lead", dict.aboutLeadProse);
    setHtml(".workbench-caption", CONTENT_I18N[currentLang]?.misc?.workbenchCaptionHtml);
    setText('[data-bench-tab="functional"]', dict.benchTabFunctional);
    setText('[data-bench-tab="camera"]', dict.benchTabCamera);
    setText('[data-bench-tab="rack"]', dict.benchTabRack);
    setText('[data-bench-tab="esp32"]', dict.benchTabEsp32);
    setText('[data-bench-tab="pcb"]', dict.benchTabPcb);
    setText('[data-bench-tab="solder"]', dict.benchTabSolder);
    setText("#projects-title", dict.projectsTitle);
    setText("#projects .section-lead", dict.projectsLead);
    setText("#esp32-title", dict.esp32Title);
    setText("#esp32-snippet .section-lead", dict.esp32Lead);
    setText("#esp32-snippet .hero-text-link", dict.moreGuidesLink);
  }

  // Ask page specifics
  if (page === "ask") {
    setText(".page-title", dict.askPageTitle);
    setText(".page-lead", dict.askPageLead);
    setText("#ask-title", dict.askSectionTitle);
    setText("#ask .section-lead", dict.askSectionLead);
    setText('[data-qa-filter="all"]', dict.catAll);
    setText('[data-qa-filter="aviation"]', dict.catAviation);
    setText('[data-qa-filter="homelab"]', dict.catHomelab);
    setText('[data-qa-filter="hardware"]', dict.catHardware);
    setText('[data-qa-filter="general"]', dict.catGeneral);
    setText("#ask-form-title", dict.askFormTitle);
    setHtml(".form-sub", CONTENT_I18N[currentLang]?.misc?.askFormSubHtml);
    const nameLabel = document.querySelector('label[for="asker-name"]');
    if (nameLabel && dict.askNameLabel) {
      setHtml(nameLabel, `${dict.askNameLabel} <span class="label-opt">${dict.askOptional || "(optional)"}</span>`);
    }
    setText("#name-hint", dict.askNameHint);
    const contactLabel = document.querySelector('label[for="asker-contact"]');
    if (contactLabel && dict.askContactLabel) {
      setHtml(contactLabel, `${dict.askContactLabel} <span aria-hidden="true">*</span>`);
    }
    setHtml("#contact-hint", dict.askContactHintHtml);
    setAttr("#asker-contact", "placeholder", dict.askContactPlaceholder);
    setText("#contact-error", dict.askContactErr);
    setText(".topic-fieldset legend", dict.askTopicLegend);
    const topicSpans = document.querySelectorAll(".topic-tile span");
    if (topicSpans[0]) setText(topicSpans[0], dict.catAviation);
    if (topicSpans[1]) setText(topicSpans[1], dict.catHomelab);
    if (topicSpans[2]) setText(topicSpans[2], dict.catHardware);
    if (topicSpans[3]) setText(topicSpans[3], dict.catGeneral);
    const qLabel = document.querySelector('label[for="asker-question"]');
    if (qLabel && dict.askQuestionLabel) {
      setHtml(qLabel, `${dict.askQuestionLabel} <span aria-hidden="true">*</span>`);
    }
    setText("#question-hint", dict.askQuestionHint);
    setAttr("#asker-question", "placeholder", dict.askQuestionPlaceholder);
    setText("#question-error", dict.askQuestionErr);
    setText(".confirm-title", dict.confirmTitle);
    setText(".confirm-receipt-label", dict.confirmReceiptLabel);
    setText("#ask-another", dict.askAnother);
  }
}

let langMenuEl = null;
let langTriggerEl = null;
let langCodeSpan = null;
let autoBtnEl = null;

function syncLangUi() {
  const meta = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];
  if (langCodeSpan) langCodeSpan.textContent = meta.short;
  if (langTriggerEl) {
    langTriggerEl.setAttribute("aria-label", `${meta.short}, ${t("langMenuLabel")}: ${meta.native}`);
    langTriggerEl.title = `${meta.native}`;
  }
  if (langMenuEl) {
    langMenuEl.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const active = btn.dataset.langOption === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });
  }
  if (autoBtnEl) {
    const isAuto = detectionSource !== "manual" && detectionSource !== "url";
    autoBtnEl.classList.toggle("is-active", isAuto);
    autoBtnEl.setAttribute("aria-checked", String(isAuto));
    const sourceText = detectionSource === "ip" && detectedCountry
      ? `${t("autoIp")} · ${detectedCountry}`
      : t("autoSystem");
    const badge = autoBtnEl.querySelector(".lang-auto-src");
    const label = autoBtnEl.querySelector(".lang-opt-name");
    if (label) label.textContent = t("autoLabel");
    if (badge) badge.textContent = sourceText;
  }
}

export function setLanguage(lang, { persist = true, source = "manual" } = {}) {
  const normalized = normalizeLang(lang) || "en";
  currentLang = SUPPORTED_CODES.has(normalized) ? normalized : "en";
  detectionSource = source;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch {}
  }
  applyDomTranslations();
  syncLangUi();
  window.dispatchEvent(new CustomEvent("att:langchange", { detail: { lang: currentLang, source } }));
}

function resetToAuto() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  const sys = detectSystemLang();
  if (sys) {
    setLanguage(sys, { persist: false, source: "system" });
  } else {
    setLanguage("en", { persist: false, source: "system" });
    fetchGeoLocaleFallback(true);
  }
}

function mountLanguageBar() {
  const controls = document.querySelector(".nav-controls");
  if (!controls || document.getElementById("lang-switcher")) return;

  const wrap = document.createElement("div");
  wrap.id = "lang-switcher";
  wrap.className = "lang-switcher";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "lang-trigger";
  trigger.setAttribute("aria-haspopup", "menu");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", "lang-menu");
  trigger.innerHTML = `
    <svg class="lang-globe-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5"></circle>
      <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19"></path>
    </svg>
    <span class="lang-code mono">EN</span>
    <svg class="lang-caret" viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m4.5 6.5 3.5 3.5 3.5-3.5"></path>
    </svg>
  `;

  const menu = document.createElement("div");
  menu.id = "lang-menu";
  menu.className = "lang-menu";
  menu.setAttribute("role", "menu");
  menu.hidden = true;

  LANGUAGES.forEach((lang) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "lang-option";
    item.setAttribute("role", "menuitemradio");
    item.dataset.langOption = lang.code;
    item.innerHTML = `<span class="lang-opt-name">${lang.native}</span><span class="lang-opt-code mono">${lang.short}</span>`;
    item.addEventListener("click", () => {
      setLanguage(lang.code, { persist: true, source: "manual" });
      closeMenu();
      trigger.focus();
    });
    menu.append(item);
  });

  const divider = document.createElement("div");
  divider.className = "lang-divider";
  divider.setAttribute("role", "separator");
  menu.append(divider);

  const autoBtn = document.createElement("button");
  autoBtn.type = "button";
  autoBtn.className = "lang-option lang-option-auto";
  autoBtn.setAttribute("role", "menuitemradio");
  autoBtn.innerHTML = `<span class="lang-opt-name">Auto</span><span class="lang-auto-src mono">System</span>`;
  autoBtn.addEventListener("click", () => {
    resetToAuto();
    closeMenu();
    trigger.focus();
  });
  menu.append(autoBtn);

  const closeMenu = () => {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    wrap.classList.remove("is-open");
  };

  const openMenu = () => {
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    wrap.classList.add("is-open");
  };

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    if (menu.hidden) openMenu();
    else closeMenu();
  });

  document.addEventListener("click", (e) => {
    if (!menu.hidden && !wrap.contains(e.target)) closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      closeMenu();
      trigger.focus();
    }
  });

  wrap.append(trigger, menu);
  controls.prepend(wrap);

  langTriggerEl = trigger;
  langMenuEl = menu;
  langCodeSpan = trigger.querySelector(".lang-code");
  autoBtnEl = autoBtn;
}

async function fetchGeoLocaleFallback(forceApply = false) {
  try {
    const res = await fetch("/api/locale", { headers: { Accept: "application/json" } });
    if (!res.ok) return;
    const data = await res.json();
    if (data?.country) detectedCountry = data.country;
    const suggested = normalizeLang(data?.suggestedLang);
    // Apply Cloudflare IP-based language when user hasn't picked one manually and
    // system language wasn't a specific non-English match (or when explicitly requested).
    if (!getStoredLang() && suggested && SUPPORTED_CODES.has(suggested)) {
      if (forceApply || !detectSystemLang()) {
        setLanguage(suggested, { persist: false, source: "ip" });
        return;
      }
    }
    syncLangUi();
  } catch {
    // Offline or static preview without /api/locale — keep system language silently
  }
}

export function initI18n() {
  mountLanguageBar();

  const qp = new URLSearchParams(window.location.search);
  const qpLang = normalizeLang(qp.get("lang"));
  const stored = getStoredLang();
  const sysLang = detectSystemLang();

  if (qpLang) {
    setLanguage(qpLang, { persist: false, source: "url" });
  } else if (stored) {
    setLanguage(stored, { persist: false, source: "manual" });
  } else if (sysLang) {
    setLanguage(sysLang, { persist: false, source: "system" });
    fetchGeoLocaleFallback(false);
  } else {
    setLanguage("en", { persist: false, source: "system" });
    fetchGeoLocaleFallback(true);
  }

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      const next = normalizeLang(e.newValue);
      if (next) setLanguage(next, { persist: false, source: "manual" });
      else resetToAuto();
    }
  });
}
