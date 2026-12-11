/* =========================================================================
   KateCademy 公開官網｜全站內容純資料設定檔
   ★ 日常維護只需要修改這個檔案！★
   想改文字、新增公開教具、換上正式 Google 表單或 LINE 官方帳號網址，
   通通在這裡修改即可，完全不用動 HTML 與 CSS。
   ========================================================================= */

const SITE_DATA = {
  // 1. 頁首主視覺文字（依目前頁面自動切換）
  hero: {
    home: {
      title: "KateCademy",
      subtitle: "SOCIAL & GEO STUDIO",
      tagline: "把地理與社會科，變成看得懂的世界"
    },
    tutoring: {
      title: "KateCademy",
      subtitle: "1-ON-1 TUTORING & COURSES",
      tagline: "不刷題、重理解的標準化地理模組與專屬陪伴"
    }
  },

  // 2. 品牌導覽列（告別工具箱分類，改為品牌官網架構）
  //    page: "home" 或 "tutoring"
  nav: [
    { zh: "課程特色", en: "FEATURES", page: "home", href: "#sec-highlights" },
    { zh: "學習方式", en: "METHOD", page: "home", href: "#sec-method" },
    { zh: "教學原則", en: "PHILOSOPHY", page: "home", href: "#sec-philosophy" },
    { zh: "家教課程", en: "TUTORING", page: "tutoring", href: "#sec-modules", isHighlight: true },
    { zh: "上課須知", en: "POLICY", page: "tutoring", href: "#tutoring-faq" }
  ],

  // 3. 首頁三欄蘇打色塊（三大品牌支柱）
  //    action 可填：
  //    - { type: "route", page: "tutoring", target: "#sec-modules" } -> 跳轉站內頁
  //    - { type: "link", url: "https://..." } -> 開啟外部或公開教具連結
  //    - { type: "coming" } -> 顯示「準備中」友善提示
  highlights: [
    {
      id: "col-modules",
      colorClass: "bg-yellow",
      tag: "結構化地理打底",
      title: "標準化模組",
      desc: "針對最易卡關的自然地理基礎\n清楚拆解時數與學習目標",
      items: [
        {
          title: "座標與地圖判讀系統",
          badge: "4 小時",
          action: { type: "route", page: "tutoring", target: "#sec-modules" }
        },
        {
          title: "全球與台灣氣候系統",
          badge: "12 小時",
          action: { type: "route", page: "tutoring", target: "#sec-modules" }
        },
        {
          title: "內外營力與地形系統",
          badge: "8 小時",
          action: { type: "route", page: "tutoring", target: "#sec-modules" }
        }
      ]
    },
    {
      id: "col-lab",
      colorClass: "bg-peach",
      tag: "公開互動與資源",
      title: "動手玩中學",
      desc: "把抽象成因與生活議題\n做成瀏覽器就能操作的體驗",
      items: [
        {
          title: "降雨實驗室（對流／地形／鋒面）",
          badge: "互動實驗",
          // 未來上架家教帳公開版後，把 type 改成 "link" 並填入 url 即可
          action: { type: "coming", message: "《降雨實驗室》公開版即將上架，敬請期待！" }
        },
        {
          title: "生活情境案例整理",
          badge: "準備中",
          isComing: true,
          action: { type: "coming" }
        },
        {
          title: "單元重點預習單",
          badge: "準備中",
          isComing: true,
          action: { type: "coming" }
        },
        {
          title: "常見迷思診斷",
          badge: "準備中",
          isComing: true,
          action: { type: "coming" }
        }
      ]
    },
    {
      id: "col-studio",
      colorClass: "bg-blue",
      tag: "1 對 1 線上工作室",
      title: "透明合作",
      desc: "尊重彼此節奏與生活界線\n把時間留給課堂的專注陪伴",
      items: [
        {
          title: "Google Meet 1 對 1 線上授課",
          badge: "了解流程",
          action: { type: "route", page: "tutoring", target: ".tutoring-steps-section" }
        },
        {
          title: "LINE 官方帳號｜固定時段解題",
          badge: "聯絡方式",
          action: { type: "route", page: "tutoring", target: "#tutoring-faq" }
        },
        {
          title: "請假、調課與預約規範",
          badge: "上課須知",
          action: { type: "route", page: "tutoring", target: "#tutoring-faq" }
        }
      ]
    }
  ],

  // 4. 首頁：我們怎麼學（三步驟）
  methodSteps: [
    {
      num: "01",
      color: "#7ecfa3",
      title: "拆解因果脈絡",
      desc: "先問「為什麼」再記「是什麼」，建立完整的空間與邏輯地圖。",
      icon: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
             <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
             <line x1="8" y1="7" x2="16" y2="7"></line>
             <line x1="8" y1="11" x2="14" y2="11"></line>`
    },
    {
      num: "02",
      color: "#e6c84f",
      title: "互動教具體驗",
      desc: "透過自製互動網頁實際拉動參數、模擬情境，把抽象概念變直覺。",
      icon: `<rect x="3" y="4" width="18" height="14" rx="2"></rect>
             <line x1="8" y1="21" x2="16" y2="21"></line>
             <line x1="12" y1="18" x2="12" y2="21"></line>
             <polyline points="9 11 11 13 15 9"></polyline>`
    },
    {
      num: "03",
      color: "#f09986",
      title: "生活情境檢核",
      desc: "把課本知識放回真實世界驗證，抓出盲點精準補強，不盲目刷題。",
      icon: `<circle cx="12" cy="12" r="9"></circle>
             <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
             <line x1="12" y1="17" x2="12.01" y2="17"></line>`
    }
  ],

  // 5. 首頁：KateCademy 的 4 個教學原則
  principles: [
    {
      num: "01.",
      heading: "拒絕盲目刷題，先建立系統",
      text: "社會與地理不是零碎記憶的堆疊。先把背後的因果機制講透，面對陌生素養題也能自己推演。"
    },
    {
      num: "02.",
      heading: "動手體驗，取代單向背誦",
      text: "把降雨成因與生活情境做成可操作的網頁互動小工具，親眼看見變化比畫十條螢光筆更深刻。"
    },
    {
      num: "03.",
      heading: "標準化模組，進度清楚透明",
      text: "每個地理主題都有明確的授課時數與檢核目標，開課前就能掌握完整的學習藍圖。"
    },
    {
      num: "04.",
      heading: "溫和而清楚的聯絡邊界",
      text: "統一透過諮詢表單與 LINE 官方帳號於固定時段溝通，把精力完整留給備課與課堂品質。"
    }
  ],

  // 6. 首頁底部虛線框
  homeCallout: {
    sub: "想幫孩子打通地理基礎、或尋找不靠死背的社會科 1 對 1 課程嗎？",
    main: "歡迎來看看標準化課程模組與預約方式！",
    buttonText: "✨ 前往家教課程與上課須知 →"
  },

  // ================= 第二頁：家教課程與上課須知專頁 =================
  tutoring: {
    kicker: "1 對 1 線上教學・不刷題、重理解",
    title: "地理標準化課程模組",
    lead: "針對最容易卡關的三大自然地理基礎設計，清楚拆解授課時數與學習目標。\n可單獨挑選弱項補強，也能串連成完整的打底課程。",

    // 三大地理模組
    modules: [
      {
        colorClass: "bg-blue",
        hours: "標準 4 小時",
        title: "座標與地圖判讀系統",
        sub: "徹底打通經緯度、時差與比例尺",
        points: [
          "經緯網格定位與東西南北半球判斷",
          "時區換算與國際換日線邏輯",
          "比例尺縮放與等高線地形初探"
        ],
        foot: "適合：容易看地圖迷向、時差計算常搞混的學生"
      },
      {
        colorClass: "bg-mint",
        hours: "標準 12 小時",
        title: "全球與台灣氣候系統",
        sub: "從降水成因到全球氣候圖判讀",
        points: [
          "影響氣溫與降水的核心因子拆解",
          "搭配互動實驗看懂對流雨、地形雨、鋒面雨",
          "行星風系、季風與氣候圖快速判讀法"
        ],
        foot: "適合：想一次建立完整自然地理邏輯的學生"
      },
      {
        colorClass: "bg-yellow",
        hours: "標準 8 小時",
        title: "內外營力與地形系統",
        sub: "用動態視角看懂地表如何被塑造",
        points: [
          "內營力：板塊運動、火山與褶曲斷層",
          "外營力：風化、侵蝕、搬運與堆積作用",
          "台灣五大地形與特色海岸景觀對照"
        ],
        foot: "適合：常背錯地形營力與海岸分類的學生"
      }
    ],

    // 預約與開課三步驟
    steps: [
      {
        num: "01",
        color: "#6ec1e4",
        title: "填寫諮詢表單",
        desc: "簡單填寫學生年級、想加強的單元與可上課時段。",
        icon: `<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path>
               <rect x="9" y="3" width="6" height="4" rx="1"></rect>
               <line x1="9" y1="12" x2="15" y2="12"></line>
               <line x1="9" y1="16" x2="13" y2="16"></line>`
      },
      {
        num: "02",
        color: "#7ecfa3",
        title: "加入 LINE 官方帳號",
        desc: "表單送出後加入官方帳號，討論需求並確認專屬課表。",
        icon: `<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>`
      },
      {
        num: "03",
        color: "#f09986",
        title: "線上 1 對 1 開課",
        desc: "透過 Google Meet 搭配互動教具，開啟無壓力的理解式學習。",
        icon: `<rect x="2" y="4" width="20" height="14" rx="2"></rect>
               <line x1="8" y1="21" x2="16" y2="21"></line>
               <line x1="12" y1="18" x2="12" y2="21"></line>`
      }
    ],

    // 摺疊式《上課須知》與 FAQ
    faqs: [
      {
        tag: "Q1",
        pillClass: "bg-mint",
        question: "平時如何聯絡老師？課後有問題可以問嗎？",
        answer:
          "初次接洽請先填寫「課程諮詢表單」，確認合作後統一使用 <strong>KateCademy LINE 官方帳號</strong>進行調課聯繫與課後解題（學生可直接拍照傳題目發問！）。<br />為維持良好教學品質，<strong>回覆時段為週一至週五 10:00 – 21:00</strong>；若於上課中或非上班時段留言，老師看到後會於次一工作日統一回覆，請安心留言喔。",
        open: true
      },
      {
        tag: "Q2",
        pillClass: "bg-blue",
        question: "上課方式與需要準備哪些設備？",
        answer:
          "目前皆採 <strong>Google Meet 線上 1 對 1 授課</strong>。建議學生使用<strong>筆電或平板</strong>（畫面較大，方便同步操作互動教具與判讀地圖），並備妥耳機麥克風與穩定的網路環境。",
        open: false
      },
      {
        tag: "Q3",
        pillClass: "bg-yellow",
        question: "請假、調課與補課的規範是什麼？",
        answer:
          "如需請假或調整上課時間，請於<strong>開課前 24 小時透過 LINE 官方帳號通知</strong>，老師會協助協調補課時段；若臨時未通知或無故缺席（突發身體不適除外），該堂課將照常計費，以保障彼此排課權益。",
        open: false
      },
      {
        tag: "Q4",
        pillClass: "bg-peach",
        question: "適合哪個年級的學生？可以只選單一模組嗎？",
        answer:
          "地理標準化課程特別適合<strong>國小高年級銜接國中、或國中地理基礎待補強</strong>的學生。您可以依照需求只選修單一弱項模組（例如 4 小時座標系統），也可以三套完整銜接。",
        open: false
      }
    ],

    // 預約聯絡按鈕設定（建好正式表單與 LINE 官方帳號後，把網址貼進 url 即可！）
    contact: {
      sub: "初次預約請先填寫表單，填完後即可加入 LINE 官方帳號確認時段！\n回覆時段：週一至週五 10:00 – 21:00",
      main: "準備好找到最適合自己的學習步調了嗎？",
      formUrl: "#", // 例如："https://forms.gle/你的表單網址"
      lineUrl: "#"  // 例如："https://lin.ee/你的官方帳號網址"
    }
  }
};
