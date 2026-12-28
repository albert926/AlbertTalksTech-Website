import type { Locale } from "../locales";

export const BUILDS_I18N: Partial<Record<Locale, { obsessions: Record<string, { label: string; text: string }[]>; bench: Record<string, { title: string; copy: string; tags?: string[]; specs?: string[] }> }>> = {
  "zh-Hant": {
    "obsessions": {
      "now": [
        {
          "label": "航空攝影",
          "text": "練習金色時刻起飛追焦，並把黃昏進場拍得更乾淨。"
        },
        {
          "label": "家庭伺服器",
          "text": "用 Git 整理好 Docker Compose 設定檔並定期測試本地備份。"
        },
        {
          "label": "3D 與 CAD",
          "text": "設計少支撐、列印更乾淨的卡扣式支架。"
        }
      ],
      "next": [
        {
          "label": "ADS-B",
          "text": "自己架一台 ADS-B 接收器來記錄頭頂飛過的班機。"
        },
        {
          "label": "硬體",
          "text": "設計一塊帶 USB-C 供電的小巧 ESP32 感測器電路板。"
        },
        {
          "label": "YouTube",
          "text": "拍更精簡的製作紀錄片，展示哪裡做壞了以及怎麼修好。"
        }
      ]
    },
    "bench": {
      "functional": {
        "title": "日常實用零件",
        "copy": "整線梳、桌面線夾、腳架墊片與替換卡扣。多數零件一兩小時就能印完，比市售通用件更貼合我的書桌。",
        "tags": [
          "公差測試",
          "倒角設計",
          "PETG / PLA"
        ]
      },
      "camera": {
        "title": "相機與拍機配件",
        "copy": "鏡頭蓋扣、快拆轉接座與遮光罩保護件，專為塞進拍機背包跑外拍而設計。",
        "tags": [
          "輕量化",
          "實戰測試",
          "快速拆裝"
        ]
      },
      "rack": {
        "title": "樹莓派與迷你主機支架",
        "copy": "自訂托盤、立架與散熱風道，讓樹莓派、迷你電腦和 SSD 整齊排在桌上不再打結。",
        "tags": [
          "散熱開孔",
          "理線槽",
          "模組化"
        ]
      },
      "esp32": {
        "title": "ESP32 與微控制器",
        "copy": "連上家裡區域網路的 Wi-Fi 小板，用來做房間感測器、桌燈控制與快速實驗。",
        "specs": [
          "GPIO / I2C / SPI",
          "USB-C 供電",
          "MQTT 回報"
        ]
      },
      "pcb": {
        "title": "自製 PCB 電路板",
        "copy": "把雜亂的麵包板杜邦線整理成精巧電路板，直接裝進 3D 列印外殼裡。",
        "specs": [
          "電路原理圖",
          "整齊走線",
          "雙層板"
        ]
      },
      "solder": {
        "title": "焊接與外殼組裝",
        "copy": "在 CAD 裡精準對齊按鍵、接口與 LED，讓焊好的板子一兩次試印就能完美合上。",
        "specs": [
          "插件 + SMD",
          "熱熔螺母",
          "桌上電源"
        ]
      }
    }
  },
  "zh-Hans": {
    "obsessions": {
      "now": [
        {
          "label": "航空摄影",
          "text": "练习金色时刻起飞追焦，并把黄昏进近拍得更干净。"
        },
        {
          "label": "家庭服务器",
          "text": "用 Git 整理好 Docker Compose 配置并定期测试本地备份。"
        },
        {
          "label": "3D 与 CAD",
          "text": "设计少支撑、打印更干净的卡扣式支架。"
        }
      ],
      "next": [
        {
          "label": "ADS-B",
          "text": "自己搭一台 ADS-B 接收器来记录头顶飞过的航班。"
        },
        {
          "label": "硬件",
          "text": "设计一块带 USB-C 供电的小巧 ESP32 传感器电路板。"
        },
        {
          "label": "YouTube",
          "text": "拍更精简的制作记录短片，展示哪里做坏了以及怎么修好。"
        }
      ]
    },
    "bench": {
      "functional": {
        "title": "日常实用零件",
        "copy": "理线梳、桌面线夹、脚架垫片和替换卡扣。多数零件一两小时就能印完，比市售通用件更贴合我的书桌。",
        "tags": [
          "公差测试",
          "倒角设计",
          "PETG / PLA"
        ]
      },
      "camera": {
        "title": "相机与拍机配件",
        "copy": "镜头盖扣、快拆转接座和遮光罩保护件，专为塞进拍机背包跑外拍而设计。",
        "tags": [
          "轻量化",
          "实战测试",
          "快速拆装"
        ]
      },
      "rack": {
        "title": "树莓派与迷你主机支架",
        "copy": "自定义托盘、立架与散热风道，让树莓派、迷你电脑和 SSD 整齐排在桌上不再打结。",
        "tags": [
          "散热开孔",
          "理线槽",
          "模块化"
        ]
      },
      "esp32": {
        "title": "ESP32 与微控制器",
        "copy": "连上家里局域网的 Wi-Fi 小板，用来做房间传感器、桌灯控制和快速实验。",
        "specs": [
          "GPIO / I2C / SPI",
          "USB-C 供电",
          "MQTT 上报"
        ]
      },
      "pcb": {
        "title": "自制 PCB 电路板",
        "copy": "把杂乱的面包板杜邦线整理成精巧电路板，直接装进 3D 打印外壳里。",
        "specs": [
          "电路原理图",
          "整齐走线",
          "双层板"
        ]
      },
      "solder": {
        "title": "焊接与外壳组装",
        "copy": "在 CAD 里精准对齐按键、接口和 LED，让焊好的板子一两次试印就能完美合上。",
        "specs": [
          "插件 + SMD",
          "热熔螺母",
          "桌面电源"
        ]
      }
    }
  },
  "ja": {
    "obsessions": {
      "now": [
        {
          "label": "航空写真",
          "text": "ゴールデンアワーの離陸流し撮りと夕暮れ着陸の精度向上。"
        },
        {
          "label": "ホームラボ",
          "text": "Docker Compose を Git で整理し、ローカルバックアップを検証中。"
        },
        {
          "label": "3D & CAD",
          "text": "サポート材を減らして綺麗に印刷できるスナップ式マウントの設計。"
        }
      ],
      "next": [
        {
          "label": "ADS-B",
          "text": "上空を飛ぶ飛行機を記録する自作 ADS-B 受信機の構築。"
        },
        {
          "label": "ハードウェア",
          "text": "USB-C 給電の小型 ESP32 センサー基板の設計。"
        },
        {
          "label": "YouTube",
          "text": "失敗と修正の過程をまとめた短い制作ログ動画の投稿。"
        }
      ]
    },
    "bench": {
      "functional": {
        "title": "日常の実用パーツ",
        "copy": "ケーブルコーム、デスククリップ、三脚スペーサーなど。1〜2時間で印刷でき、自分の机にぴったり合います。",
        "tags": [
          "公差テスト",
          "面取り",
          "PETG / PLA"
        ]
      },
      "camera": {
        "title": "カメラ・撮影マウント",
        "copy": "レンズキャップホルダーやクイックリリース用アダプターなど、撮影バッグに入れても壊れにくい実用パーツ。",
        "tags": [
          "軽量",
          "実地テスト済",
          "着脱簡単"
        ]
      },
      "rack": {
        "title": "Pi & ミニ PC マウント",
        "copy": "Raspberry Pi やミニ PC、SSD をデスク上で綺麗に並べるための通気孔付きトレイとスタンド。",
        "tags": [
          "通気設計",
          "配線スリット",
          "モジュール式"
        ]
      },
      "esp32": {
        "title": "ESP32 とマイコン",
        "copy": "部屋のセンサーやデスクライト制御のために自宅ネットワークへ繋ぐ小型 Wi-Fi ボード。",
        "specs": [
          "GPIO / I2C / SPI",
          "USB-C 給電",
          "MQTT 連携"
        ]
      },
      "pcb": {
        "title": "カスタム PCB 設計",
        "copy": "ブレッドボードの配線を 3D プリントケースに収まる小型基板へ落とし込みます。",
        "specs": [
          "回路図",
          "綺麗な配線",
          "2層基板"
        ]
      },
      "solder": {
        "title": "はんだ付けとケース",
        "copy": "CAD でボタンや端子位置を正確に合わせ、1〜2回の試作でぴったり収まるように作ります。",
        "specs": [
          "スルーホール + SMD",
          "インサートナット",
          "安定化電源"
        ]
      }
    }
  },
  "ko": {
    "obsessions": {
      "now": [
        {
          "label": "항공 사진",
          "text": "골든아워 이륙 패닝샷과 깔끔한 황혼 착륙 촬영 연습."
        },
        {
          "label": "홈랩",
          "text": "Docker Compose 설정을 Git으로 정리하고 로컬 백업 테스트 중."
        },
        {
          "label": "3D & CAD",
          "text": "서포트 없이 깔끔하게 출력되는 스냅핏 브래킷 설계."
        }
      ],
      "next": [
        {
          "label": "ADS-B",
          "text": "머리 위를 지나는 항공기를 기록하는 ADS-B 수신기 제작."
        },
        {
          "label": "하드웨어",
          "text": "USB-C 전원의 소형 ESP32 센서 보드 라우팅."
        },
        {
          "label": "YouTube",
          "text": "무엇이 망가졌고 어떻게 고쳤는지 보여 주는 짧은 제작기."
        }
      ]
    },
    "bench": {
      "functional": {
        "title": "일상용 실용 부품",
        "copy": "케이블 정리 빗, 책상 클립, 삼각대 스페이서 등 1~2시간이면 출력되어 내 책상에 딱 맞습니다.",
        "tags": [
          "공차 테스트",
          "모따기",
          "PETG / PLA"
        ]
      },
      "camera": {
        "title": "카메라 & 스포팅 마운트",
        "copy": "렌즈캡 홀더, 퀵릴리즈 어댑터, 후드 보호대 등 촬영 가방에 넣고 다녀도 튼튼한 부품들.",
        "tags": [
          "초경량",
          "현장 검증",
          "빠른 장착"
        ]
      },
      "rack": {
        "title": "Pi & 미니 PC 마운트",
        "copy": "라즈베리 파이, 미니 PC, SSD를 케이블 엉킴 없이 깔끔하게 올려두는 통풍 트레이와 스탠드.",
        "tags": [
          "통풍 슬롯",
          "케이블 정리",
          "모듈형"
        ]
      },
      "esp32": {
        "title": "ESP32 & 마이크로컨트롤러",
        "copy": "방 센서, 데스크 조명, 빠른 테스트를 위해 로컬 네트워크에 연결하는 소형 Wi-Fi 보드.",
        "specs": [
          "GPIO / I2C / SPI",
          "USB-C 전원",
          "MQTT 연동"
        ]
      },
      "pcb": {
        "title": "커스텀 PCB 레이아웃",
        "copy": "복잡한 브레드보드 배선을 3D 프린팅 케이스에 딱 맞는 소형 기판으로 옮깁니다.",
        "specs": [
          "회로도",
          "깔끔한 배선",
          "2층 기판"
        ]
      },
      "solder": {
        "title": "납땜 & 인클로저",
        "copy": "CAD에서 버튼·포트·LED 위치를 정확히 맞춰 1~2번 테스트 출력 만에 딱 맞게 조립합니다.",
        "specs": [
          "스루홀 + SMD",
          "열삽입 인서트",
          "벤치 전원"
        ]
      }
    }
  },
  "es": {
    "obsessions": {
      "now": [
        {
          "label": "Aviación",
          "text": "Practicar barridos al atardecer y llegadas limpias en hora azul."
        },
        {
          "label": "Homelab",
          "text": "Mantener Docker Compose ordenado en Git y probar copias locales."
        },
        {
          "label": "3D y CAD",
          "text": "Diseñar soportes a presión que se impriman limpios con menos soportes."
        }
      ],
      "next": [
        {
          "label": "ADS-B",
          "text": "Montar un receptor ADS-B para registrar los aviones que pasan arriba."
        },
        {
          "label": "Hardware",
          "text": "Diseñar una placa compacta ESP32 con alimentación USB-C."
        },
        {
          "label": "YouTube",
          "text": "Subir diarios de construcción cortos mostrando qué falló y cómo lo arreglé."
        }
      ]
    },
    "bench": {
      "functional": {
        "title": "Piezas funcionales diarias",
        "copy": "Peines de cables, clips de escritorio, espaciadores y pestañas de repuesto que encajan perfecto en mi mesa.",
        "tags": [
          "Tolerancias",
          "Chaflanes",
          "PETG / PLA"
        ]
      },
      "camera": {
        "title": "Soportes de cámara y spotting",
        "copy": "Portatapas de objetivo, adaptadores rápidos y protectores hechos para aguantar en la mochila.",
        "tags": [
          "Ligero",
          "Probado",
          "Ajuste rápido"
        ]
      },
      "rack": {
        "title": "Soportes para Pi y Mini-PC",
        "copy": "Bandejas, bases y rejillas de ventilación para tener mis Raspberry Pi, mini PC y SSD ordenados.",
        "tags": [
          "Ventilación",
          "Guía cables",
          "Modular"
        ]
      },
      "esp32": {
        "title": "ESP32 y microcontroladores",
        "copy": "Placas Wi-Fi pequeñas para sensores de habitación, luces de escritorio y pruebas en red local.",
        "specs": [
          "GPIO / I2C / SPI",
          "USB-C",
          "MQTT"
        ]
      },
      "pcb": {
        "title": "Diseños de PCB propios",
        "copy": "Pasar cables sueltos de protoboard a placas compactas dentro de una carcasa impresa en 3D.",
        "specs": [
          "Esquemáticos",
          "Ruteo limpio",
          "2 capas"
        ]
      },
      "solder": {
        "title": "Soldadura y carcasas",
        "copy": "Alinear botones, puertos y LEDs en CAD para que la placa encaje al primer o segundo prototipo.",
        "specs": [
          "THT + SMD",
          "Insertos térmicos",
          "Fuente de banco"
        ]
      }
    }
  },
  "fr": {
    "obsessions": {
      "now": [
        {
          "label": "Aviation",
          "text": "Perfectionner les filés au coucher du soleil et les arrivées propres."
        },
        {
          "label": "Homelab",
          "text": "Garder mes Docker Compose propres dans Git et tester les sauvegardes."
        },
        {
          "label": "3D & CAO",
          "text": "Concevoir des supports clipsables imprimables sans trop de supports."
        }
      ],
      "next": [
        {
          "label": "ADS-B",
          "text": "Monter un récepteur ADS-B pour suivre les avions au-dessus de chez moi."
        },
        {
          "label": "Matériel",
          "text": "Router une carte capteur ESP32 compacte alimentée en USB-C."
        },
        {
          "label": "YouTube",
          "text": "Publier des journaux de projets courts montrant les ratés et corrections."
        }
      ]
    },
    "bench": {
      "functional": {
        "title": "Pièces fonctionnelles",
        "copy": "Peignes à câbles, clips, entretoises et pièces de rechange imprimées en une ou deux heures.",
        "tags": [
          "Tolérances",
          "Chanfreins",
          "PETG / PLA"
        ]
      },
      "camera": {
        "title": "Supports photo & spotting",
        "copy": "Porte-bouchons, adaptateurs rapides et protections conçus pour survivre dans un sac photo.",
        "tags": [
          "Léger",
          "Testé",
          "Rapide"
        ]
      },
      "rack": {
        "title": "Supports Pi & Mini-PC",
        "copy": "Plateaux et grilles d'aération sur mesure pour ranger Raspberry Pi, mini PC et SSD sans fouillis.",
        "tags": [
          "Aération",
          "Passage câbles",
          "Modulaire"
        ]
      },
      "esp32": {
        "title": "ESP32 et microcontrôleurs",
        "copy": "Petites cartes Wi-Fi pour capteurs, éclairages de bureau et prototypes sur réseau local.",
        "specs": [
          "GPIO / I2C / SPI",
          "USB-C",
          "MQTT"
        ]
      },
      "pcb": {
        "title": "PCB sur mesure",
        "copy": "Transformer des montages breadboard en cartes compactes logées dans un boîtier 3D.",
        "specs": [
          "Schémas",
          "Routage propre",
          "2 couches"
        ]
      },
      "solder": {
        "title": "Soudure et boîtiers",
        "copy": "Aligner boutons, ports et LED en CAO pour un emboîtement impeccable dès les premiers essais.",
        "specs": [
          "Traversant + CMS",
          "Inserts filetés",
          "Alim labo"
        ]
      }
    }
  },
  "de": {
    "obsessions": {
      "now": [
        {
          "label": "Luftfahrt",
          "text": "Mitzieher bei goldenen Starts und saubere Dämmerungsanflüge üben."
        },
        {
          "label": "Homelab",
          "text": "Docker Compose sauber in Git halten und lokale Backups testen."
        },
        {
          "label": "3D & CAD",
          "text": "Schnapp-Halterungen entwerfen, die mit wenig Stützstruktur sauber drucken."
        }
      ],
      "next": [
        {
          "label": "ADS-B",
          "text": "Einen ADS-B-Empfänger bauen, um Überflüge zu loggen."
        },
        {
          "label": "Hardware",
          "text": "Eine kompakte ESP32-Sensorplatine mit USB-C routen."
        },
        {
          "label": "YouTube",
          "text": "Kürzere Build-Logs drehen, die Fehler und Lösungen zeigen."
        }
      ]
    },
    "bench": {
      "functional": {
        "title": "Nützliche Alltagsteile",
        "copy": "Kabelkämme, Tischclips, Stativ-Spacer und Ersatzteile, die in 1–2 Stunden drucken und perfekt passen.",
        "tags": [
          "Toleranzen",
          "Fasen",
          "PETG / PLA"
        ]
      },
      "camera": {
        "title": "Kamera- & Spotting-Halter",
        "copy": "Objektivdeckel-Halter, Schnellwechsel-Adapter und Schutzteile für den Fotorucksack.",
        "tags": [
          "Leicht",
          "Praxiserprobt",
          "Schnell"
        ]
      },
      "rack": {
        "title": "Pi- & Mini-PC-Halterungen",
        "copy": "Eigene Trays, Ständer und Lüftungsschlitze für Raspberry Pis, Mini-PC und SSDs ohne Kabelsalat.",
        "tags": [
          "Airflow",
          "Kabelführung",
          "Modular"
        ]
      },
      "esp32": {
        "title": "ESP32 & Mikrocontroller",
        "copy": "Kleine WLAN-Boards für Raumsensoren, Schreibtischlicht und schnelle Tests im Heimnetz.",
        "specs": [
          "GPIO / I2C / SPI",
          "USB-C",
          "MQTT"
        ]
      },
      "pcb": {
        "title": "Eigene PCB-Layouts",
        "copy": "Lose Breadboard-Kabel in kompakte Platinen für 3D-gedruckte Gehäuse verwandeln.",
        "specs": [
          "Schaltpläne",
          "Sauberes Routing",
          "2-Lagen"
        ]
      },
      "solder": {
        "title": "Löten & Gehäuse",
        "copy": "Taster, Buchsen und LEDs im CAD exakt ausrichten, damit die Platine sofort passt.",
        "specs": [
          "THT + SMD",
          "Einschmelzmuttern",
          "Labornetzteil"
        ]
      }
    }
  }
};
