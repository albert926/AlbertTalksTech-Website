import type { Locale } from "../locales";

export const QA_I18N: Partial<Record<Locale, Record<string, { question?: string; answer?: string }>>> = {
  "zh-Hant": {
    "q-age": {
      "question": "你真的只有 13 歲而且這些都是你自己做的嗎？",
      "answer": "對。我喜歡把東西拆開研究、讀官方文件，然後一版一版慢慢改進。大部分成果都是靠不斷試錯累積出來的。"
    },
    "q-shop": {
      "question": "你這裡有賣攝影印刷品或 PCB 嗎？",
      "answer": "沒有。這個網站只分享我的航空攝影作品、家庭伺服器架構、製作筆記，以及一個發問表單。"
    },
    "q-plane-fav": {
      "question": "對你來說怎樣才算一張好的拍飛機作品？",
      "answer": "好光線勝過稀有塗裝。金色時刻起飛、藍調時刻的進場燈光，以及翼尖凝結水氣是我的最愛。"
    },
    "q-spotting-tips": {
      "question": "新手拍客機有什麼建議嗎？",
      "answer": "一開始用高速快門確保機身銳利，熟練後拍螺旋槳機再放慢快門。出門前先查風向，才知道哪條跑道正在起降。"
    },
    "q-homelab-start": {
      "question": "預算不多該怎麼開始玩家庭伺服器？",
      "answer": "拿一台舊筆電或便宜的二手迷你電腦，裝上 Linux，先跑一個你真正會用到的 Docker 應用。不需要在房間放吵死人的機櫃。"
    },
    "q-homelab-security": {
      "question": "你會把家裡的伺服器直接暴露在公網嗎？",
      "answer": "不會。所有服務以本地優先，出門時透過私人 VPN 連回家。做好備份、關緊路由器連接埠，比亂開端口安全多了。"
    },
    "q-3d-cad": {
      "question": "你最常 3D 列印什麼東西？",
      "answer": "實用的小零件，像是樹莓派和迷你電腦支架、理線夾、感測器外殼和相機桌面架。用卡尺多量一次能省下很多耗材。"
    },
    "q-collab": {
      "question": "我可以問你關於器材、程式碼或專案點子的問題嗎？",
      "answer": "當然可以！用旁邊的表單、寄信到 albert@alberttalkstech.com、在 Instagram 私訊 @AlbertTalksTech，或去 GitHub 看 albert926。請不要填地址或密碼等隱私資料。"
    }
  },
  "zh-Hans": {
    "q-age": {
      "question": "你真的只有 13 岁而且这些都是你自己做的吗？",
      "answer": "是的。我喜欢把东西拆开研究、读官方文档，然后一版一版慢慢改进。大部分成果都是靠不断试错积累出来的。"
    },
    "q-shop": {
      "question": "你这里卖摄影印刷品或 PCB 吗？",
      "answer": "不卖。这个网站只分享我的航空摄影作品、家庭服务器架构、制作笔记，以及一个提问表单。"
    },
    "q-plane-fav": {
      "question": "对你来说怎样才算一张好的拍飞机作品？",
      "answer": "好光线胜过稀有涂装。金色时刻起飞、蓝调时刻的进近灯光，以及翼尖凝结水汽是我的最爱。"
    },
    "q-spotting-tips": {
      "question": "新手拍客机有什么建议吗？",
      "answer": "一开始用高速快门保证机身锐利，熟练后拍螺旋桨机再放慢快门。出门前先查风向，才知道哪条跑道正在起降。"
    },
    "q-homelab-start": {
      "question": "预算不多该怎么开始玩家庭服务器？",
      "answer": "拿一台旧笔记本或便宜的二手迷你电脑，装上 Linux，先跑一个你真正会用到的 Docker 应用。不需要在卧室放吵闹的机柜。"
    },
    "q-homelab-security": {
      "question": "你会把家里的服务器直接暴露在公网吗？",
      "answer": "不会。所有服务以本地优先，出门时通过私人 VPN 连回家。做好备份、关紧路由器端口，比乱开端口安全多了。"
    },
    "q-3d-cad": {
      "question": "你最常 3D 打印什么东西？",
      "answer": "实用的小零件，比如树莓派和迷你主机支架、理线夹、传感器外壳和相机桌面架。用卡尺多量一次能省下不少耗材。"
    },
    "q-collab": {
      "question": "我可以问你关于器材、代码或项目点子的问题吗？",
      "answer": "当然可以！用旁边的表单、发邮件到 albert@alberttalkstech.com、在 Instagram 私信 @AlbertTalksTech，或者去 GitHub 看 albert926。请不要填写地址或密码等隐私信息。"
    }
  },
  "ja": {
    "q-age": {
      "question": "本当に 13 歳でこれを全部作っているのですか？",
      "answer": "はい。分解したりドキュメントを読んだりしながら少しずつ改良するのが好きです。ほとんど試行錯誤の積み重ねです。"
    },
    "q-shop": {
      "question": "写真のプリントや PCB は販売していますか？",
      "answer": "いいえ。このサイトは写真・ホームラボ・制作メモの共有と質問フォームだけです。"
    },
    "q-plane-fav": {
      "question": "良い飛行機写真とはどんなものだと思いますか？",
      "answer": "珍しい塗装より良い光です。夕日の離陸、ブルーアワーの進入灯、翼端のベイパーが特に好きです。"
    },
    "q-spotting-tips": {
      "question": "飛行機撮影の初心者向けアドバイスはありますか？",
      "answer": "まずは速いシャッタースピードでジェット機を止め、慣れたらプロペラ機で遅くしてみましょう。出かける前に風向きを確認するのも大事です。"
    },
    "q-homelab-start": {
      "question": "低予算でホームラボを始めるには？",
      "answer": "古いノート PC や安い中古ミニ PC に Linux を入れ、自分が本当に使いたい Docker アプリを 1 つ動かすだけで十分です。"
    },
    "q-homelab-security": {
      "question": "自宅サーバーをインターネットに直接公開していますか？",
      "answer": "いいえ。基本はローカル優先で、外出時はプライベート VPN で繋ぎます。バックアップと閉じたルーターが一番安全です。"
    },
    "q-3d-cad": {
      "question": "一番よく 3D プリントするものは何ですか？",
      "answer": "Pi やミニ PC のマウント、ケーブルクリップ、センサーケース、カメラ用パーツなど実用的な小物です。ノギスで2回測ると失敗が減ります。"
    },
    "q-collab": {
      "question": "機材やコード、プロジェクトの相談をしてもいいですか？",
      "answer": "もちろんです。横のフォーム、albert@alberttalkstech.com、Instagram の @AlbertTalksTech、GitHub の albert926 からどうぞ。個人情報は書かないでください。"
    }
  },
  "ko": {
    "q-age": {
      "question": "정말 13살인데 이걸 전부 직접 만든 건가요?",
      "answer": "네. 분해해 보고 문서를 읽으며 조금씩 개선하는 걸 좋아합니다. 대부분 시행착오 덕분이에요."
    },
    "q-shop": {
      "question": "사진 인화물이나 PCB를 판매하나요?",
      "answer": "아니요. 이 사이트는 항공 사진, 홈랩 구성, 제작 노트와 질문 폼만 공유합니다."
    },
    "q-plane-fav": {
      "question": "좋은 비행기 사진의 기준은 무엇인가요?",
      "answer": "희귀 도장보다 좋은 빛이 우선입니다. 골든아워 이륙, 블루아워 착륙등, 날개 끝 수증기를 가장 좋아합니다."
    },
    "q-spotting-tips": {
      "question": "비행기 촬영 입문 팁이 있나요?",
      "answer": "처음엔 빠른 셔터로 제트기를 선명하게 찍고, 익숙해지면 프로펠러기에서 속도를 낮춰 보세요. 나가기 전에 풍향부터 확인하세요."
    },
    "q-homelab-start": {
      "question": "적은 예산으로 홈랩을 시작하려면 어떻게 하나요?",
      "answer": "오래된 노트북이나 저렴한 중고 미니 PC에 Linux를 깔고 실제로 쓰고 싶은 Docker 앱 하나부터 돌려 보세요."
    },
    "q-homelab-security": {
      "question": "집 서버를 인터넷에 직접 열어 두나요?",
      "answer": "아니요. 로컬 우선으로 두고 밖에서는 프라이빗 VPN으로 접속합니다. 백업과 닫힌 공유기가 가장 안전합니다."
    },
    "q-3d-cad": {
      "question": "가장 자주 3D 프린팅하는 것은 무엇인가요?",
      "answer": "Pi·미니 PC 마운트, 케이블 클립, 센서 케이스, 카메라 부품 같은 실용적인 소품입니다. 캘리퍼스로 두 번 재면 필라멘트를 아낍니다."
    },
    "q-collab": {
      "question": "장비, 코드, 프로젝트 아이디어에 대해 물어봐도 될까요?",
      "answer": "물론이죠! 옆의 폼이나 albert@alberttalkstech.com, 인스타그램 @AlbertTalksTech, GitHub albert926으로 편하게 연락하세요."
    }
  },
  "es": {
    "q-age": {
      "question": "¿De verdad tienes 13 años y construiste todo esto?",
      "answer": "Sí. Me gusta desmontar cosas, leer documentación y mejorar cada versión poco a poco. Casi todo sale de prueba y error."
    },
    "q-shop": {
      "question": "¿Vendes impresiones o PCBs aquí?",
      "answer": "No. Este sitio solo comparte mis fotos, mi homelab, notas de proyectos y un formulario para preguntas."
    },
    "q-plane-fav": {
      "question": "¿Qué hace buena una foto de aviones para ti?",
      "answer": "Una buena luz supera a una librea rara. Despegues en hora dorada, luces en hora azul y condensación en las alas."
    },
    "q-spotting-tips": {
      "question": "¿Consejos para empezar a fotografiar aviones?",
      "answer": "Empieza con obturación rápida para jets nítidos y bájala luego para hélices. Revisa el viento antes de salir para saber la pista activa."
    },
    "q-homelab-start": {
      "question": "¿Cómo empezar un homelab con poco presupuesto?",
      "answer": "Usa un portátil viejo o un mini PC barato de segunda mano, instala Linux y corre una sola app en Docker que realmente uses."
    },
    "q-homelab-security": {
      "question": "¿Expones tus servidores caseros a internet?",
      "answer": "No. Todo funciona en local primero y me conecto por VPN privada fuera de casa."
    },
    "q-3d-cad": {
      "question": "¿Qué imprimes en 3D más a menudo?",
      "answer": "Piezas útiles: soportes para Pi y mini PC, clips de cables, cajas de sensores y accesorios de cámara."
    },
    "q-collab": {
      "question": "¿Puedo preguntarte sobre equipo, código o ideas?",
      "answer": "Claro. Usa el formulario, escribe a albert@alberttalkstech.com, @AlbertTalksTech en Instagram o albert926 en GitHub."
    }
  },
  "fr": {
    "q-age": {
      "question": "Tu as vraiment 13 ans et tu construis tout ça ?",
      "answer": "Oui. J'aime démonter, lire la doc et améliorer chaque version petit à petit."
    },
    "q-shop": {
      "question": "Vends-tu des tirages ou des PCB ici ?",
      "answer": "Non. Ce site partage uniquement mes photos, mon homelab, mes notes et un formulaire."
    },
    "q-plane-fav": {
      "question": "Qu'est-ce qui fait une bonne photo d'avion ?",
      "answer": "La belle lumière bat les livrées rares : décollages dorés, heure bleue et condensation."
    },
    "q-spotting-tips": {
      "question": "Des conseils pour débuter le plane spotting ?",
      "answer": "Commencez avec une vitesse rapide pour les jets, puis ralentissez pour les hélices. Vérifiez le vent avant de partir."
    },
    "q-homelab-start": {
      "question": "Comment débuter un homelab à petit budget ?",
      "answer": "Un vieux PC portable ou un mini PC d'occasion, Linux, et une seule app Docker utile."
    },
    "q-homelab-security": {
      "question": "Exposes-tu tes serveurs directement sur Internet ?",
      "answer": "Non. Tout reste local d'abord, avec un VPN privé à distance."
    },
    "q-3d-cad": {
      "question": "Qu'imprimes-tu le plus souvent en 3D ?",
      "answer": "Des pièces utiles : supports Pi/PC, clips de câbles, boîtiers de capteurs et accessoires photo."
    },
    "q-collab": {
      "question": "Puis-je poser une question sur ton matériel ou ton code ?",
      "answer": "Bien sûr ! Utilisez le formulaire, albert@alberttalkstech.com, @AlbertTalksTech sur Instagram ou albert926 sur GitHub."
    }
  },
  "de": {
    "q-age": {
      "question": "Bist du wirklich 13 und baust das alles selbst?",
      "answer": "Ja. Ich zerlege gern Dinge, lese Dokus und verbessere jede Version Stück für Stück."
    },
    "q-shop": {
      "question": "Verkaufst du hier Prints oder PCBs?",
      "answer": "Nein. Diese Seite teilt nur meine Fotos, mein Homelab, Projektnotizen und das Frageformular."
    },
    "q-plane-fav": {
      "question": "Was macht für dich ein gutes Flugzeugfoto aus?",
      "answer": "Gutes Licht schlägt seltene Lackierungen: Starts im Abendlicht, blaue Stunde und Kondensation."
    },
    "q-spotting-tips": {
      "question": "Tipps für Einsteiger beim Planespotting?",
      "answer": "Starte mit kurzer Belichtungszeit für scharfe Jets und prüfe vorher den Wind für die aktive Bahn."
    },
    "q-homelab-start": {
      "question": "Wie startet man ein günstiges Homelab?",
      "answer": "Ein alter Laptop oder gebrauchter Mini-PC, Linux drauf und eine Docker-App, die du wirklich nutzt."
    },
    "q-homelab-security": {
      "question": "Stellst du deine Heimserver direkt ins Internet?",
      "answer": "Nein. Alles läuft lokal zuerst, von unterwegs verbinde ich mich per privatem VPN."
    },
    "q-3d-cad": {
      "question": "Was druckst du am häufigsten in 3D?",
      "answer": "Kleine nützliche Teile wie Pi-Halterungen, Kabelclips, Sensorgehäuse und Kamerazubehör."
    },
    "q-collab": {
      "question": "Kann ich dich zu Ausrüstung, Code oder Ideen fragen?",
      "answer": "Klar! Nutze das Formular, albert@alberttalkstech.com, @AlbertTalksTech auf Instagram oder albert926 auf GitHub."
    }
  }
};
