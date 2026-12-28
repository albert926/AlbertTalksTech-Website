/*
 * AlbertTalksTech — Localized dynamic content overlays (photos, homelab, Q&A, builds, guides)
 * Covers: zh-Hant, zh-Hans, ja, ko, es, fr, de (falls back to original English in content.js).
 */

export const CONTENT_I18N = {
  "zh-Hant": {
    comparePresets: {
      "cathay-a350-climbout": "國泰 A350",
      "victoria-harbour-fireworks": "維港煙花",
      "bali-myna-perch": "峇里八哥",
      "emirates-a380-dusk": "阿聯酋 A380"
    },
    photos: {
      "disney-a320-qingshui-temple": {
        title: "迪士尼彩繪 A320 飛越清水宮",
        location: "廈門清水宮",
        story: "站在清水宮正前方，進場客機幾乎擦著屋頂雕龍飛過。剛好遇上東方航空藍色上海迪士尼彩繪 A320，純屬運氣爆棚。"
      },
      "victoria-harbour-fireworks": {
        title: "維多利亞港煙花",
        location: "香港維多利亞港",
        story: "10 月 1 日在海旁用 3.2 秒長曝光拍下。拉長快門讓多枚粉紅煙花疊在維港天際線上，同時保持前景人群剪影清晰。"
      },
      "bali-myna-perch": {
        title: "峇里八哥",
        location: "香港公園",
        story: "眼周鮮明的鈷藍色斑塊在純白羽毛上非常搶眼。從 RAW 檔拉回高光後，細緻的羽毛紋理完整保留了下來。"
      },
      "cathay-a350-climbout": {
        title: "國泰 A350-1000 爬升",
        location: "香港",
        story: "這架披著「80 週年同行」塗裝的國泰航空 A350-1000 在金色夕陽下掠過大嶼山群峰，起落架還沒收起時被我定格。"
      },
      "black-hooded-oriole": {
        title: "黑頭黃鸝",
        location: "香港公園",
        story: "在 ISO 5000 下透過樹冠葉縫搶拍，前景失焦的綠葉自然為鮮黃色羽毛框出畫框。"
      },
      "emirates-a380-dusk": {
        title: "黃昏阿聯酋 A380",
        location: "香港",
        story: "傍晚濃重的薄霧沖淡了色彩，轉成高對比黑白後，身後的山峰與四具發動機瞬間成了主角。"
      },
      "sunset-solar-transit": {
        title: "日落凌日客機",
        location: "香港",
        story: "用 500mm 提前對準進場航道背後的落日，在客機正中穿過日面的一瞬間高速連拍。"
      },
      "red-billed-leiothrix": {
        title: "紅嘴相思鳥",
        location: "香港公園",
        story: "這種小巧的鳴禽幾乎停不下來。耐心等牠在斑駁光影中短暫停頓，終於清楚拍下紅嘴與彩翼。"
      },
      "shandong-737-highspeed-rail": {
        title: "737 與高鐵同框",
        location: "廈門",
        story: "算準進場的山東航空 737 與底下轉彎的和諧號高鐵，讓空鐵在同一畫面裡交會。"
      },
      "xiamenair-golden-temple": {
        title: "廈門航空飛越閩南古厝",
        location: "廈門",
        story: "午後斜陽點亮橘紅瓦片與屋脊陶龍，正好一架主場的廈門航空 737 壓坡度劃過晴空。"
      },
      "scimitar-babbler": {
        title: "棕頸鉤嘴鶥",
        location: "香港公園",
        story: "在闊葉林下層發現這隻跳來跳去的鉤嘴鶥，彎曲的嘴喙與醒目的白眉在樹蔭裡格外顯眼。"
      },
      "xiamenair-gaoqi-interchange": {
        title: "高崎立交低空進場",
        location: "廈門高崎立交",
        story: "從成功大道天橋望過去，客機在觸地前直接貼著高速公路藍色指示牌與車流降落。"
      }
    },
    obsessions: {
      now: [
        { label: "航空攝影", text: "練習金色時刻起飛追焦，並把黃昏進場拍得更乾淨。" },
        { label: "家庭伺服器", text: "用 Git 整理好 Docker Compose 設定檔並定期測試本地備份。" },
        { label: "3D 與 CAD", text: "設計少支撐、列印更乾淨的卡扣式支架。" }
      ],
      next: [
        { label: "ADS-B", text: "自己架一台 ADS-B 接收器來記錄頭頂飛過的班機。" },
        { label: "硬體", text: "設計一塊帶 USB-C 供電的小巧 ESP32 感測器電路板。" },
        { label: "YouTube", text: "拍更精簡的製作紀錄片，展示哪裡做壞了以及怎麼修好。" }
      ]
    },
    bench: {
      functional: {
        title: "日常實用零件",
        copy: "整線梳、桌面線夾、腳架墊片與替換卡扣。多數零件一兩小時就能印完，比市售通用件更貼合我的書桌。",
        tags: ["公差測試", "倒角設計", "PETG / PLA"]
      },
      camera: {
        title: "相機與拍機配件",
        copy: "鏡頭蓋扣、快拆轉接座與遮光罩保護件，專為塞進拍機背包跑外拍而設計。",
        tags: ["輕量化", "實戰測試", "快速拆裝"]
      },
      rack: {
        title: "樹莓派與迷你主機支架",
        copy: "自訂托盤、立架與散熱風道，讓樹莓派、迷你電腦和 SSD 整齊排在桌上不再打結。",
        tags: ["散熱開孔", "理線槽", "模組化"]
      },
      esp32: {
        title: "ESP32 與微控制器",
        copy: "連上家裡區域網路的 Wi-Fi 小板，用來做房間感測器、桌燈控制與快速實驗。",
        specs: ["GPIO / I2C / SPI", "USB-C 供電", "MQTT 回報"]
      },
      pcb: {
        title: "自製 PCB 電路板",
        copy: "把雜亂的麵包板杜邦線整理成精巧電路板，直接裝進 3D 列印外殼裡。",
        specs: ["電路原理圖", "整齊走線", "雙層板"]
      },
      solder: {
        title: "焊接與外殼組裝",
        copy: "在 CAD 裡精準對齊按鍵、接口與 LED，讓焊好的板子一兩次試印就能完美合上。",
        specs: ["插件 + SMD", "熱熔螺母", "桌上電源"]
      }
    },
    homelab: {
      server0: {
        name: "server0 · 邊緣閘道與網站",
        role: "Apache2 反向代理、TLS、網站與 SDR",
        statusText: "邊緣",
        summary: "透過 Apache2 與 Let's Encrypt 為所有子網域提供 HTTPS，以 Node 託管這個網站，用 CrowdSec 阻擋惡意流量，並轉發香港航空無線電 SDR 訊號。",
        why: "用一台低功耗 Raspberry Pi 5 統一處理所有對外 HTTPS 並轉發至內網，其他機器就不需要額外開對外連接埠。"
      },
      games: {
        name: "techybechy · 遊戲伺服器與數據",
        role: "Minecraft SMP、即時數據與 WebSocket",
        statusText: "運算",
        summary: "託管私人 Minecraft 伺服器（DragonSMP、Lifesteal、JavaLava），搭配即時網頁數據面板與透過 server0 代理的 WebSocket 日誌串流。",
        why: "Ryzen 7 5825U 加上 28 GB 記憶體能同時順跑多個世界，更新前還會自動備份存檔。"
      },
      containers: {
        name: "techybechy · 聊天、Git 與影音",
        role: "Matrix/Element、Gitea、Plex 與 Docker",
        statusText: "容器",
        summary: "在 Docker 容器中自架 Matrix/Element 聊天系統（含 LiveKit 語音）、私人 Gitea 程式碼倉庫、Plex 影音串流與網頁版 code-server。",
        why: "每個服務獨立容器化讓升級可預期，設定改壞也能秒速回滾。"
      },
      acloud: {
        name: "acloud · NAS、郵件與 RAW 檔案庫",
        role: "Canon RAW 歸檔、Mailcow 與本地 CDN",
        statusText: "儲存",
        summary: "Synology DS925+ NAS 存放 Canon EOS R 航空攝影 RAW 檔與備份，運行 Mailcow + SOGo 郵件系統、本地 CDN 與拍機／課業追蹤工具。",
        why: "拍飛機非常吃記憶卡空間。獨立 NAS 能安全保存 RAW 檔，也能減輕迷你電腦與樹莓派的硬碟讀寫負擔。"
      },
      serveit: {
        name: "serveit · Pi-hole 與加密 DNS",
        role: "全屋廣告攔截與 DNS-over-HTTPS",
        statusText: "DNS",
        summary: "運行 Pi-hole FTL 提供全區域網路廣告追蹤攔截與內網域名解析，上游查詢透過 DNSCrypt-Proxy 走加密 DoH。",
        why: "讓 DNS 獨立跑在一台 Raspberry Pi 4 上，就算我正在重啟迷你電腦的容器，全家網路依然順暢無廣告。"
      },
      mesh: {
        name: "Headscale VPN 與 SSH 監控",
        role: "私人 Tailscale 網狀網路與即時儀表板",
        statusText: "網狀網路",
        summary: "在 techybechy 上自架 Headscale 控制面將四台主機串成私人 Tailscale 內網，並用自製終端面板透過 SSH 監控各節點健康狀態。",
        why: "出門也能安全遠端連線並一頁查看所有機器日誌，完全不必把 SSH 或後台暴露在公網。"
      }
    },
    qa: {
      "q-age": {
        question: "你真的只有 13 歲而且這些都是你自己做的嗎？",
        answer: "對。我喜歡把東西拆開研究、讀官方文件，然後一版一版慢慢改進。大部分成果都是靠不斷試錯累積出來的。"
      },
      "q-shop": {
        question: "你這裡有賣攝影印刷品或 PCB 嗎？",
        answer: "沒有。這個網站只分享我的航空攝影作品、家庭伺服器架構、製作筆記，以及一個發問表單。"
      },
      "q-plane-fav": {
        question: "對你來說怎樣才算一張好的拍飛機作品？",
        answer: "好光線勝過稀有塗裝。金色時刻起飛、藍調時刻的進場燈光，以及翼尖凝結水氣是我的最愛。"
      },
      "q-spotting-tips": {
        question: "新手拍客機有什麼建議嗎？",
        answer: "一開始用高速快門確保機身銳利，熟練後拍螺旋槳機再放慢快門。出門前先查風向，才知道哪條跑道正在起降。"
      },
      "q-homelab-start": {
        question: "預算不多該怎麼開始玩家庭伺服器？",
        answer: "拿一台舊筆電或便宜的二手迷你電腦，裝上 Linux，先跑一個你真正會用到的 Docker 應用。不需要在房間放吵死人的機櫃。"
      },
      "q-homelab-security": {
        question: "你會把家裡的伺服器直接暴露在公網嗎？",
        answer: "不會。所有服務以本地優先，出門時透過私人 VPN 連回家。做好備份、關緊路由器連接埠，比亂開端口安全多了。"
      },
      "q-3d-cad": {
        question: "你最常 3D 列印什麼東西？",
        answer: "實用的小零件，像是樹莓派和迷你電腦支架、理線夾、感測器外殼和相機桌面架。用卡尺多量一次能省下很多耗材。"
      },
      "q-collab": {
        question: "我可以問你關於器材、程式碼或專案點子的問題嗎？",
        answer: "當然可以！用旁邊的表單、寄信到 albert@alberttalkstech.com、在 Instagram 私訊 @AlbertTalksTech，或去 GitHub 看 albert926。請不要填地址或密碼等隱私資料。"
      }
    },
    topo: {
      techybechy: {
        role: "主要運算、遊戲與容器",
        summary: "運行 Minecraft 伺服器與即時數據、Matrix/Element 聊天與 LiveKit 語音、Gitea、Plex、Headscale VPN 與 SSH 日誌監控。",
        flow: "主力負載 · 經由 server0 反向代理"
      },
      server0: {
        role: "邊緣閘道與網站主機",
        summary: "Apache2 HTTPS 反向代理、CrowdSec 防火牆、這個網站、香港航空 SDR 轉發與 FindMy 閘道。",
        flow: "公網 HTTPS → 區域網路節點"
      },
      acloud: {
        role: "儲存、郵件與應用",
        summary: "Canon RAW 攝影檔案庫、Mailcow + SOGo 郵件、本地 CDN，以及拍機與課業追蹤器。"
      },
      serveit: {
        role: "區域網路 DNS",
        summary: "為整個家庭區域網路提供 Pi-hole FTL 廣告攔截與 DNSCrypt-Proxy DoH 加密解析。"
      }
    },
    guides: {
      "guide-compare": {
        title: "前後對比 RAW 滑桿",
        badge: "滑桿與介面",
        summary: "把修好的相片疊在未修的 RAW 檔下方，用單一 CSS 變數 --pos 裁切上層，再交給原生 <input type=\"range\"> 免費搞定滑鼠、觸控與鍵盤支援。",
        points: [
          "<strong>兩張相片裁切必須完全一致：</strong>用相同的長寬比、像素裁切與鏡頭變形校正匯出 RAW 與後製圖，拖動分隔線時邊緣才不會跳動。",
          "<strong>用 <code>clip-path: inset()</code> 而非改寬度：</strong>裁切不會縮放或壓扁圖片，讓上下兩層逐像素精準對齊。",
          "<strong>零手寫拖曳計算：</strong>把透明的 range 滑桿鋪滿整個畫面，只要 6 行 JavaScript 就能同時支援方向鍵與觸控拖動。"
        ],
        demoBar: "互動示範：左右拖動"
      },
      "guide-arch": {
        title: "扇形相簿輪播",
        badge: "輪播效果",
        summary: "每張相片卡片只需要 JavaScript 傳入兩個 CSS 變數：帶正負號的距離 --offset（-2 到 +2）與絕對距離 --abs（0 到 2），其餘曲線、旋轉、縮放與透明度全交給 GPU 計算。",
        points: [
          "<strong>一行做出拋物線弧度：</strong>把 <code>var(--abs) * var(--abs)</code> 相乘，讓外側卡片像實體相片扇一樣自然下垂。",
          "<strong>頭尾無縫循環：</strong>計算最短帶號距離，讓第一張與最後一張相片自然相鄰，不需要複製 DOM 節點。"
        ],
        demoBar: "互動示範：點擊任一卡片或切換"
      },
      "guide-snap": {
        title: "原生 Scroll-Snap 輪播",
        badge: "輪播效果",
        summary: "想要在 JavaScript 載入失敗時依然絲滑的觸控板與觸控滑動，先以原生 CSS scroll-snap 打底，再疊加輕量的上一張、下一張與頁碼控制。",
        points: [
          "<strong>只限制橫向過度捲動：</strong>使用 <code>overscroll-behavior-x: contain</code>，滑過最後一張時不會誤觸瀏覽器上一頁，同時保持頁面直向捲動順暢。",
          "<strong>溫和播報切換結果：</strong>監聽 <code>scrollend</code>（搭配去抖動的 <code>scroll</code> 後備方案），即時更新 <code>aria-live=\"polite\"</code> 狀態與當前頁碼指示器。"
        ],
        demoBar: "滑動、捲動或點擊按鈕"
      },
      "guide-copy": {
        title: "無障礙複製程式碼方塊",
        badge: "滑桿與介面",
        summary: "本頁每個程式碼框都使用 HTML Invoker Commands（command=\"--copy\"）搭配點擊後備、Async Clipboard API 與獨立狀態提示，兼顧視覺與螢幕閱讀器。"
      },
      prev: "← 上一張",
      next: "下一張 →"
    },
    misc: {
      askFormSubHtml: '由 <span class="mono">noreply@alberttalkstech.com</span> 直接寄送至 <a class="inline-email-link mono" href="mailto:albert@alberttalkstech.com">albert@alberttalkstech.com</a>。',
      workbenchCaptionHtml: '預覽圖片。可在 <span class="mono">src/assets/photos/</span> 換成你自己的書桌照片。',
      birdScanning: "掃描樹冠中",
      birdSpotted: "找到了！",
      panSharp: "追焦銳利！",
      panMode: "1/125s · 追焦模式"
    }
  },

  "zh-Hans": {
    comparePresets: {
      "cathay-a350-climbout": "国泰 A350",
      "victoria-harbour-fireworks": "维港烟花",
      "bali-myna-perch": "巴厘八哥",
      "emirates-a380-dusk": "阿联酋 A380"
    },
    photos: {
      "disney-a320-qingshui-temple": {
        title: "迪士尼彩绘 A320 飞越清水宫",
        location: "厦门清水宫",
        story: "站在清水宫正前方，进近客机几乎擦着屋顶雕龙飞过。刚好遇上东航蓝色上海迪士尼彩绘 A320，纯属运气爆棚。"
      },
      "victoria-harbour-fireworks": {
        title: "维多利亚港烟花",
        location: "香港维多利亚港",
        story: "10 月 1 日在海滨用 3.2 秒长曝光拍下。拉长快门让多枚粉红烟花叠在维港天际线上，同时保持前景人群剪影清晰。"
      },
      "bali-myna-perch": {
        title: "巴厘八哥",
        location: "香港公园",
        story: "眼周鲜明的钴蓝色斑块在纯白羽毛上格外抢眼。从 RAW 文件拉回高光后，细腻的羽毛纹理完整保留了下来。"
      },
      "cathay-a350-climbout": {
        title: "国泰 A350-1000 爬升",
        location: "香港",
        story: "这架披着“80 周年同行”涂装的国泰航空 A350-1000 在金色夕阳下掠过大屿山群峰，起落架还没收起时被我定格。"
      },
      "black-hooded-oriole": {
        title: "黑头黄鹂",
        location: "香港公园",
        story: "在 ISO 5000 下透过树冠叶缝抢拍，前景虚化的绿叶自然为鲜黄色羽毛框出画框。"
      },
      "emirates-a380-dusk": {
        title: "黄昏阿联酋 A380",
        location: "香港",
        story: "傍晚浓重的薄雾冲淡了色彩，转成高对比黑白后，身后的山峰与四台发动机瞬间成为主角。"
      },
      "sunset-solar-transit": {
        title: "日落凌日客机",
        location: "香港",
        story: "用 500mm 提前对准进近航道背后的落日，在客机正中穿过日面的一瞬间高速连拍。"
      },
      "red-billed-leiothrix": {
        title: "红嘴相思鸟",
        location: "香港公园",
        story: "这种小巧的鸣禽几乎停不下来。耐心等它在斑驳光影中短暂驻足，终于清晰拍下红嘴与彩翼。"
      },
      "shandong-737-highspeed-rail": {
        title: "737 与高铁同框",
        location: "厦门",
        story: "算准进近的山东航空 737 与底下转弯的和谐号高铁，让空铁在同一画面里交会。"
      },
      "xiamenair-golden-temple": {
        title: "厦门航空飞越闽南古厝",
        location: "厦门",
        story: "午后斜阳点亮橘红瓦片与屋脊陶龙，正好一架主场的厦门航空 737 压坡度划过晴空。"
      },
      "scimitar-babbler": {
        title: "棕颈钩嘴鹛",
        location: "香港公园",
        story: "在阔叶林下层发现这只跳来跳去的钩嘴鹛，弯曲的嘴喙与醒目的白眉在树荫里格外显眼。"
      },
      "xiamenair-gaoqi-interchange": {
        title: "高崎立交低空进近",
        location: "厦门高崎立交",
        story: "从成功大道天桥望过去，客机在触地前直接贴着高速公路蓝色指示牌与车流降落。"
      }
    },
    obsessions: {
      now: [
        { label: "航空摄影", text: "练习金色时刻起飞追焦，并把黄昏进近拍得更干净。" },
        { label: "家庭服务器", text: "用 Git 整理好 Docker Compose 配置并定期测试本地备份。" },
        { label: "3D 与 CAD", text: "设计少支撑、打印更干净的卡扣式支架。" }
      ],
      next: [
        { label: "ADS-B", text: "自己搭一台 ADS-B 接收器来记录头顶飞过的航班。" },
        { label: "硬件", text: "设计一块带 USB-C 供电的小巧 ESP32 传感器电路板。" },
        { label: "YouTube", text: "拍更精简的制作记录短片，展示哪里做坏了以及怎么修好。" }
      ]
    },
    bench: {
      functional: {
        title: "日常实用零件",
        copy: "理线梳、桌面线夹、脚架垫片和替换卡扣。多数零件一两小时就能印完，比市售通用件更贴合我的书桌。",
        tags: ["公差测试", "倒角设计", "PETG / PLA"]
      },
      camera: {
        title: "相机与拍机配件",
        copy: "镜头盖扣、快拆转接座和遮光罩保护件，专为塞进拍机背包跑外拍而设计。",
        tags: ["轻量化", "实战测试", "快速拆装"]
      },
      rack: {
        title: "树莓派与迷你主机支架",
        copy: "自定义托盘、立架与散热风道，让树莓派、迷你电脑和 SSD 整齐排在桌上不再打结。",
        tags: ["散热开孔", "理线槽", "模块化"]
      },
      esp32: {
        title: "ESP32 与微控制器",
        copy: "连上家里局域网的 Wi-Fi 小板，用来做房间传感器、桌灯控制和快速实验。",
        specs: ["GPIO / I2C / SPI", "USB-C 供电", "MQTT 上报"]
      },
      pcb: {
        title: "自制 PCB 电路板",
        copy: "把杂乱的面包板杜邦线整理成精巧电路板，直接装进 3D 打印外壳里。",
        specs: ["电路原理图", "整齐走线", "双层板"]
      },
      solder: {
        title: "焊接与外壳组装",
        copy: "在 CAD 里精准对齐按键、接口和 LED，让焊好的板子一两次试印就能完美合上。",
        specs: ["插件 + SMD", "热熔螺母", "桌面电源"]
      }
    },
    homelab: {
      server0: {
        name: "server0 · 边缘网关与网站",
        role: "Apache2 反向代理、TLS、网站与 SDR",
        statusText: "边缘",
        summary: "通过 Apache2 与 Let's Encrypt 为所有子域名提供 HTTPS，用 Node 托管本网站，用 CrowdSec 拦截恶意流量，并转发香港航空无线电 SDR 信号。",
        why: "用一台低功耗 Raspberry Pi 5 统一处理所有对外 HTTPS 并转发至内网，其他机器就不需要额外开公网端口。"
      },
      games: {
        name: "techybechy · 游戏服务器与数据",
        role: "Minecraft SMP、实时数据与 WebSocket",
        statusText: "计算",
        summary: "托管私人 Minecraft 服务器（DragonSMP、Lifesteal、JavaLava），搭配实时网页数据面板和通过 server0 代理的 WebSocket 日志流。",
        why: "Ryzen 7 5825U 加上 28 GB 内存能同时顺畅运行多个世界，更新前还会自动备份存档。"
      },
      containers: {
        name: "techybechy · 聊天、Git 与影音",
        role: "Matrix/Element、Gitea、Plex 与 Docker",
        statusText: "容器",
        summary: "在 Docker 容器中自建 Matrix/Element 聊天系统（含 LiveKit 语音）、私人 Gitea 代码仓库、Plex 影音流媒体和网页版 code-server。",
        why: "每个服务独立容器化让升级更可控，配置改坏也能秒速回滚。"
      },
      acloud: {
        name: "acloud · NAS、邮件与 RAW 档案库",
        role: "Canon RAW 归档、Mailcow 与本地 CDN",
        statusText: "存储",
        summary: "Synology DS925+ NAS 存放 Canon EOS R 航空摄影 RAW 文件和备份，运行 Mailcow + SOGo 邮件系统、本地 CDN 以及拍机/学业追踪工具。",
        why: "拍飞机非常占存储卡空间。独立 NAS 能安全保存 RAW 文件，也能减轻迷你主机和树莓派的磁盘负担。"
      },
      serveit: {
        name: "serveit · Pi-hole 与加密 DNS",
        role: "全屋广告拦截与 DNS-over-HTTPS",
        statusText: "DNS",
        summary: "运行 Pi-hole FTL 提供全局域网广告追踪拦截与内网域名解析，上游查询通过 DNSCrypt-Proxy 走加密 DoH。",
        why: "让 DNS 独立跑在一台 Raspberry Pi 4 上，就算我正在重启迷你主机的容器，全家网络依然流畅无广告。"
      },
      mesh: {
        name: "Headscale VPN 与 SSH 监控",
        role: "私人 Tailscale 网状网络与实时面板",
        statusText: "网状网络",
        summary: "在 techybechy 上自建 Headscale 控制面将四台主机连成私人 Tailscale 内网，并用自制终端面板通过 SSH 监控各节点健康状态。",
        why: "出门也能安全远程连接并一屏查看所有机器日志，完全不必把 SSH 或后台暴露在公网。"
      }
    },
    qa: {
      "q-age": {
        question: "你真的只有 13 岁而且这些都是你自己做的吗？",
        answer: "是的。我喜欢把东西拆开研究、读官方文档，然后一版一版慢慢改进。大部分成果都是靠不断试错积累出来的。"
      },
      "q-shop": {
        question: "你这里卖摄影印刷品或 PCB 吗？",
        answer: "不卖。这个网站只分享我的航空摄影作品、家庭服务器架构、制作笔记，以及一个提问表单。"
      },
      "q-plane-fav": {
        question: "对你来说怎样才算一张好的拍飞机作品？",
        answer: "好光线胜过稀有涂装。金色时刻起飞、蓝调时刻的进近灯光，以及翼尖凝结水汽是我的最爱。"
      },
      "q-spotting-tips": {
        question: "新手拍客机有什么建议吗？",
        answer: "一开始用高速快门保证机身锐利，熟练后拍螺旋桨机再放慢快门。出门前先查风向，才知道哪条跑道正在起降。"
      },
      "q-homelab-start": {
        question: "预算不多该怎么开始玩家庭服务器？",
        answer: "拿一台旧笔记本或便宜的二手迷你电脑，装上 Linux，先跑一个你真正会用到的 Docker 应用。不需要在卧室放吵闹的机柜。"
      },
      "q-homelab-security": {
        question: "你会把家里的服务器直接暴露在公网吗？",
        answer: "不会。所有服务以本地优先，出门时通过私人 VPN 连回家。做好备份、关紧路由器端口，比乱开端口安全多了。"
      },
      "q-3d-cad": {
        question: "你最常 3D 打印什么东西？",
        answer: "实用的小零件，比如树莓派和迷你主机支架、理线夹、传感器外壳和相机桌面架。用卡尺多量一次能省下不少耗材。"
      },
      "q-collab": {
        question: "我可以问你关于器材、代码或项目点子的问题吗？",
        answer: "当然可以！用旁边的表单、发邮件到 albert@alberttalkstech.com、在 Instagram 私信 @AlbertTalksTech，或者去 GitHub 看 albert926。请不要填写地址或密码等隐私信息。"
      }
    },
    topo: {
      techybechy: {
        role: "主要计算、游戏与容器",
        summary: "运行 Minecraft 服务器与实时数据、Matrix/Element 聊天与 LiveKit 语音、Gitea、Plex、Headscale VPN 与 SSH 日志监控。",
        flow: "主力负载 · 经由 server0 反向代理"
      },
      server0: {
        role: "边缘网关与网站主机",
        summary: "Apache2 HTTPS 反向代理、CrowdSec 防火墙、本网站、香港航空 SDR 转发与 FindMy 网关。",
        flow: "公网 HTTPS → 局域网节点"
      },
      acloud: {
        role: "存储、邮件与应用",
        summary: "Canon RAW 摄影档案库、Mailcow + SOGo 邮件、本地 CDN，以及拍机与学业追踪器。"
      },
      serveit: {
        role: "局域网 DNS",
        summary: "为整个家庭局域网提供 Pi-hole FTL 广告拦截与 DNSCrypt-Proxy DoH 加密解析。"
      }
    },
    guides: {
      "guide-compare": {
        title: "前后对比 RAW 滑块",
        badge: "滑块与界面",
        summary: "把修好的照片叠在未修的 RAW 文件下方，用单个 CSS 变量 --pos 裁剪上层，再交给原生 <input type=\"range\"> 免费实现鼠标、触控与键盘支持。",
        points: [
          "<strong>两张照片裁剪必须完全一致：</strong>用相同的长宽比、像素裁剪和镜头畸变校正导出 RAW 与成片，拖动分隔线时边缘才不会跳动。",
          "<strong>用 <code>clip-path: inset()</code> 而非改宽度：</strong>裁剪不会缩放或压扁图片，让上下两层逐像素精准对齐。",
          "<strong>零手写拖拽计算：</strong>把透明的 range 滑块铺满整个舞台，只需 6 行 JavaScript 即可同时支持方向键与触控滑动。"
        ],
        demoBar: "实时演示：左右拖动"
      },
      "guide-arch": {
        title: "扇形相册轮播",
        badge: "轮播效果",
        summary: "每张照片卡片只需要 JavaScript 传入两个 CSS 变量：带正负号的距离 --offset（-2 到 +2）和绝对距离 --abs（0 到 2），曲线、旋转、缩放与透明度全由 GPU 计算。",
        points: [
          "<strong>一行实现抛物线弧度：</strong>将 <code>var(--abs) * var(--abs)</code> 相乘，让外侧卡片像实体照片扇一样自然下垂。",
          "<strong>首尾无缝循环：</strong>计算最短带符号距离，让第一张与最后一张自然相邻，无需复制 DOM 节点。"
        ],
        demoBar: "实时演示：点击任意卡片或切换"
      },
      "guide-snap": {
        title: "原生 Scroll-Snap 轮播",
        badge: "轮播效果",
        summary: "想要在 JavaScript 加载失败时依然丝滑的触控板与触控滑动，先用原生 CSS scroll-snap 打底，再叠加轻量的上一张、下一张和页码控制。",
        points: [
          "<strong>仅限制横向过度滚动：</strong>使用 <code>overscroll-behavior-x: contain</code>，滑过最后一张时不会误触浏览器后退，同时保持页面纵向滚动自然。",
          "<strong>温和播报切换结果：</strong>监听 <code>scrollend</code>（配合防抖 <code>scroll</code> 降级方案），及时更新 <code>aria-live=\"polite\"</code> 状态与当前指示点。"
        ],
        demoBar: "滑动、滚动或点击按钮"
      },
      "guide-copy": {
        title: "无障碍复制代码框",
        badge: "滑块与界面",
        summary: "本页每个代码框都使用 HTML Invoker Commands（command=\"--copy\"）搭配点击降级、Async Clipboard API 与独立状态提示，兼顾视觉与屏幕阅读器。"
      },
      prev: "← 上一张",
      next: "下一张 →"
    },
    misc: {
      askFormSubHtml: '由 <span class="mono">noreply@alberttalkstech.com</span> 直接发送至 <a class="inline-email-link mono" href="mailto:albert@alberttalkstech.com">albert@alberttalkstech.com</a>。',
      workbenchCaptionHtml: '预览图片。可在 <span class="mono">src/assets/photos/</span> 换成你自己的书桌照片。',
      birdScanning: "扫描树冠中",
      birdSpotted: "找到了！",
      panSharp: "追焦锐利！",
      panMode: "1/125s · 追焦模式"
    }
  },

  ja: {
    comparePresets: {
      "cathay-a350-climbout": "キャセイ A350",
      "victoria-harbour-fireworks": "ビクトリア湾花火",
      "bali-myna-perch": "カンムリシロムク",
      "emirates-a380-dusk": "エミレーツ A380"
    },
    photos: {
      "disney-a320-qingshui-temple": {
        title: "清水宮上空のディズニー A320",
        location: "廈門・清水宮",
        story: "清水宮の正面に立つと、着陸機が龍の屋根飾りのすぐ上を通過します。中国東方航空の青いディズニー塗装 A320 に出会えたのは幸運でした。"
      },
      "victoria-harbour-fireworks": {
        title: "ビクトリア・ハーバーの花火",
        location: "香港・ビクトリア湾",
        story: "10月1日に海沿いから3.2秒露光で撮影。シャッターを開け続けることで複数の花火を重ねつつ、手前の観客シルエットをくっきり残しました。"
      },
      "bali-myna-perch": {
        title: "カンムリシロムク",
        location: "香港公園",
        story: "真っ白な羽毛に鮮やかなコバルトブルーの目の周りが映えます。RAW 現像でハイライトを抑え、繊細な羽毛の質感を残しました。"
      },
      "cathay-a350-climbout": {
        title: "キャセイ A350-1000 の上昇",
        location: "香港",
        story: "80周年記念デカールを纏ったキャセイパシフィック A350-1000 が、夕日に照らされたランタオ島の山々を背にギアを格納する直前を捉えました。"
      },
      "black-hooded-oriole": {
        title: "ズグロコウライウグイス",
        location: "香港公園",
        story: "ISO 5000 で葉の隙間から撮影。前ボケの緑が鮮やかな黄色い羽を自然に縁取ってくれました。"
      },
      "emirates-a380-dusk": {
        title: "夕暮れのエミレーツ A380",
        location: "香港",
        story: "濃い夕霞で色が抜けていたため、ハイコントラストなモノクロに仕上げて背後の山並みと4発エンジンを際立たせました。"
      },
      "sunset-solar-transit": {
        title: "夕日と飛行機の太陽面通過",
        location: "香港",
        story: "進入コースの背後に沈む太陽を 500mm で待ち構え、機体が太陽のど真ん中を横切る瞬間に連写しました。"
      },
      "red-billed-leiothrix": {
        title: "ソウシチョウ",
        location: "香港公園",
        story: "ほとんどじっとしてくれない小鳥ですが、木漏れ日の中で一瞬止まったところを捉え、赤い嘴と鮮やかな翼を写せました。"
      },
      "shandong-737-highspeed-rail": {
        title: "737 と高速鉄道の交差",
        location: "廈門",
        story: "進入する山東航空 737 と、下のカーブを走る中国高速鉄道（CRH）が同じフレームに収まるタイミングを狙いました。"
      },
      "xiamenair-golden-temple": {
        title: "閩南屋根の上を飛ぶ廈門航空",
        location: "廈門",
        story: "午後の光が赤瓦と屋根の龍を照らす中、地元の廈門航空 737 が澄んだ空を旋回していきました。"
      },
      "scimitar-babbler": {
        title: "ヒメマルハシ",
        location: "香港公園",
        story: "大きな葉の間を飛び跳ねる姿を発見。湾曲した嘴とくっきりした白い眉斑が日陰でも目立ちました。"
      },
      "xiamenair-gaoqi-interchange": {
        title: "高崎インターチェンジへの進入",
        location: "廈門・高崎インターチェンジ",
        story: "成功大道の歩道橋から見ると、着陸直前の旅客機が高速道路の標識と車の流れのすぐ上を降りてきます。"
      }
    },
    obsessions: {
      now: [
        { label: "航空写真", text: "ゴールデンアワーの離陸流し撮りと夕暮れ着陸の精度向上。" },
        { label: "ホームラボ", text: "Docker Compose を Git で整理し、ローカルバックアップを検証中。" },
        { label: "3D & CAD", text: "サポート材を減らして綺麗に印刷できるスナップ式マウントの設計。" }
      ],
      next: [
        { label: "ADS-B", text: "上空を飛ぶ飛行機を記録する自作 ADS-B 受信機の構築。" },
        { label: "ハードウェア", text: "USB-C 給電の小型 ESP32 センサー基板の設計。" },
        { label: "YouTube", text: "失敗と修正の過程をまとめた短い制作ログ動画の投稿。" }
      ]
    },
    bench: {
      functional: {
        title: "日常の実用パーツ",
        copy: "ケーブルコーム、デスククリップ、三脚スペーサーなど。1〜2時間で印刷でき、自分の机にぴったり合います。",
        tags: ["公差テスト", "面取り", "PETG / PLA"]
      },
      camera: {
        title: "カメラ・撮影マウント",
        copy: "レンズキャップホルダーやクイックリリース用アダプターなど、撮影バッグに入れても壊れにくい実用パーツ。",
        tags: ["軽量", "実地テスト済", "着脱簡単"]
      },
      rack: {
        title: "Pi & ミニ PC マウント",
        copy: "Raspberry Pi やミニ PC、SSD をデスク上で綺麗に並べるための通気孔付きトレイとスタンド。",
        tags: ["通気設計", "配線スリット", "モジュール式"]
      },
      esp32: {
        title: "ESP32 とマイコン",
        copy: "部屋のセンサーやデスクライト制御のために自宅ネットワークへ繋ぐ小型 Wi-Fi ボード。",
        specs: ["GPIO / I2C / SPI", "USB-C 給電", "MQTT 連携"]
      },
      pcb: {
        title: "カスタム PCB 設計",
        copy: "ブレッドボードの配線を 3D プリントケースに収まる小型基板へ落とし込みます。",
        specs: ["回路図", "綺麗な配線", "2層基板"]
      },
      solder: {
        title: "はんだ付けとケース",
        copy: "CAD でボタンや端子位置を正確に合わせ、1〜2回の試作でぴったり収まるように作ります。",
        specs: ["スルーホール + SMD", "インサートナット", "安定化電源"]
      }
    },
    homelab: {
      server0: {
        name: "server0 · エッジゲートウェイ & Web",
        role: "Apache2 リバースプロキシ、TLS、Web、SDR",
        statusText: "エッジ",
        summary: "全サブドメインの Let's Encrypt HTTPS、本サイトの Node 配信、CrowdSec 防御、香港航空 SDR の中継を担当します。",
        why: "省電力な Raspberry Pi 5 一台で外部 HTTPS を一括処理し、他のマシンに公開ポートを増やさずに済みます。"
      },
      games: {
        name: "techybechy · ゲームサーバー & 統計",
        role: "Minecraft SMP、ライブ統計、WebSocket",
        statusText: "演算",
        summary: "複数のプライベート Minecraft ワールドとライブ統計ダッシュボード、WebSocket ログ配信を動かしています。",
        why: "Ryzen 7 5825U と 28 GB RAM で複数ワールドを快適に動かしつつ、更新前の自動バックアップも確保できます。"
      },
      containers: {
        name: "techybechy · チャット・Git・メディア",
        role: "Matrix/Element、Gitea、Plex、Docker",
        statusText: "コンテナ",
        summary: "LiveKit 音声付き Matrix/Element、プライベート Gitea、Plex、ブラウザ版 code-server を Docker で運用しています。",
        why: "アプリごとにコンテナを分けることでアップデートが予測しやすくなり、問題時もすぐ元に戻せます。"
      },
      acloud: {
        name: "acloud · NAS・メール・RAW 保管庫",
        role: "Canon RAW アーカイブ、Mailcow、ローカル CDN",
        statusText: "ストレージ",
        summary: "Synology DS925+ NAS に Canon EOS R の RAW 写真とバックアップを保存し、Mailcow メールやローカル CDN も動かしています。",
        why: "飛行機撮影は SD カードをすぐ埋めます。専用 NAS で RAW を安全に保管し、ミニ PC の負担も減らせます。"
      },
      serveit: {
        name: "serveit · Pi-hole & 暗号化 DNS",
        role: "LAN 広告ブロック & DNS-over-HTTPS",
        statusText: "DNS",
        summary: "Pi-hole FTL で家全体の広告・トラッカーを遮断し、DNSCrypt-Proxy 経由の暗号化 DoH で名前解決します。",
        why: "DNS 専用の Raspberry Pi 4 を置くことで、ミニ PC を再起動しても家中のネットが止まりません。"
      },
      mesh: {
        name: "Headscale VPN & SSH ログ",
        role: "プライベート Tailscale メッシュ & 監視",
        statusText: "メッシュ",
        summary: "自前の Headscale で 4 台すべてをプライベートメッシュに接続し、SSH 越しに稼働状況を一覧監視します。",
        why: "SSH や管理画面をインターネットに晒すことなく、外出先からも安全にアクセスできます。"
      }
    },
    qa: {
      "q-age": { question: "本当に 13 歳でこれを全部作っているのですか？", answer: "はい。分解したりドキュメントを読んだりしながら少しずつ改良するのが好きです。ほとんど試行錯誤の積み重ねです。" },
      "q-shop": { question: "写真のプリントや PCB は販売していますか？", answer: "いいえ。このサイトは写真・ホームラボ・制作メモの共有と質問フォームだけです。" },
      "q-plane-fav": { question: "良い飛行機写真とはどんなものだと思いますか？", answer: "珍しい塗装より良い光です。夕日の離陸、ブルーアワーの進入灯、翼端のベイパーが特に好きです。" },
      "q-spotting-tips": { question: "飛行機撮影の初心者向けアドバイスはありますか？", answer: "まずは速いシャッタースピードでジェット機を止め、慣れたらプロペラ機で遅くしてみましょう。出かける前に風向きを確認するのも大事です。" },
      "q-homelab-start": { question: "低予算でホームラボを始めるには？", answer: "古いノート PC や安い中古ミニ PC に Linux を入れ、自分が本当に使いたい Docker アプリを 1 つ動かすだけで十分です。" },
      "q-homelab-security": { question: "自宅サーバーをインターネットに直接公開していますか？", answer: "いいえ。基本はローカル優先で、外出時はプライベート VPN で繋ぎます。バックアップと閉じたルーターが一番安全です。" },
      "q-3d-cad": { question: "一番よく 3D プリントするものは何ですか？", answer: "Pi やミニ PC のマウント、ケーブルクリップ、センサーケース、カメラ用パーツなど実用的な小物です。ノギスで2回測ると失敗が減ります。" },
      "q-collab": { question: "機材やコード、プロジェクトの相談をしてもいいですか？", answer: "もちろんです。横のフォーム、albert@alberttalkstech.com、Instagram の @AlbertTalksTech、GitHub の albert926 からどうぞ。個人情報は書かないでください。" }
    },
    topo: {
      techybechy: { role: "メイン演算・ゲーム・コンテナ", summary: "Minecraft SMP・統計、Matrix/Element + LiveKit、Gitea、Plex、Headscale VPN、SSH 監視を実行。", flow: "メイン負荷 · server0 経由でプロキシ" },
      server0: { role: "エッジゲートウェイ & Web ホスト", summary: "Apache2 HTTPS プロキシ、CrowdSec、本サイト、香港航空 SDR 中継、FindMy ゲートウェイ。", flow: "インターネット HTTPS → LAN ノード" },
      acloud: { role: "ストレージ・メール・アプリ", summary: "Canon RAW 写真保管庫、Mailcow + SOGo、ローカル CDN、撮影・学校トラッカー。" },
      serveit: { role: "ネットワーク DNS", summary: "LAN 全体の Pi-hole FTL 広告ブロックと DNSCrypt-Proxy DoH。" }
    },
    guides: {
      "guide-compare": {
        title: "RAW 現像ビフォー・アフター比較スライダー",
        badge: "スライダー & UI",
        summary: "編集後の写真を RAW 写真の下に重ね、CSS 変数 --pos で上層をクリップ。ネイティブの range 入力だけでマウス・タッチ・キーボードに対応します。",
        points: [
          "<strong>2枚のトリミングを完全一致させる：</strong>RAW と現像後の画像を同じ縦横比・ピクセル切り抜き・レンズ補正で書き出すと、境界線がずれません。",
          "<strong>幅変更ではなく <code>clip-path: inset()</code> を使う：</strong>クリッピングなら画像が伸縮せず、上下のレイヤーがピクセル単位で重なります。",
          "<strong>ドラッグ計算は不要：</strong>透明な range 入力を全面に重ねるだけで、わずか 6 行の JavaScript でキーボードとタッチ操作に対応できます。"
        ],
        demoBar: "ライブデモ：左右にドラッグ"
      },
      "guide-arch": {
        title: "扇形フォトアーチ・カルーセル",
        badge: "カルーセル",
        summary: "各カードに渡すのは --offset と --abs の 2 つの CSS 変数だけ。カーブ・回転・拡大縮小・透明度はすべて GPU 側で計算します。",
        points: [
          "<strong>1行で放物線アーチ：</strong><code>var(--abs) * var(--abs)</code> を掛けることで、外側のカードが紙の写真のように自然に下がります。",
          "<strong>シームレスな循環：</strong>最短の符号付き距離を計算すれば、DOM を複製せずに先頭と末尾をつなげられます。"
        ],
        demoBar: "ライブデモ：カードをクリックまたは切り替え"
      },
      "guide-snap": {
        title: "ネイティブ Scroll-Snap カルーセル",
        badge: "カルーセル",
        summary: "JavaScript がなくても滑らかに動く CSS scroll-snap を土台に、軽量な前後ボタンとインジケーターを足しています。",
        points: [
          "<strong>横方向のオーバースクロールだけ制御：</strong><code>overscroll-behavior-x: contain</code> を指定すると、端までスワイプしてもブラウザの戻る動作にならず縦スクロールも自然です。",
          "<strong>静止したスライドを静かに通知：</strong><code>scrollend</code>（未対応環境ではデバウンスした <code>scroll</code>）を監視して <code>aria-live=\"polite\"</code> とインジケーターを更新します。"
        ],
        demoBar: "スワイプ・スクロール・ボタンで操作"
      },
      "guide-copy": { title: "アクセシブルなコピーコードボックス", badge: "スライダー & UI", summary: "HTML Invoker Commands と Async Clipboard API を使い、視覚的にもスクリーンリーダーにも分かりやすくコピー完了を伝えます。" },
      prev: "← 前へ",
      next: "次へ →"
    },
    misc: {
      askFormSubHtml: '<span class="mono">noreply@alberttalkstech.com</span> から <a class="inline-email-link mono" href="mailto:albert@alberttalkstech.com">albert@alberttalkstech.com</a> へ直接届きます。',
      workbenchCaptionHtml: 'プレビュー画像です。<span class="mono">src/assets/photos/</span> で自分のデスク写真に差し替えられます。',
      birdScanning: "樹冠をスキャン中",
      birdSpotted: "見つけた！",
      panSharp: "完璧な流し撮り！",
      panMode: "1/125s · 流し撮りモード"
    }
  },

  ko: {
    comparePresets: {
      "cathay-a350-climbout": "캐세이 A350",
      "victoria-harbour-fireworks": "빅토리아 하버 불꽃",
      "bali-myna-perch": "발리찌르레기",
      "emirates-a380-dusk": "에미레이트 A380"
    },
    photos: {
      "disney-a320-qingshui-temple": { title: "칭수이 사원 위 디즈니 A320", location: "샤먼 칭수이 사원", story: "칭수이 사원 정면에 서면 착륙하는 비행기가 지붕 용 조각 바로 위를 스쳐 지나갑니다. 동방항공 파란 디즈니 A320을 만난 건 행운이었어요." },
      "victoria-harbour-fireworks": { title: "빅토리아 하버 불꽃놀이", location: "홍콩 빅토리아 하버", story: "10월 1일 해변에서 3.2초 장노출로 촬영했습니다. 셔터를 열어 여러 불꽃을 겹치면서도 관객 실루엣을 또렷하게 살렸습니다." },
      "bali-myna-perch": { title: "발리찌르레기", location: "홍콩 공원", story: "순백의 깃털 위로 눈가의 선명한 코발트 블루가 돋보입니다. RAW에서 하이라이트를 낮춰 깃털 질감을 살렸습니다." },
      "cathay-a350-climbout": { title: "캐세이 A350-1000 이륙", location: "홍콩", story: "80주년 데칼을 단 캐세이퍼시픽 A350-1000이 황금빛 노을 속 란타우 산맥을 지나며 랜딩기어를 접기 직전에 포착했습니다." },
      "black-hooded-oriole": { title: "검은머리꾀꼬리", location: "홍콩 공원", story: "ISO 5000으로 나뭇잎 사이 작은 틈을 노려 촬영했습니다. 앞배경 초록 잎이 노란 깃털을 자연스럽게 감싸 줍니다." },
      "emirates-a380-dusk": { title: "황혼의 에미레이트 A380", location: "홍콩", story: "짙은 저녁 안개로 색이 바래서 고대비 흑백으로 전환해 산봉우리와 엔진 4개를 강조했습니다." },
      "sunset-solar-transit": { title: "일몰 태양면 통과 여객기", location: "홍콩", story: "500mm로 착륙 항로 뒤 지는 해를 조준하고, 비행기가 태양 한가운데를 지나가는 순간 연사로 담았습니다." },
      "red-billed-leiothrix": { title: "상사조", location: "홍콩 공원", story: "잠시도 가만히 있지 않는 작은 새지만, 나뭇잎 사이 햇살에 잠시 멈춘 순간 붉은 부리와 날개를 선명하게 담았습니다." },
      "shandong-737-highspeed-rail": { title: "737과 고속열차의 교차", location: "샤먼", story: "착륙하는 산둥항공 737과 아래 선로를 도는 고속열차가 한 프레임에서 교차하는 순간을 맞췄습니다." },
      "xiamenair-golden-temple": { title: "민난 기와지붕 위 샤먼항공", location: "샤먼", story: "오후 햇살이 붉은 기와와 용 장식을 비출 때 샤먼항공 737이 맑은 하늘을 가로질렀습니다." },
      "scimitar-babbler": { title: "흰눈썹꼬리치레", location: "홍콩 공원", story: "넓은 잎 사이를 뛰어다니는 모습을 포착했습니다. 굽은 부리와 선명한 흰 눈썹이 그늘에서도 눈에 띄었습니다." },
      "xiamenair-gaoqi-interchange": { title: "가오치 인터체인지 저공 진입", location: "샤먼 가오치 인터체인지", story: "육교에서 바라보면 착륙 직전 비행기가 고속도로 표지판과 차량 바로 위로 내려옵니다." }
    },
    obsessions: {
      now: [
        { label: "항공 사진", text: "골든아워 이륙 패닝샷과 깔끔한 황혼 착륙 촬영 연습." },
        { label: "홈랩", text: "Docker Compose 설정을 Git으로 정리하고 로컬 백업 테스트 중." },
        { label: "3D & CAD", text: "서포트 없이 깔끔하게 출력되는 스냅핏 브래킷 설계." }
      ],
      next: [
        { label: "ADS-B", text: "머리 위를 지나는 항공기를 기록하는 ADS-B 수신기 제작." },
        { label: "하드웨어", text: "USB-C 전원의 소형 ESP32 센서 보드 라우팅." },
        { label: "YouTube", text: "무엇이 망가졌고 어떻게 고쳤는지 보여 주는 짧은 제작기." }
      ]
    },
    bench: {
      functional: { title: "일상용 실용 부품", copy: "케이블 정리 빗, 책상 클립, 삼각대 스페이서 등 1~2시간이면 출력되어 내 책상에 딱 맞습니다.", tags: ["공차 테스트", "모따기", "PETG / PLA"] },
      camera: { title: "카메라 & 스포팅 마운트", copy: "렌즈캡 홀더, 퀵릴리즈 어댑터, 후드 보호대 등 촬영 가방에 넣고 다녀도 튼튼한 부품들.", tags: ["초경량", "현장 검증", "빠른 장착"] },
      rack: { title: "Pi & 미니 PC 마운트", copy: "라즈베리 파이, 미니 PC, SSD를 케이블 엉킴 없이 깔끔하게 올려두는 통풍 트레이와 스탠드.", tags: ["통풍 슬롯", "케이블 정리", "모듈형"] },
      esp32: { title: "ESP32 & 마이크로컨트롤러", copy: "방 센서, 데스크 조명, 빠른 테스트를 위해 로컬 네트워크에 연결하는 소형 Wi-Fi 보드.", specs: ["GPIO / I2C / SPI", "USB-C 전원", "MQTT 연동"] },
      pcb: { title: "커스텀 PCB 레이아웃", copy: "복잡한 브레드보드 배선을 3D 프린팅 케이스에 딱 맞는 소형 기판으로 옮깁니다.", specs: ["회로도", "깔끔한 배선", "2층 기판"] },
      solder: { title: "납땜 & 인클로저", copy: "CAD에서 버튼·포트·LED 위치를 정확히 맞춰 1~2번 테스트 출력 만에 딱 맞게 조립합니다.", specs: ["스루홀 + SMD", "열삽입 인서트", "벤치 전원"] }
    },
    homelab: {
      server0: { name: "server0 · 엣지 게이트웨이 & 웹", role: "Apache2 리버스 프록시, TLS, 웹, SDR", statusText: "엣지", summary: "모든 서브도메인의 HTTPS, 이 웹사이트 호스팅, CrowdSec 방화벽, 홍콩 항공 SDR 중계를 담당합니다.", why: "저전력 Raspberry Pi 5 한 대가 외부 HTTPS를 전담해 다른 머신에 포트를 열 필요가 없습니다." },
      games: { name: "techybechy · 게임 서버 & 통계", role: "Minecraft SMP, 실시간 통계, WebSocket", statusText: "연산", summary: "프라이빗 마인크래프트 월드와 실시간 웹 통계, WebSocket 로그 스트림을 운영합니다.", why: "Ryzen 7 5825U와 28GB 램으로 여러 월드를 매끄럽게 돌리며 업데이트 전 자동 백업도 수행합니다." },
      containers: { name: "techybechy · 채팅, Git & 미디어", role: "Matrix/Element, Gitea, Plex, Docker", statusText: "컨테이너", summary: "LiveKit 음성이 포함된 Matrix/Element, 프라이빗 Gitea, Plex, 웹 code-server를 Docker로 실행합니다.", why: "서비스마다 컨테이너로 분리해 업데이트가 예측 가능하고 문제가 생겨도 바로 되돌릴 수 있습니다." },
      acloud: { name: "acloud · NAS, 메일 & RAW 보관함", role: "Canon RAW 아카이브, Mailcow, 로컬 CDN", statusText: "스토리지", summary: "Synology DS925+ NAS에 Canon EOS R RAW 사진과 백업을 저장하고 Mailcow 메일과 로컬 CDN을 돌립니다.", why: "비행기 촬영은 SD 카드를 금방 채웁니다. 전용 NAS로 RAW 파일을 안전하게 지키고 디스크 부담을 덜어 줍니다." },
      serveit: { name: "serveit · Pi-hole & 암호화 DNS", role: "LAN 광고 차단 & DNS-over-HTTPS", statusText: "DNS", summary: "Pi-hole FTL로 집 전체 광고와 트래커를 차단하고 DNSCrypt-Proxy로 암호화된 DoH 조회를 처리합니다.", why: "DNS 전용 Raspberry Pi 4 덕분에 미니 PC를 재시작해도 집 인터넷은 빠르고 광고 없이 유지됩니다." },
      mesh: { name: "Headscale VPN & SSH 로그", role: "프라이빗 Tailscale 메시 & 모니터링", statusText: "메시", summary: "자체 호스팅 Headscale로 4대를 프라이빗 메시로 묶고 SSH 대시보드로 서비스 상태를 한눈에 확인합니다.", why: "SSH나 관리자 패널을 인터넷에 노출하지 않고 밖에서도 안전하게 원격 접속할 수 있습니다." }
    },
    qa: {
      "q-age": { question: "정말 13살인데 이걸 전부 직접 만든 건가요?", answer: "네. 분해해 보고 문서를 읽으며 조금씩 개선하는 걸 좋아합니다. 대부분 시행착오 덕분이에요." },
      "q-shop": { question: "사진 인화물이나 PCB를 판매하나요?", answer: "아니요. 이 사이트는 항공 사진, 홈랩 구성, 제작 노트와 질문 폼만 공유합니다." },
      "q-plane-fav": { question: "좋은 비행기 사진의 기준은 무엇인가요?", answer: "희귀 도장보다 좋은 빛이 우선입니다. 골든아워 이륙, 블루아워 착륙등, 날개 끝 수증기를 가장 좋아합니다." },
      "q-spotting-tips": { question: "비행기 촬영 입문 팁이 있나요?", answer: "처음엔 빠른 셔터로 제트기를 선명하게 찍고, 익숙해지면 프로펠러기에서 속도를 낮춰 보세요. 나가기 전에 풍향부터 확인하세요." },
      "q-homelab-start": { question: "적은 예산으로 홈랩을 시작하려면 어떻게 하나요?", answer: "오래된 노트북이나 저렴한 중고 미니 PC에 Linux를 깔고 실제로 쓰고 싶은 Docker 앱 하나부터 돌려 보세요." },
      "q-homelab-security": { question: "집 서버를 인터넷에 직접 열어 두나요?", answer: "아니요. 로컬 우선으로 두고 밖에서는 프라이빗 VPN으로 접속합니다. 백업과 닫힌 공유기가 가장 안전합니다." },
      "q-3d-cad": { question: "가장 자주 3D 프린팅하는 것은 무엇인가요?", answer: "Pi·미니 PC 마운트, 케이블 클립, 센서 케이스, 카메라 부품 같은 실용적인 소품입니다. 캘리퍼스로 두 번 재면 필라멘트를 아낍니다." },
      "q-collab": { question: "장비, 코드, 프로젝트 아이디어에 대해 물어봐도 될까요?", answer: "물론이죠! 옆의 폼이나 albert@alberttalkstech.com, 인스타그램 @AlbertTalksTech, GitHub albert926으로 편하게 연락하세요." }
    },
    topo: {
      techybechy: { role: "메인 연산, 게임 & 컨테이너", summary: "Minecraft SMP·통계, Matrix/Element + LiveKit, Gitea, Plex, Headscale VPN, SSH 로그 모니터 실행.", flow: "주 워크로드 · server0 경유 프록시" },
      server0: { role: "엣지 게이트웨이 & 웹 호스트", summary: "Apache2 HTTPS 프록시, CrowdSec 방화벽, 이 웹사이트, 홍콩 항공 SDR 중계, FindMy 게이트웨이.", flow: "인터넷 HTTPS → LAN 노드" },
      acloud: { role: "스토리지, 메일 & 앱", summary: "Canon RAW 사진 보관함, Mailcow + SOGo, 로컬 CDN, 스포팅·학교 트래커." },
      serveit: { role: "네트워크 DNS", summary: "전체 LAN을 위한 Pi-hole FTL 광고 차단 및 DNSCrypt-Proxy DoH." }
    },
    guides: {
      "guide-compare": {
        title: "전/후 RAW 비교 슬라이더",
        badge: "슬라이더 & UI",
        summary: "보정된 사진을 RAW 아래에 두고 CSS 변수 --pos로 위 레이어를 잘라냅니다. 네이티브 range 입력으로 마우스·터치·키보드를 한 번에 지원합니다.",
        points: [
          "<strong>두 사진의 크롭을 완벽히 맞추기:</strong> RAW와 보정본을 동일한 비율, 픽셀 크롭, 렌즈 왜곡 보정으로 내보내야 구분선을 끌 때 경계가 튀지 않습니다.",
          "<strong>너비 변경 대신 <code>clip-path: inset()</code> 사용:</strong> 클리핑은 이미지를 늘리거나 찌그러뜨리지 않아 두 레이어가 픽셀 단위로 정확히 겹칩니다.",
          "<strong>드래그 계산 코드 불필요:</strong> 투명한 range 입력을 무대 전체에 덮으면 6줄의 JavaScript만으로 방향키와 터치 스크러빙을 지원합니다."
        ],
        demoBar: "라이브 데모: 좌우로 드래그"
      },
      "guide-arch": {
        title: "부채꼴 포토 아치 캐러셀",
        badge: "캐러셀",
        summary: "각 카드에는 --offset과 --abs 두 변수만 넘기면 됩니다. 곡선, 회전, 크기, 투명도는 모두 GPU에서 계산됩니다.",
        points: [
          "<strong>한 줄로 포물선 곡선:</strong> <code>var(--abs) * var(--abs)</code>를 곱해 바깥쪽 카드가 인화 사진 부채처럼 자연스럽게 내려갑니다.",
          "<strong>순환 래핑:</strong> 가장 짧은 부호 거리를 계산해 DOM 노드를 복제하지 않고도 첫 카드와 마지막 카드가 자연스럽게 이어집니다."
        ],
        demoBar: "라이브 데모: 카드를 클릭하거나 넘겨 보세요"
      },
      "guide-snap": {
        title: "네이티브 Scroll-Snap 캐러셀",
        badge: "캐러셀",
        summary: "JS 없이도 부드러운 CSS scroll-snap 위에 가벼운 이전/다음 버튼과 인디케이터를 얹었습니다.",
        points: [
          "<strong>가로 오버스크롤만 제한:</strong> <code>overscroll-behavior-x: contain</code>을 써서 마지막 슬라이드를 넘겨도 브라우저 뒤로가기가 실행되지 않고 세로 스크롤은 자연스럽게 유지됩니다.",
          "<strong>정착된 슬라이드 안내:</strong> <code>scrollend</code>(또는 디바운스된 <code>scroll</code>)를 감지해 <code>aria-live=\"polite\"</code> 상태와 활성 인디케이터를 갱신합니다."
        ],
        demoBar: "스와이프, 스크롤 또는 버튼 사용"
      },
      "guide-copy": { title: "접근성 복사 코드 박스", badge: "슬라이더 & UI", summary: "HTML Invoker Commands와 Async Clipboard API로 시각 사용자와 스크린 리더 모두에게 즉시 복사 완료를 알립니다." },
      prev: "← 이전",
      next: "다음 →"
    },
    misc: {
      askFormSubHtml: '<span class="mono">noreply@alberttalkstech.com</span>에서 <a class="inline-email-link mono" href="mailto:albert@alberttalkstech.com">albert@alberttalkstech.com</a>으로 바로 전송됩니다.',
      workbenchCaptionHtml: '미리보기 이미지입니다. <span class="mono">src/assets/photos/</span>에서 내 책상 사진으로 교체할 수 있어요.',
      birdScanning: "나뭇잎 스캔 중",
      birdSpotted: "포착!",
      panSharp: "완벽한 패닝!",
      panMode: "1/125s · 패닝 모드"
    }
  },

  es: {
    comparePresets: {
      "cathay-a350-climbout": "Cathay A350",
      "victoria-harbour-fireworks": "Fuegos en la bahía",
      "bali-myna-perch": "Estornino de Bali",
      "emirates-a380-dusk": "Emirates A380"
    },
    photos: {
      "disney-a320-qingshui-temple": { title: "A320 Disney sobre el Templo Qingshui", location: "Templo Qingshui, Xiamen", story: "Frente al Templo Qingshui los aviones pasan justo sobre los dragones del tejado. Captar el A320 azul de Disney de China Eastern fue pura suerte." },
      "victoria-harbour-fireworks": { title: "Fuegos artificiales en Victoria Harbour", location: "Victoria Harbour, HK", story: "Exposición de 3,2 segundos el 1 de octubre. Mantener el obturador abierto apiló los destellos rosas sobre el skyline manteniendo nítida a la multitud." },
      "bali-myna-perch": { title: "Estornino de Bali", location: "Hong Kong Park", story: "El parche azul cobalto resalta sobre el plumaje blanco puro. Recuperar las altas luces en RAW conservó cada detalle de las plumas." },
      "cathay-a350-climbout": { title: "Despegue del Cathay A350-1000", location: "Hong Kong", story: "Este Cathay Pacific A350-1000 con el emblema 80 Years Together ascendiendo junto a Lantau con luz dorada antes de recoger el tren." },
      "black-hooded-oriole": { title: "Oropéndola cabecinegra", location: "Hong Kong Park", story: "Fotografiada entre un hueco de hojas a ISO 5000. El follaje desenfocado en primer plano enmarcó el amarillo de forma natural." },
      "emirates-a380-dusk": { title: "Emirates A380 al anochecer", location: "Hong Kong", story: "La bruma apagó los colores en aproximación final, así que pasarlo a blanco y negro de alto contraste dio protagonismo a la montaña y los cuatro motores." },
      "sunset-solar-transit": { title: "Tránsito solar al atardecer", location: "Hong Kong", story: "Alineado a 500mm mientras el sol caía tras la senda de llegada, disparé una ráfaga justo cuando el avión cruzó el centro del disco." },
      "red-billed-leiothrix": { title: "Ruiseñor del Japón", location: "Hong Kong Park", story: "Apenas se quedan quietos un segundo. Esperar a que hiciera una pausa en un claro de luz dejó ver bien su pico rojo." },
      "shandong-737-highspeed-rail": { title: "737 sobre el tren de alta velocidad", location: "Xiamen", story: "Sincronicé un 737 de Shandong Airlines en aproximación con un tren bala CRH curvando justo debajo." },
      "xiamenair-golden-temple": { title: "XiamenAir sobre tejado Minnan", location: "Xiamen", story: "El sol de la tarde iluminó las tejas naranjas y los dragones justo cuando un 737 local viraba en el cielo despejado." },
      "scimitar-babbler": { title: "Cimitarra pechirrayada", location: "Hong Kong Park", story: "Saltando entre hojas anchas a la sombra; su pico curvo y su ceja blanca destacaron al instante." },
      "xiamenair-gaoqi-interchange": { title: "Final sobre el enlace Gaoqi", location: "Enlace Gaoqi, Xiamen", story: "Desde la pasarela sobre Chenggong Avenue, los aviones descienden pegados a los carteles de la autopista antes de tocar tierra." }
    },
    obsessions: {
      now: [
        { label: "Aviación", text: "Practicar barridos al atardecer y llegadas limpias en hora azul." },
        { label: "Homelab", text: "Mantener Docker Compose ordenado en Git y probar copias locales." },
        { label: "3D y CAD", text: "Diseñar soportes a presión que se impriman limpios con menos soportes." }
      ],
      next: [
        { label: "ADS-B", text: "Montar un receptor ADS-B para registrar los aviones que pasan arriba." },
        { label: "Hardware", text: "Diseñar una placa compacta ESP32 con alimentación USB-C." },
        { label: "YouTube", text: "Subir diarios de construcción cortos mostrando qué falló y cómo lo arreglé." }
      ]
    },
    bench: {
      functional: { title: "Piezas funcionales diarias", copy: "Peines de cables, clips de escritorio, espaciadores y pestañas de repuesto que encajan perfecto en mi mesa.", tags: ["Tolerancias", "Chaflanes", "PETG / PLA"] },
      camera: { title: "Soportes de cámara y spotting", copy: "Portatapas de objetivo, adaptadores rápidos y protectores hechos para aguantar en la mochila.", tags: ["Ligero", "Probado", "Ajuste rápido"] },
      rack: { title: "Soportes para Pi y Mini-PC", copy: "Bandejas, bases y rejillas de ventilación para tener mis Raspberry Pi, mini PC y SSD ordenados.", tags: ["Ventilación", "Guía cables", "Modular"] },
      esp32: { title: "ESP32 y microcontroladores", copy: "Placas Wi-Fi pequeñas para sensores de habitación, luces de escritorio y pruebas en red local.", specs: ["GPIO / I2C / SPI", "USB-C", "MQTT"] },
      pcb: { title: "Diseños de PCB propios", copy: "Pasar cables sueltos de protoboard a placas compactas dentro de una carcasa impresa en 3D.", specs: ["Esquemáticos", "Ruteo limpio", "2 capas"] },
      solder: { title: "Soldadura y carcasas", copy: "Alinear botones, puertos y LEDs en CAD para que la placa encaje al primer o segundo prototipo.", specs: ["THT + SMD", "Insertos térmicos", "Fuente de banco"] }
    },
    homelab: {
      server0: { name: "server0 · Puerta de enlace y Web", role: "Proxy inverso Apache2, TLS, web y SDR", statusText: "Borde", summary: "Ejecuta Apache2 con HTTPS Let's Encrypt, aloja este sitio en Node, bloquea ataques con CrowdSec y retransmite mi SDR aéreo.", why: "Una Raspberry Pi 5 de bajo consumo gestiona todo el HTTPS entrante sin abrir puertos extra en las demás máquinas." },
      games: { name: "techybechy · Servidores de juegos", role: "Minecraft SMP, estadísticas y WebSockets", statusText: "Cómputo", summary: "Aloja mundos privados de Minecraft junto a paneles en vivo y logs WebSocket proxied por server0.", why: "El Ryzen 7 5825U con 28 GB de RAM mueve varios mundos sin esfuerzo y hace copias automáticas antes de actualizar." },
      containers: { name: "techybechy · Chat, Git y Media", role: "Matrix/Element, Gitea, Plex y Docker", statusText: "Contenedores", summary: "Corre Matrix/Element con voz LiveKit, repositorios Gitea privados, Plex y code-server en Docker.", why: "Aislar cada servicio en un contenedor hace predecibles las actualizaciones y rápidos los rollbacks." },
      acloud: { name: "acloud · NAS, Correo y RAW", role: "Archivo Canon RAW, Mailcow y CDN local", statusText: "Almacenamiento", summary: "Mi Synology DS925+ guarda archivos RAW de la Canon EOS R, backups, correo Mailcow + SOGo y CDN local.", why: "El plane spotting llena tarjetas SD rápido; un NAS dedicado protege los RAW y descarga trabajo del Mini PC." },
      serveit: { name: "serveit · Pi-hole y DNS cifrado", role: "Bloqueo de anuncios LAN y DoH", statusText: "DNS", summary: "Pi-hole FTL bloquea anuncios y rastreadores en toda la red con consultas cifradas vía DNSCrypt-Proxy.", why: "Dedicar una Raspberry Pi 4 al DNS mantiene internet rápido incluso cuando reinicio contenedores." },
      mesh: { name: "Headscale VPN y Logs SSH", role: "Malla privada Tailscale y panel en vivo", statusText: "Malla", summary: "Headscale une los cuatro nodos en una malla privada Tailscale y un panel verifica la salud por SSH.", why: "Acceso remoto seguro sin exponer SSH ni paneles de administración a internet." }
    },
    qa: {
      "q-age": { question: "¿De verdad tienes 13 años y construiste todo esto?", answer: "Sí. Me gusta desmontar cosas, leer documentación y mejorar cada versión poco a poco. Casi todo sale de prueba y error." },
      "q-shop": { question: "¿Vendes impresiones o PCBs aquí?", answer: "No. Este sitio solo comparte mis fotos, mi homelab, notas de proyectos y un formulario para preguntas." },
      "q-plane-fav": { question: "¿Qué hace buena una foto de aviones para ti?", answer: "Una buena luz supera a una librea rara. Despegues en hora dorada, luces en hora azul y condensación en las alas." },
      "q-spotting-tips": { question: "¿Consejos para empezar a fotografiar aviones?", answer: "Empieza con obturación rápida para jets nítidos y bájala luego para hélices. Revisa el viento antes de salir para saber la pista activa." },
      "q-homelab-start": { question: "¿Cómo empezar un homelab con poco presupuesto?", answer: "Usa un portátil viejo o un mini PC barato de segunda mano, instala Linux y corre una sola app en Docker que realmente uses." },
      "q-homelab-security": { question: "¿Expones tus servidores caseros a internet?", answer: "No. Todo funciona en local primero y me conecto por VPN privada fuera de casa." },
      "q-3d-cad": { question: "¿Qué imprimes en 3D más a menudo?", answer: "Piezas útiles: soportes para Pi y mini PC, clips de cables, cajas de sensores y accesorios de cámara." },
      "q-collab": { question: "¿Puedo preguntarte sobre equipo, código o ideas?", answer: "Claro. Usa el formulario, escribe a albert@alberttalkstech.com, @AlbertTalksTech en Instagram o albert926 en GitHub." }
    },
    topo: {
      techybechy: { role: "Cómputo principal, juegos y contenedores", summary: "Minecraft SMP + estadísticas, Matrix/Element con LiveKit, Gitea, Plex, Headscale VPN y monitor SSH.", flow: "Carga principal · Proxy vía server0" },
      server0: { role: "Puerta de enlace y servidor web", summary: "Proxy HTTPS Apache2, firewall CrowdSec, este sitio, SDR aéreo de Hong Kong y pasarela FindMy.", flow: "HTTPS Internet → Nodos LAN" },
      acloud: { role: "Almacenamiento, correo y apps", summary: "Archivo RAW Canon, correo Mailcow + SOGo, CDN local y trackers de spotting y colegio." },
      serveit: { role: "DNS de red", summary: "Bloqueo de anuncios Pi-hole FTL y DNSCrypt-Proxy DoH para toda la LAN." }
    },
    guides: {
      "guide-compare": {
        title: "Comparador RAW Antes / Después",
        badge: "Sliders y UI",
        summary: "Apila la foto editada bajo el RAW sin editar, recorta con --pos y deja que un input range nativo maneje ratón, tacto y teclado.",
        points: [
          "<strong>Mantén ambos encuadres idénticos:</strong> Exporta el RAW y la foto editada con la misma relación de aspecto, recorte y corrección de lente para que los bordes nunca salten.",
          "<strong>Usa <code>clip-path: inset()</code> en lugar de cambiar el ancho:</strong> Recortar nunca deforma ni redimensiona la imagen, manteniendo ambas capas alineadas píxel a píxel.",
          "<strong>Sin cálculos de arrastre:</strong> Estirar un input range transparente sobre la imagen da soporte accesible de teclado y tacto en 6 líneas de JavaScript."
        ],
        demoBar: "Demo en vivo: arrastra izquierda o derecha"
      },
      "guide-arch": {
        title: "Carrusel en arco en abanico",
        badge: "Carruseles",
        summary: "Cada tarjeta solo necesita --offset y --abs desde JS; CSS calcula curva, rotación, escala y opacidad en GPU.",
        points: [
          "<strong>Arco parabólico en una línea:</strong> Multiplicar <code>var(--abs) * var(--abs)</code> baja suavemente las tarjetas exteriores como un abanico de fotos.",
          "<strong>Bucle circular:</strong> Calcular la distancia con signo más corta permite que la primera y última tarjeta se toquen sin clonar nodos DOM."
        ],
        demoBar: "Demo en vivo: haz clic en cualquier tarjeta"
      },
      "guide-snap": {
        title: "Carrusel nativo Scroll-Snap",
        badge: "Carruseles",
        summary: "Construido sobre CSS scroll-snap nativo para fluidez táctil incluso sin JS, con botones ligeros encima.",
        points: [
          "<strong>Contén solo el overscroll horizontal:</strong> Usa <code>overscroll-behavior-x: contain</code> para que deslizar al final no active el botón atrás del navegador, dejando libre el scroll vertical.",
          "<strong>Anuncia la diapositiva activa:</strong> Escucha <code>scrollend</code> (con respaldo de <code>scroll</code>) para actualizar <code>aria-live=\"polite\"</code> y el indicador activo."
        ],
        demoBar: "Desliza, desplaza o usa los botones"
      },
      "guide-copy": { title: "Cajas de código copiables accesibles", badge: "Sliders y UI", summary: "Usa HTML Invoker Commands con fallback de clic, Async Clipboard API y confirmación accesible." },
      prev: "← Anterior",
      next: "Siguiente →"
    },
    misc: {
      askFormSubHtml: 'Se envía directo a <a class="inline-email-link mono" href="mailto:albert@alberttalkstech.com">albert@alberttalkstech.com</a> desde <span class="mono">noreply@alberttalkstech.com</span>.',
      workbenchCaptionHtml: 'Imagen de vista previa. Cambia tu propia foto en <span class="mono">src/assets/photos/</span>.',
      birdScanning: "EXPLORANDO COPA",
      birdSpotted: "¡Encontrado!",
      panSharp: "¡Barrido nítido!",
      panMode: "1/125s · MODO BARRIDO"
    }
  },

  fr: {
    comparePresets: {
      "cathay-a350-climbout": "Cathay A350",
      "victoria-harbour-fireworks": "Feux du port",
      "bali-myna-perch": "Étourneau de Bali",
      "emirates-a380-dusk": "Emirates A380"
    },
    photos: {
      "disney-a320-qingshui-temple": { title: "A320 Disney au-dessus du temple Qingshui", location: "Temple Qingshui, Xiamen", story: "Devant le temple Qingshui, les avions en approche frôlent les dragons du toit. Attraper cet A320 bleu Disney a été un pur coup de chance." },
      "victoria-harbour-fireworks": { title: "Feux d'artifice à Victoria Harbour", location: "Victoria Harbour, HK", story: "Pose de 3,2 secondes le 1er octobre. Garder l'obturateur ouvert a superposé les gerbes roses tout en gardant les silhouettes nettes." },
      "bali-myna-perch": { title: "Étourneau de Bali", location: "Hong Kong Park", story: "La tache bleu cobalt ressort sur le plumage blanc pur. Récupérer les hautes lumières en RAW a préservé chaque plume." },
      "cathay-a350-climbout": { title: "Montée du Cathay A350-1000", location: "Hong Kong", story: "Ce Cathay Pacific A350-1000 en montée devant Lantau dans la lumière dorée juste avant de rentrer son train." },
      "black-hooded-oriole": { title: "Loriot à tête noire", location: "Hong Kong Park", story: "Pris à ISO 5000 à travers une trouée dans le feuillage qui encadre naturellement le plumage jaune." },
      "emirates-a380-dusk": { title: "Emirates A380 au crépuscule", location: "Hong Kong", story: "La brume du soir délavant les couleurs, le noir et blanc contrasté met en valeur la montagne et les quatre moteurs." },
      "sunset-solar-transit": { title: "Transit solaire au coucher du soleil", location: "Hong Kong", story: "Aligné au 500mm sur le soleil couchant derrière l'axe d'approche, rafale déclenchée à l'instant exact du passage." },
      "red-billed-leiothrix": { title: "Léiothrix jaune", location: "Hong Kong Park", story: "Ces petits oiseaux ne tiennent pas en place. Attendre une pause dans une tache de lumière a révélé son bec rouge." },
      "shandong-737-highspeed-rail": { title: "737 au-dessus du train à grande vitesse", location: "Xiamen", story: "Synchronisation d'un 737 en approche et d'un TGV CRH dans le même cadre." },
      "xiamenair-golden-temple": { title: "XiamenAir sur toit Minnan", location: "Xiamen", story: "Le soleil couchant illumine les tuiles rouges et dragons au passage d'un 737 local." },
      "scimitar-babbler": { title: "Pomatorhin à bec courbe", location: "Hong Kong Park", story: "Sautillant dans les grandes feuilles, son bec recourbé et son sourcil blanc ressortaient immédiatement." },
      "xiamenair-gaoqi-interchange": { title: "Finale sur l'échangeur Gaoqi", location: "Échangeur Gaoqi, Xiamen", story: "Depuis la passerelle piétonne, les avions descendent au ras des panneaux d'autoroute avant le toucher." }
    },
    obsessions: {
      now: [
        { label: "Aviation", text: "Perfectionner les filés au coucher du soleil et les arrivées propres." },
        { label: "Homelab", text: "Garder mes Docker Compose propres dans Git et tester les sauvegardes." },
        { label: "3D & CAO", text: "Concevoir des supports clipsables imprimables sans trop de supports." }
      ],
      next: [
        { label: "ADS-B", text: "Monter un récepteur ADS-B pour suivre les avions au-dessus de chez moi." },
        { label: "Matériel", text: "Router une carte capteur ESP32 compacte alimentée en USB-C." },
        { label: "YouTube", text: "Publier des journaux de projets courts montrant les ratés et corrections." }
      ]
    },
    bench: {
      functional: { title: "Pièces fonctionnelles", copy: "Peignes à câbles, clips, entretoises et pièces de rechange imprimées en une ou deux heures.", tags: ["Tolérances", "Chanfreins", "PETG / PLA"] },
      camera: { title: "Supports photo & spotting", copy: "Porte-bouchons, adaptateurs rapides et protections conçus pour survivre dans un sac photo.", tags: ["Léger", "Testé", "Rapide"] },
      rack: { title: "Supports Pi & Mini-PC", copy: "Plateaux et grilles d'aération sur mesure pour ranger Raspberry Pi, mini PC et SSD sans fouillis.", tags: ["Aération", "Passage câbles", "Modulaire"] },
      esp32: { title: "ESP32 et microcontrôleurs", copy: "Petites cartes Wi-Fi pour capteurs, éclairages de bureau et prototypes sur réseau local.", specs: ["GPIO / I2C / SPI", "USB-C", "MQTT"] },
      pcb: { title: "PCB sur mesure", copy: "Transformer des montages breadboard en cartes compactes logées dans un boîtier 3D.", specs: ["Schémas", "Routage propre", "2 couches"] },
      solder: { title: "Soudure et boîtiers", copy: "Aligner boutons, ports et LED en CAO pour un emboîtement impeccable dès les premiers essais.", specs: ["Traversant + CMS", "Inserts filetés", "Alim labo"] }
    },
    homelab: {
      server0: { name: "server0 · Passerelle Edge & Web", role: "Proxy inverse Apache2, TLS, site et SDR", statusText: "Edge", summary: "Gère HTTPS Let's Encrypt pour tous mes sous-domaines, héberge ce site, filtre avec CrowdSec et relaie mon flux SDR.", why: "Un seul Raspberry Pi 5 gère tout le trafic HTTPS entrant sans exposer les autres machines." },
      games: { name: "techybechy · Serveurs de jeux", role: "Minecraft SMP, stats live et WebSockets", statusText: "Calcul", summary: "Héberge des serveurs Minecraft privés avec tableaux de bord en direct et logs WebSocket.", why: "Le Ryzen 7 5825U avec 28 Go de RAM fait tourner plusieurs mondes avec sauvegardes automatiques." },
      containers: { name: "techybechy · Chat, Git & Média", role: "Matrix/Element, Gitea, Plex et Docker", statusText: "Conteneurs", summary: "Matrix/Element avec voix LiveKit, Gitea privé, Plex et code-server sous Docker.", why: "Chaque app dans son conteneur rend les mises à jour prévisibles et les retours arrière immédiats." },
      acloud: { name: "acloud · NAS, Mail & Coffre RAW", role: "Archive Canon RAW, Mailcow et CDN local", statusText: "Stockage", summary: "Mon Synology DS925+ stocke les RAW Canon EOS R, les sauvegardes, Mailcow + SOGo et mon CDN local.", why: "Le spotting remplit vite les cartes SD ; un NAS dédié sécurise les RAW." },
      serveit: { name: "serveit · Pi-hole & DNS chiffré", role: "Blocage pub LAN et DNS-over-HTTPS", statusText: "DNS", summary: "Pi-hole FTL bloque pubs et traceurs sur tout le réseau avec résolution chiffrée DNSCrypt-Proxy.", why: "Un Pi 4 dédié au DNS garde Internet rapide même quand je redémarre le Mini PC." },
      mesh: { name: "Headscale VPN & Logs SSH", role: "Réseau maillé Tailscale & tableau de bord", statusText: "Mesh", summary: "Headscale relie les 4 machines dans un réseau privé Tailscale avec suivi de santé SSH.", why: "Accès distant sécurisé sans jamais ouvrir SSH ni les panneaux d'admin sur Internet." }
    },
    qa: {
      "q-age": { question: "Tu as vraiment 13 ans et tu construis tout ça ?", answer: "Oui. J'aime démonter, lire la doc et améliorer chaque version petit à petit." },
      "q-shop": { question: "Vends-tu des tirages ou des PCB ici ?", answer: "Non. Ce site partage uniquement mes photos, mon homelab, mes notes et un formulaire." },
      "q-plane-fav": { question: "Qu'est-ce qui fait une bonne photo d'avion ?", answer: "La belle lumière bat les livrées rares : décollages dorés, heure bleue et condensation." },
      "q-spotting-tips": { question: "Des conseils pour débuter le plane spotting ?", answer: "Commencez avec une vitesse rapide pour les jets, puis ralentissez pour les hélices. Vérifiez le vent avant de partir." },
      "q-homelab-start": { question: "Comment débuter un homelab à petit budget ?", answer: "Un vieux PC portable ou un mini PC d'occasion, Linux, et une seule app Docker utile." },
      "q-homelab-security": { question: "Exposes-tu tes serveurs directement sur Internet ?", answer: "Non. Tout reste local d'abord, avec un VPN privé à distance." },
      "q-3d-cad": { question: "Qu'imprimes-tu le plus souvent en 3D ?", answer: "Des pièces utiles : supports Pi/PC, clips de câbles, boîtiers de capteurs et accessoires photo." },
      "q-collab": { question: "Puis-je poser une question sur ton matériel ou ton code ?", answer: "Bien sûr ! Utilisez le formulaire, albert@alberttalkstech.com, @AlbertTalksTech sur Instagram ou albert926 sur GitHub." }
    },
    topo: {
      techybechy: { role: "Calcul principal, jeux & conteneurs", summary: "Minecraft SMP + stats, Matrix/Element + LiveKit, Gitea, Plex, Headscale VPN et suivi SSH.", flow: "Charge principale · Proxy via server0" },
      server0: { role: "Passerelle Edge & hôte Web", summary: "Proxy HTTPS Apache2, CrowdSec, ce site, relais SDR aviation Hong Kong et passerelle FindMy.", flow: "Internet HTTPS → Nœuds LAN" },
      acloud: { role: "Stockage, Mail & Apps", summary: "Coffre RAW Canon, Mailcow + SOGo, CDN local et outils de suivi." },
      serveit: { role: "DNS Réseau", summary: "Blocage pub Pi-hole FTL et DNSCrypt-Proxy DoH pour tout le LAN." }
    },
    guides: {
      "guide-compare": {
        title: "Comparateur RAW Avant / Après",
        badge: "Sliders & UI",
        summary: "Superposez l'image retouchée sous le RAW, découpez avec --pos et laissez un input range natif gérer souris, tactile et clavier.",
        points: [
          "<strong>Gardez un cadrage identique :</strong> Exportez le RAW et la photo retouchée au même ratio, recadrage et correction d'objectif pour que les bords ne bougent jamais.",
          "<strong>Utilisez <code>clip-path: inset()</code> plutôt que la largeur :</strong> Le masquage ne redimensionne jamais l'image et garde les deux calques alignés au pixel près.",
          "<strong>Aucun calcul de glisser-déposer :</strong> Un input range transparent couvrant la zone offre le contrôle au clavier et au tactile en 6 lignes de JavaScript."
        ],
        demoBar: "Démo live : glissez à gauche ou à droite"
      },
      "guide-arch": {
        title: "Carrousel en arche",
        badge: "Carrousels",
        summary: "Chaque carte ne reçoit que --offset et --abs ; le CSS calcule courbe, rotation, échelle et opacité sur GPU.",
        points: [
          "<strong>Arc parabolique en une ligne :</strong> Multiplier <code>var(--abs) * var(--abs)</code> abaisse doucement les cartes extérieures comme un éventail de tirages.",
          "<strong>Boucle circulaire :</strong> Calculer la distance signée la plus courte place la première carte à côté de la dernière sans cloner le DOM."
        ],
        demoBar: "Démo live : cliquez sur une carte"
      },
      "guide-snap": {
        title: "Carrousel Scroll-Snap natif",
        badge: "Carrousels",
        summary: "Basé sur CSS scroll-snap natif pour un défilement fluide même sans JS, avec contrôles légers.",
        points: [
          "<strong>Limitez uniquement l'overscroll horizontal :</strong> <code>overscroll-behavior-x: contain</code> évite le retour arrière du navigateur en fin de carrousel tout en gardant le défilement vertical naturel.",
          "<strong>Annoncez la diapositive active :</strong> Écoutez <code>scrollend</code> (avec repli sur <code>scroll</code>) pour mettre à jour <code>aria-live=\"polite\"</code> et la pastille active."
        ],
        demoBar: "Glissez, faites défiler ou utilisez les boutons"
      },
      "guide-copy": { title: "Boîtes de code copiables accessibles", badge: "Sliders & UI", summary: "Utilise HTML Invoker Commands, Async Clipboard API et retour de statut accessible." },
      prev: "← Précédent",
      next: "Suivant →"
    },
    misc: {
      askFormSubHtml: 'Envoyé directement à <a class="inline-email-link mono" href="mailto:albert@alberttalkstech.com">albert@alberttalkstech.com</a> depuis <span class="mono">noreply@alberttalkstech.com</span>.',
      workbenchCaptionHtml: 'Image d\'aperçu. Remplacez-la dans <span class="mono">src/assets/photos/</span>.',
      birdScanning: "ANALYSE DU FEUILLAGE",
      birdSpotted: "Repéré !",
      panSharp: "Filé net !",
      panMode: "1/125s · MODE FILÉ"
    }
  },

  de: {
    comparePresets: {
      "cathay-a350-climbout": "Cathay A350",
      "victoria-harbour-fireworks": "Hafenfeuerwerk",
      "bali-myna-perch": "Balistar",
      "emirates-a380-dusk": "Emirates A380"
    },
    photos: {
      "disney-a320-qingshui-temple": { title: "Disney A320 über dem Qingshui-Tempel", location: "Qingshui-Tempel, Xiamen", story: "Direkt vor dem Tempel fliegen landende Jets knapp über die Drachendächer. Den blauen Disney-A320 zu erwischen war pures Glück." },
      "victoria-harbour-fireworks": { title: "Feuerwerk über Victoria Harbour", location: "Victoria Harbour, HK", story: "3,2 Sekunden Langzeitbelichtung am 1. Oktober – mehrere pinke Buketts über der Skyline bei scharfen Silhouetten." },
      "bali-myna-perch": { title: "Balistar", location: "Hong Kong Park", story: "Das leuchtende Blau um das Auge sticht vom weißen Gefieder ab. Im RAW gerettete Lichter erhielten jede Feder." },
      "cathay-a350-climbout": { title: "Cathay A350-1000 im Steigflug", location: "Hongkong", story: "Dieser Cathay Pacific A350-1000 stieg im goldenen Abendlicht an den Bergen von Lantau vorbei, Fahrwerk noch ausgefahren." },
      "black-hooded-oriole": { title: "Schwarzkopfpirol", location: "Hong Kong Park", story: "Bei ISO 5000 durch eine kleine Lücke im Blätterdach fotografiert – das unscharfe Laub rahmt das Gelb natürlich ein." },
      "emirates-a380-dusk": { title: "Emirates A380 in der Dämmerung", location: "Hongkong", story: "Dichter Abenddunst schluckte die Farben, also hob kräftiges Schwarzweiß den Berg und die vier Triebwerke hervor." },
      "sunset-solar-transit": { title: "Sonnentransit bei Sonnenuntergang", location: "Hongkong", story: "Bei 500mm auf die sinkende Sonne ausgerichtet und im perfekten Moment eine kurze Serie ausgelöst." },
      "red-billed-leiothrix": { title: "Sonnenvogel", location: "Hong Kong Park", story: "Diese kleinen Singvögel sitzen kaum eine Sekunde still. Eine kurze Pause im Lichtfleck brachte den roten Schnabel klar ins Bild." },
      "shandong-737-highspeed-rail": { title: "737 über Hochgeschwindigkeitszug", location: "Xiamen", story: "Eine landende 737 genau in dem Moment abgepasst, als unten ein CRH-Schnellzug die Kurve nahm." },
      "xiamenair-golden-temple": { title: "XiamenAir über Minnan-Dach", location: "Xiamen", story: "Späte Nachmittagssonne beleuchtete die roten Ziegel und Drachen, während eine heimische 737 vorbeizog." },
      "scimitar-babbler": { title: "Braunrücken-Säbeltimalie", location: "Hong Kong Park", story: "Zwischen breiten Blättern entdeckt – der gebogene Schnabel und weiße Überaugenstreif fielen sofort auf." },
      "xiamenair-gaoqi-interchange": { title: "Endanflug über Gaoqi-Kreuz", location: "Gaoqi-Kreuz, Xiamen", story: "Von der Fußgängerbrücke sinken die Jets direkt an den Autobahnschildern vorbei zur Landebahn." }
    },
    obsessions: {
      now: [
        { label: "Luftfahrt", text: "Mitzieher bei goldenen Starts und saubere Dämmerungsanflüge üben." },
        { label: "Homelab", text: "Docker Compose sauber in Git halten und lokale Backups testen." },
        { label: "3D & CAD", text: "Schnapp-Halterungen entwerfen, die mit wenig Stützstruktur sauber drucken." }
      ],
      next: [
        { label: "ADS-B", text: "Einen ADS-B-Empfänger bauen, um Überflüge zu loggen." },
        { label: "Hardware", text: "Eine kompakte ESP32-Sensorplatine mit USB-C routen." },
        { label: "YouTube", text: "Kürzere Build-Logs drehen, die Fehler und Lösungen zeigen." }
      ]
    },
    bench: {
      functional: { title: "Nützliche Alltagsteile", copy: "Kabelkämme, Tischclips, Stativ-Spacer und Ersatzteile, die in 1–2 Stunden drucken und perfekt passen.", tags: ["Toleranzen", "Fasen", "PETG / PLA"] },
      camera: { title: "Kamera- & Spotting-Halter", copy: "Objektivdeckel-Halter, Schnellwechsel-Adapter und Schutzteile für den Fotorucksack.", tags: ["Leicht", "Praxiserprobt", "Schnell"] },
      rack: { title: "Pi- & Mini-PC-Halterungen", copy: "Eigene Trays, Ständer und Lüftungsschlitze für Raspberry Pis, Mini-PC und SSDs ohne Kabelsalat.", tags: ["Airflow", "Kabelführung", "Modular"] },
      esp32: { title: "ESP32 & Mikrocontroller", copy: "Kleine WLAN-Boards für Raumsensoren, Schreibtischlicht und schnelle Tests im Heimnetz.", specs: ["GPIO / I2C / SPI", "USB-C", "MQTT"] },
      pcb: { title: "Eigene PCB-Layouts", copy: "Lose Breadboard-Kabel in kompakte Platinen für 3D-gedruckte Gehäuse verwandeln.", specs: ["Schaltpläne", "Sauberes Routing", "2-Lagen"] },
      solder: { title: "Löten & Gehäuse", copy: "Taster, Buchsen und LEDs im CAD exakt ausrichten, damit die Platine sofort passt.", specs: ["THT + SMD", "Einschmelzmuttern", "Labornetzteil"] }
    },
    homelab: {
      server0: { name: "server0 · Edge-Gateway & Web", role: "Apache2 Reverse Proxy, TLS, Website & SDR", statusText: "Edge", summary: "Führt Apache2 mit Let's Encrypt HTTPS aus, hostet diese Seite, blockt Angriffe mit CrowdSec und streamt mein Flugfunk-SDR.", why: "Ein sparsamer Raspberry Pi 5 übernimmt sämtliches eingehendes HTTPS, sodass andere Rechner keine offenen Ports brauchen." },
      games: { name: "techybechy · Gameserver & Stats", role: "Minecraft SMPs, Live-Stats & WebSockets", statusText: "Compute", summary: "Hostet private Minecraft-Welten samt Live-Statistiken und WebSocket-Logs über server0.", why: "Ryzen 7 5825U und 28 GB RAM schaffen mehrere Welten flüssig inklusive automatischer Backups." },
      containers: { name: "techybechy · Chat, Git & Medien", role: "Matrix/Element, Gitea, Plex & Docker", statusText: "Container", summary: "Matrix/Element mit LiveKit-Voice, privates Gitea, Plex und code-server in Docker-Containern.", why: "Eigene Container pro Dienst machen Updates planbar und Rollbacks blitzschnell." },
      acloud: { name: "acloud · NAS, Mail & RAW-Tresor", role: "Canon RAW-Archiv, Mailcow & lokales CDN", statusText: "Speicher", summary: "Mein Synology DS925+ speichert Canon RAW-Fotos, Backups, Mailcow + SOGo und mein lokales CDN.", why: "Planespotting füllt SD-Karten schnell – ein eigenes NAS schützt die RAWs." },
      serveit: { name: "serveit · Pi-hole & verschlüsseltes DNS", role: "LAN-Werbeblocker & DNS-over-HTTPS", statusText: "DNS", summary: "Pi-hole FTL blockt Werbung und Tracker im ganzen Netz mit verschlüsseltem DoH über DNSCrypt-Proxy.", why: "Ein eigener Pi 4 fürs DNS hält das Heimnetz schnell, selbst wenn ich Container neu starte." },
      mesh: { name: "Headscale VPN & SSH-Logs", role: "Privates Tailscale-Mesh & Dashboard", statusText: "Mesh", summary: "Headscale verbindet alle vier Rechner im privaten Tailscale-Netz, ergänzt durch ein SSH-Statusdashboard.", why: "Sicherer Fernzugriff ganz ohne offene SSH- oder Admin-Ports im Internet." }
    },
    qa: {
      "q-age": { question: "Bist du wirklich 13 und baust das alles selbst?", answer: "Ja. Ich zerlege gern Dinge, lese Dokus und verbessere jede Version Stück für Stück." },
      "q-shop": { question: "Verkaufst du hier Prints oder PCBs?", answer: "Nein. Diese Seite teilt nur meine Fotos, mein Homelab, Projektnotizen und das Frageformular." },
      "q-plane-fav": { question: "Was macht für dich ein gutes Flugzeugfoto aus?", answer: "Gutes Licht schlägt seltene Lackierungen: Starts im Abendlicht, blaue Stunde und Kondensation." },
      "q-spotting-tips": { question: "Tipps für Einsteiger beim Planespotting?", answer: "Starte mit kurzer Belichtungszeit für scharfe Jets und prüfe vorher den Wind für die aktive Bahn." },
      "q-homelab-start": { question: "Wie startet man ein günstiges Homelab?", answer: "Ein alter Laptop oder gebrauchter Mini-PC, Linux drauf und eine Docker-App, die du wirklich nutzt." },
      "q-homelab-security": { question: "Stellst du deine Heimserver direkt ins Internet?", answer: "Nein. Alles läuft lokal zuerst, von unterwegs verbinde ich mich per privatem VPN." },
      "q-3d-cad": { question: "Was druckst du am häufigsten in 3D?", answer: "Kleine nützliche Teile wie Pi-Halterungen, Kabelclips, Sensorgehäuse und Kamerazubehör." },
      "q-collab": { question: "Kann ich dich zu Ausrüstung, Code oder Ideen fragen?", answer: "Klar! Nutze das Formular, albert@alberttalkstech.com, @AlbertTalksTech auf Instagram oder albert926 auf GitHub." }
    },
    topo: {
      techybechy: { role: "Haupt-Compute, Games & Container", summary: "Minecraft SMPs + Stats, Matrix/Element + LiveKit, Gitea, Plex, Headscale VPN und SSH-Monitor.", flow: "Hauptlast · Proxy über server0" },
      server0: { role: "Edge-Gateway & Webhost", summary: "Apache2 HTTPS-Proxy, CrowdSec, diese Website, Hongkong-SDR-Relay und FindMy-Gateway.", flow: "Internet HTTPS → LAN-Nodes" },
      acloud: { role: "Speicher, Mail & Apps", summary: "Canon RAW-Tresor, Mailcow + SOGo, lokales CDN sowie Spotting- und Schul-Tracker." },
      serveit: { role: "Netzwerk-DNS", summary: "Pi-hole FTL Werbeblocker und DNSCrypt-Proxy DoH fürs gesamte LAN." }
    },
    guides: {
      "guide-compare": {
        title: "Vorher/Nachher RAW-Vergleichsregler",
        badge: "Slider & UI",
        summary: "Bearbeitetes Foto unter das RAW legen, mit --pos zuschneiden und per nativem Range-Input Maus, Touch und Tastatur abdecken.",
        points: [
          "<strong>Beide Bilder identisch zuschneiden:</strong> Exportiere RAW und bearbeitetes Bild mit gleichem Seitenverhältnis, Zuschnitt und Objektivkorrektur, damit Kanten nie springen.",
          "<strong><code>clip-path: inset()</code> statt Breite ändern:</strong> Clipping staucht das Bild nicht und hält beide Ebenen pixelgenau übereinander.",
          "<strong>Keine eigene Zieh-Mathematik:</strong> Ein transparenter Range-Slider über dem Bild liefert Pfeiltasten- und Touch-Steuerung in 6 Zeilen JavaScript."
        ],
        demoBar: "Live-Demo: links oder rechts ziehen"
      },
      "guide-arch": {
        title: "Fächer-Foto-Karussell",
        badge: "Karussells",
        summary: "Jede Karte bekommt nur --offset und --abs aus JS; CSS berechnet Kurve, Drehung, Skalierung und Deckkraft auf der GPU.",
        points: [
          "<strong>Parabelbogen in einer Zeile:</strong> <code>var(--abs) * var(--abs)</code> senkt äußere Karten sanft ab wie einen echten Fotofächer.",
          "<strong>Endlos-Schleife ohne Klonen:</strong> Über den kürzesten vorzeichenbehafteten Abstand liegt Karte 1 direkt neben der letzten Karte ohne doppelte DOM-Knoten."
        ],
        demoBar: "Live-Demo: Karte anklicken oder blättern"
      },
      "guide-snap": {
        title: "Natives Scroll-Snap-Karussell",
        badge: "Karussells",
        summary: "Basiert auf nativem CSS Scroll-Snap für flüssiges Wischen auch ohne JS, ergänzt um leichte Buttons.",
        points: [
          "<strong>Nur horizontales Overscroll begrenzen:</strong> Mit <code>overscroll-behavior-x: contain</code> löst Wischen am Ende kein Browser-Zurück aus, während vertikales Scrollen frei bleibt.",
          "<strong>Aktive Folie ansagen:</strong> Lausche auf <code>scrollend</code> (mit gedrosseltem <code>scroll</code>-Fallback), um <code>aria-live=\"polite\"</code> und den aktiven Punkt zu aktualisieren."
        ],
        demoBar: "Wischen, scrollen oder Buttons nutzen"
      },
      "guide-copy": { title: "Barrierefreie Kopier-Codeboxen", badge: "Slider & UI", summary: "Nutzt HTML Invoker Commands, Async Clipboard API und eine Live-Statusmeldung für alle Nutzer." },
      prev: "← Zurück",
      next: "Weiter →"
    },
    misc: {
      askFormSubHtml: 'Geht direkt an <a class="inline-email-link mono" href="mailto:albert@alberttalkstech.com">albert@alberttalkstech.com</a> von <span class="mono">noreply@alberttalkstech.com</span>.',
      workbenchCaptionHtml: 'Vorschaubild. Ersetze es in <span class="mono">src/assets/photos/</span> durch dein eigenes Foto.',
      birdScanning: "LAUB WIRD GESCANNT",
      birdSpotted: "Entdeckt!",
      panSharp: "Knackscharfer Mitzieher!",
      panMode: "1/125s · MITZIEHER-MODUS"
    }
  }
};
