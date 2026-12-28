import type { Locale } from "../locales";

export const HOMELAB_I18N: Partial<Record<Locale, Record<string, { name?: string; role?: string; badge?: string; statusText?: string; summary?: string; why?: string; specs?: string[] }>>> = {
  "zh-Hant": {
    "server0": {
      "name": "server0 · 邊緣閘道與網站",
      "role": "Apache2 反向代理、TLS、網站與 SDR",
      "statusText": "邊緣",
      "summary": "透過 Apache2 與 Let's Encrypt 為所有子網域提供 HTTPS，以 Node 託管這個網站，用 CrowdSec 阻擋惡意流量，並轉發香港航空無線電 SDR 訊號。",
      "why": "用一台低功耗 Raspberry Pi 5 統一處理所有對外 HTTPS 並轉發至內網，其他機器就不需要額外開對外連接埠。"
    },
    "games": {
      "name": "techybechy · 遊戲伺服器與數據",
      "role": "Minecraft SMP、即時數據與 WebSocket",
      "statusText": "運算",
      "summary": "託管私人 Minecraft 伺服器（DragonSMP、Lifesteal、JavaLava），搭配即時網頁數據面板與透過 server0 代理的 WebSocket 日誌串流。",
      "why": "Ryzen 7 5825U 加上 28 GB 記憶體能同時順跑多個世界，更新前還會自動備份存檔。"
    },
    "containers": {
      "name": "techybechy · 聊天、Git 與影音",
      "role": "Matrix/Element、Gitea、Plex 與 Docker",
      "statusText": "容器",
      "summary": "在 Docker 容器中自架 Matrix/Element 聊天系統（含 LiveKit 語音）、私人 Gitea 程式碼倉庫、Plex 影音串流與網頁版 code-server。",
      "why": "每個服務獨立容器化讓升級可預期，設定改壞也能秒速回滾。"
    },
    "acloud": {
      "name": "acloud · NAS、郵件與 RAW 檔案庫",
      "role": "Canon RAW 歸檔、Mailcow 與本地 CDN",
      "statusText": "儲存",
      "summary": "Synology DS925+ NAS 存放 Canon EOS R 航空攝影 RAW 檔與備份，運行 Mailcow + SOGo 郵件系統、本地 CDN 與拍機／課業追蹤工具。",
      "why": "拍飛機非常吃記憶卡空間。獨立 NAS 能安全保存 RAW 檔，也能減輕迷你電腦與樹莓派的硬碟讀寫負擔。"
    },
    "serveit": {
      "name": "serveit · Pi-hole 與加密 DNS",
      "role": "全屋廣告攔截與 DNS-over-HTTPS",
      "statusText": "DNS",
      "summary": "運行 Pi-hole FTL 提供全區域網路廣告追蹤攔截與內網域名解析，上游查詢透過 DNSCrypt-Proxy 走加密 DoH。",
      "why": "讓 DNS 獨立跑在一台 Raspberry Pi 4 上，就算我正在重啟迷你電腦的容器，全家網路依然順暢無廣告。"
    },
    "mesh": {
      "name": "Headscale VPN 與 SSH 監控",
      "role": "私人 Tailscale 網狀網路與即時儀表板",
      "statusText": "網狀網路",
      "summary": "在 techybechy 上自架 Headscale 控制面將四台主機串成私人 Tailscale 內網，並用自製終端面板透過 SSH 監控各節點健康狀態。",
      "why": "出門也能安全遠端連線並一頁查看所有機器日誌，完全不必把 SSH 或後台暴露在公網。"
    }
  },
  "zh-Hans": {
    "server0": {
      "name": "server0 · 边缘网关与网站",
      "role": "Apache2 反向代理、TLS、网站与 SDR",
      "statusText": "边缘",
      "summary": "通过 Apache2 与 Let's Encrypt 为所有子域名提供 HTTPS，用 Node 托管本网站，用 CrowdSec 拦截恶意流量，并转发香港航空无线电 SDR 信号。",
      "why": "用一台低功耗 Raspberry Pi 5 统一处理所有对外 HTTPS 并转发至内网，其他机器就不需要额外开公网端口。"
    },
    "games": {
      "name": "techybechy · 游戏服务器与数据",
      "role": "Minecraft SMP、实时数据与 WebSocket",
      "statusText": "计算",
      "summary": "托管私人 Minecraft 服务器（DragonSMP、Lifesteal、JavaLava），搭配实时网页数据面板和通过 server0 代理的 WebSocket 日志流。",
      "why": "Ryzen 7 5825U 加上 28 GB 内存能同时顺畅运行多个世界，更新前还会自动备份存档。"
    },
    "containers": {
      "name": "techybechy · 聊天、Git 与影音",
      "role": "Matrix/Element、Gitea、Plex 与 Docker",
      "statusText": "容器",
      "summary": "在 Docker 容器中自建 Matrix/Element 聊天系统（含 LiveKit 语音）、私人 Gitea 代码仓库、Plex 影音流媒体和网页版 code-server。",
      "why": "每个服务独立容器化让升级更可控，配置改坏也能秒速回滚。"
    },
    "acloud": {
      "name": "acloud · NAS、邮件与 RAW 档案库",
      "role": "Canon RAW 归档、Mailcow 与本地 CDN",
      "statusText": "存储",
      "summary": "Synology DS925+ NAS 存放 Canon EOS R 航空摄影 RAW 文件和备份，运行 Mailcow + SOGo 邮件系统、本地 CDN 以及拍机/学业追踪工具。",
      "why": "拍飞机非常占存储卡空间。独立 NAS 能安全保存 RAW 文件，也能减轻迷你主机和树莓派的磁盘负担。"
    },
    "serveit": {
      "name": "serveit · Pi-hole 与加密 DNS",
      "role": "全屋广告拦截与 DNS-over-HTTPS",
      "statusText": "DNS",
      "summary": "运行 Pi-hole FTL 提供全局域网广告追踪拦截与内网域名解析，上游查询通过 DNSCrypt-Proxy 走加密 DoH。",
      "why": "让 DNS 独立跑在一台 Raspberry Pi 4 上，就算我正在重启迷你主机的容器，全家网络依然流畅无广告。"
    },
    "mesh": {
      "name": "Headscale VPN 与 SSH 监控",
      "role": "私人 Tailscale 网状网络与实时面板",
      "statusText": "网状网络",
      "summary": "在 techybechy 上自建 Headscale 控制面将四台主机连成私人 Tailscale 内网，并用自制终端面板通过 SSH 监控各节点健康状态。",
      "why": "出门也能安全远程连接并一屏查看所有机器日志，完全不必把 SSH 或后台暴露在公网。"
    }
  },
  "ja": {
    "server0": {
      "name": "server0 · エッジゲートウェイ & Web",
      "role": "Apache2 リバースプロキシ、TLS、Web、SDR",
      "statusText": "エッジ",
      "summary": "全サブドメインの Let's Encrypt HTTPS、本サイトの Node 配信、CrowdSec 防御、香港航空 SDR の中継を担当します。",
      "why": "省電力な Raspberry Pi 5 一台で外部 HTTPS を一括処理し、他のマシンに公開ポートを増やさずに済みます。"
    },
    "games": {
      "name": "techybechy · ゲームサーバー & 統計",
      "role": "Minecraft SMP、ライブ統計、WebSocket",
      "statusText": "演算",
      "summary": "複数のプライベート Minecraft ワールドとライブ統計ダッシュボード、WebSocket ログ配信を動かしています。",
      "why": "Ryzen 7 5825U と 28 GB RAM で複数ワールドを快適に動かしつつ、更新前の自動バックアップも確保できます。"
    },
    "containers": {
      "name": "techybechy · チャット・Git・メディア",
      "role": "Matrix/Element、Gitea、Plex、Docker",
      "statusText": "コンテナ",
      "summary": "LiveKit 音声付き Matrix/Element、プライベート Gitea、Plex、ブラウザ版 code-server を Docker で運用しています。",
      "why": "アプリごとにコンテナを分けることでアップデートが予測しやすくなり、問題時もすぐ元に戻せます。"
    },
    "acloud": {
      "name": "acloud · NAS・メール・RAW 保管庫",
      "role": "Canon RAW アーカイブ、Mailcow、ローカル CDN",
      "statusText": "ストレージ",
      "summary": "Synology DS925+ NAS に Canon EOS R の RAW 写真とバックアップを保存し、Mailcow メールやローカル CDN も動かしています。",
      "why": "飛行機撮影は SD カードをすぐ埋めます。専用 NAS で RAW を安全に保管し、ミニ PC の負担も減らせます。"
    },
    "serveit": {
      "name": "serveit · Pi-hole & 暗号化 DNS",
      "role": "LAN 広告ブロック & DNS-over-HTTPS",
      "statusText": "DNS",
      "summary": "Pi-hole FTL で家全体の広告・トラッカーを遮断し、DNSCrypt-Proxy 経由の暗号化 DoH で名前解決します。",
      "why": "DNS 専用の Raspberry Pi 4 を置くことで、ミニ PC を再起動しても家中のネットが止まりません。"
    },
    "mesh": {
      "name": "Headscale VPN & SSH ログ",
      "role": "プライベート Tailscale メッシュ & 監視",
      "statusText": "メッシュ",
      "summary": "自前の Headscale で 4 台すべてをプライベートメッシュに接続し、SSH 越しに稼働状況を一覧監視します。",
      "why": "SSH や管理画面をインターネットに晒すことなく、外出先からも安全にアクセスできます。"
    }
  },
  "ko": {
    "server0": {
      "name": "server0 · 엣지 게이트웨이 & 웹",
      "role": "Apache2 리버스 프록시, TLS, 웹, SDR",
      "statusText": "엣지",
      "summary": "모든 서브도메인의 HTTPS, 이 웹사이트 호스팅, CrowdSec 방화벽, 홍콩 항공 SDR 중계를 담당합니다.",
      "why": "저전력 Raspberry Pi 5 한 대가 외부 HTTPS를 전담해 다른 머신에 포트를 열 필요가 없습니다."
    },
    "games": {
      "name": "techybechy · 게임 서버 & 통계",
      "role": "Minecraft SMP, 실시간 통계, WebSocket",
      "statusText": "연산",
      "summary": "프라이빗 마인크래프트 월드와 실시간 웹 통계, WebSocket 로그 스트림을 운영합니다.",
      "why": "Ryzen 7 5825U와 28GB 램으로 여러 월드를 매끄럽게 돌리며 업데이트 전 자동 백업도 수행합니다."
    },
    "containers": {
      "name": "techybechy · 채팅, Git & 미디어",
      "role": "Matrix/Element, Gitea, Plex, Docker",
      "statusText": "컨테이너",
      "summary": "LiveKit 음성이 포함된 Matrix/Element, 프라이빗 Gitea, Plex, 웹 code-server를 Docker로 실행합니다.",
      "why": "서비스마다 컨테이너로 분리해 업데이트가 예측 가능하고 문제가 생겨도 바로 되돌릴 수 있습니다."
    },
    "acloud": {
      "name": "acloud · NAS, 메일 & RAW 보관함",
      "role": "Canon RAW 아카이브, Mailcow, 로컬 CDN",
      "statusText": "스토리지",
      "summary": "Synology DS925+ NAS에 Canon EOS R RAW 사진과 백업을 저장하고 Mailcow 메일과 로컬 CDN을 돌립니다.",
      "why": "비행기 촬영은 SD 카드를 금방 채웁니다. 전용 NAS로 RAW 파일을 안전하게 지키고 디스크 부담을 덜어 줍니다."
    },
    "serveit": {
      "name": "serveit · Pi-hole & 암호화 DNS",
      "role": "LAN 광고 차단 & DNS-over-HTTPS",
      "statusText": "DNS",
      "summary": "Pi-hole FTL로 집 전체 광고와 트래커를 차단하고 DNSCrypt-Proxy로 암호화된 DoH 조회를 처리합니다.",
      "why": "DNS 전용 Raspberry Pi 4 덕분에 미니 PC를 재시작해도 집 인터넷은 빠르고 광고 없이 유지됩니다."
    },
    "mesh": {
      "name": "Headscale VPN & SSH 로그",
      "role": "프라이빗 Tailscale 메시 & 모니터링",
      "statusText": "메시",
      "summary": "자체 호스팅 Headscale로 4대를 프라이빗 메시로 묶고 SSH 대시보드로 서비스 상태를 한눈에 확인합니다.",
      "why": "SSH나 관리자 패널을 인터넷에 노출하지 않고 밖에서도 안전하게 원격 접속할 수 있습니다."
    }
  },
  "es": {
    "server0": {
      "name": "server0 · Puerta de enlace y Web",
      "role": "Proxy inverso Apache2, TLS, web y SDR",
      "statusText": "Borde",
      "summary": "Ejecuta Apache2 con HTTPS Let's Encrypt, aloja este sitio en Node, bloquea ataques con CrowdSec y retransmite mi SDR aéreo.",
      "why": "Una Raspberry Pi 5 de bajo consumo gestiona todo el HTTPS entrante sin abrir puertos extra en las demás máquinas."
    },
    "games": {
      "name": "techybechy · Servidores de juegos",
      "role": "Minecraft SMP, estadísticas y WebSockets",
      "statusText": "Cómputo",
      "summary": "Aloja mundos privados de Minecraft junto a paneles en vivo y logs WebSocket proxied por server0.",
      "why": "El Ryzen 7 5825U con 28 GB de RAM mueve varios mundos sin esfuerzo y hace copias automáticas antes de actualizar."
    },
    "containers": {
      "name": "techybechy · Chat, Git y Media",
      "role": "Matrix/Element, Gitea, Plex y Docker",
      "statusText": "Contenedores",
      "summary": "Corre Matrix/Element con voz LiveKit, repositorios Gitea privados, Plex y code-server en Docker.",
      "why": "Aislar cada servicio en un contenedor hace predecibles las actualizaciones y rápidos los rollbacks."
    },
    "acloud": {
      "name": "acloud · NAS, Correo y RAW",
      "role": "Archivo Canon RAW, Mailcow y CDN local",
      "statusText": "Almacenamiento",
      "summary": "Mi Synology DS925+ guarda archivos RAW de la Canon EOS R, backups, correo Mailcow + SOGo y CDN local.",
      "why": "El plane spotting llena tarjetas SD rápido; un NAS dedicado protege los RAW y descarga trabajo del Mini PC."
    },
    "serveit": {
      "name": "serveit · Pi-hole y DNS cifrado",
      "role": "Bloqueo de anuncios LAN y DoH",
      "statusText": "DNS",
      "summary": "Pi-hole FTL bloquea anuncios y rastreadores en toda la red con consultas cifradas vía DNSCrypt-Proxy.",
      "why": "Dedicar una Raspberry Pi 4 al DNS mantiene internet rápido incluso cuando reinicio contenedores."
    },
    "mesh": {
      "name": "Headscale VPN y Logs SSH",
      "role": "Malla privada Tailscale y panel en vivo",
      "statusText": "Malla",
      "summary": "Headscale une los cuatro nodos en una malla privada Tailscale y un panel verifica la salud por SSH.",
      "why": "Acceso remoto seguro sin exponer SSH ni paneles de administración a internet."
    }
  },
  "fr": {
    "server0": {
      "name": "server0 · Passerelle Edge & Web",
      "role": "Proxy inverse Apache2, TLS, site et SDR",
      "statusText": "Edge",
      "summary": "Gère HTTPS Let's Encrypt pour tous mes sous-domaines, héberge ce site, filtre avec CrowdSec et relaie mon flux SDR.",
      "why": "Un seul Raspberry Pi 5 gère tout le trafic HTTPS entrant sans exposer les autres machines."
    },
    "games": {
      "name": "techybechy · Serveurs de jeux",
      "role": "Minecraft SMP, stats live et WebSockets",
      "statusText": "Calcul",
      "summary": "Héberge des serveurs Minecraft privés avec tableaux de bord en direct et logs WebSocket.",
      "why": "Le Ryzen 7 5825U avec 28 Go de RAM fait tourner plusieurs mondes avec sauvegardes automatiques."
    },
    "containers": {
      "name": "techybechy · Chat, Git & Média",
      "role": "Matrix/Element, Gitea, Plex et Docker",
      "statusText": "Conteneurs",
      "summary": "Matrix/Element avec voix LiveKit, Gitea privé, Plex et code-server sous Docker.",
      "why": "Chaque app dans son conteneur rend les mises à jour prévisibles et les retours arrière immédiats."
    },
    "acloud": {
      "name": "acloud · NAS, Mail & Coffre RAW",
      "role": "Archive Canon RAW, Mailcow et CDN local",
      "statusText": "Stockage",
      "summary": "Mon Synology DS925+ stocke les RAW Canon EOS R, les sauvegardes, Mailcow + SOGo et mon CDN local.",
      "why": "Le spotting remplit vite les cartes SD ; un NAS dédié sécurise les RAW."
    },
    "serveit": {
      "name": "serveit · Pi-hole & DNS chiffré",
      "role": "Blocage pub LAN et DNS-over-HTTPS",
      "statusText": "DNS",
      "summary": "Pi-hole FTL bloque pubs et traceurs sur tout le réseau avec résolution chiffrée DNSCrypt-Proxy.",
      "why": "Un Pi 4 dédié au DNS garde Internet rapide même quand je redémarre le Mini PC."
    },
    "mesh": {
      "name": "Headscale VPN & Logs SSH",
      "role": "Réseau maillé Tailscale & tableau de bord",
      "statusText": "Mesh",
      "summary": "Headscale relie les 4 machines dans un réseau privé Tailscale avec suivi de santé SSH.",
      "why": "Accès distant sécurisé sans jamais ouvrir SSH ni les panneaux d'admin sur Internet."
    }
  },
  "de": {
    "server0": {
      "name": "server0 · Edge-Gateway & Web",
      "role": "Apache2 Reverse Proxy, TLS, Website & SDR",
      "statusText": "Edge",
      "summary": "Führt Apache2 mit Let's Encrypt HTTPS aus, hostet diese Seite, blockt Angriffe mit CrowdSec und streamt mein Flugfunk-SDR.",
      "why": "Ein sparsamer Raspberry Pi 5 übernimmt sämtliches eingehendes HTTPS, sodass andere Rechner keine offenen Ports brauchen."
    },
    "games": {
      "name": "techybechy · Gameserver & Stats",
      "role": "Minecraft SMPs, Live-Stats & WebSockets",
      "statusText": "Compute",
      "summary": "Hostet private Minecraft-Welten samt Live-Statistiken und WebSocket-Logs über server0.",
      "why": "Ryzen 7 5825U und 28 GB RAM schaffen mehrere Welten flüssig inklusive automatischer Backups."
    },
    "containers": {
      "name": "techybechy · Chat, Git & Medien",
      "role": "Matrix/Element, Gitea, Plex & Docker",
      "statusText": "Container",
      "summary": "Matrix/Element mit LiveKit-Voice, privates Gitea, Plex und code-server in Docker-Containern.",
      "why": "Eigene Container pro Dienst machen Updates planbar und Rollbacks blitzschnell."
    },
    "acloud": {
      "name": "acloud · NAS, Mail & RAW-Tresor",
      "role": "Canon RAW-Archiv, Mailcow & lokales CDN",
      "statusText": "Speicher",
      "summary": "Mein Synology DS925+ speichert Canon RAW-Fotos, Backups, Mailcow + SOGo und mein lokales CDN.",
      "why": "Planespotting füllt SD-Karten schnell – ein eigenes NAS schützt die RAWs."
    },
    "serveit": {
      "name": "serveit · Pi-hole & verschlüsseltes DNS",
      "role": "LAN-Werbeblocker & DNS-over-HTTPS",
      "statusText": "DNS",
      "summary": "Pi-hole FTL blockt Werbung und Tracker im ganzen Netz mit verschlüsseltem DoH über DNSCrypt-Proxy.",
      "why": "Ein eigener Pi 4 fürs DNS hält das Heimnetz schnell, selbst wenn ich Container neu starte."
    },
    "mesh": {
      "name": "Headscale VPN & SSH-Logs",
      "role": "Privates Tailscale-Mesh & Dashboard",
      "statusText": "Mesh",
      "summary": "Headscale verbindet alle vier Rechner im privaten Tailscale-Netz, ergänzt durch ein SSH-Statusdashboard.",
      "why": "Sicherer Fernzugriff ganz ohne offene SSH- oder Admin-Ports im Internet."
    }
  }
};
