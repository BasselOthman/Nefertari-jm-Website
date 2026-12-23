(() => {
  "use strict";

  let lang = "en";
  let activeTab = "overview";
  let activeFilter = "all";
  let searchQuery = "";
  let activeTimeline = "2011";
  const quoteCart = new Map(); // sku -> qty

  /* Crisp studio-lit SVG hardware visuals matching assets/breaker-module.jpg
     (slate grey #42464b, limestone #f3f0e8, copper #b87344, brushed brass #c7a254 on #e7e6e1) */
  const visuals = {
    switch1: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="154" rx="64" ry="8" fill="#1f1d1a" fill-opacity="0.10"/>
        <rect x="82" y="30" width="116" height="116" rx="10" fill="#464a4f" stroke="#2f3236" stroke-width="1.5"/>
        <rect x="86" y="34" width="108" height="108" rx="8" stroke="#c7a254" stroke-width="1.5" stroke-opacity="0.75"/>
        <rect x="108" y="52" width="64" height="72" rx="5" fill="#373a3f" stroke="#26292c" stroke-width="1.2"/>
        <rect x="111" y="55" width="58" height="33" rx="3" fill="#52575d"/>
        <rect x="111" y="88" width="58" height="33" rx="3" fill="#3f4348"/>
        <rect x="131" y="63" width="18" height="3" rx="1.5" fill="#c7a254"/>
      </svg>`,
    switch2: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="154" rx="66" ry="8" fill="#1f1d1a" fill-opacity="0.10"/>
        <rect x="82" y="30" width="116" height="116" rx="10" fill="#f4f1ea" stroke="#cbc5b8" stroke-width="1.5"/>
        <rect x="87" y="35" width="106" height="106" rx="7" stroke="#b99345" stroke-width="1.5"/>
        <rect x="104" y="52" width="34" height="72" rx="4" fill="#e7e2d7" stroke="#c5beaf" stroke-width="1.2"/>
        <rect x="142" y="52" width="34" height="72" rx="4" fill="#e7e2d7" stroke="#c5beaf" stroke-width="1.2"/>
        <rect x="115" y="64" width="12" height="2.5" rx="1.25" fill="#9b782f"/>
        <rect x="153" y="64" width="12" height="2.5" rx="1.25" fill="#9b782f"/>
      </svg>`,
    socket: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="154" rx="64" ry="8" fill="#1f1d1a" fill-opacity="0.10"/>
        <rect x="82" y="30" width="116" height="116" rx="10" fill="#464a4f" stroke="#2f3236" stroke-width="1.5"/>
        <rect x="87" y="35" width="106" height="106" rx="7" stroke="#c7a254" stroke-width="1.2" stroke-opacity="0.65"/>
        <circle cx="140" cy="88" r="32" fill="#373a3f" stroke="#292c30" stroke-width="1.5"/>
        <rect x="137" y="56" width="6" height="7" rx="1" fill="#c7a254"/>
        <rect x="137" y="113" width="6" height="7" rx="1" fill="#c7a254"/>
        <circle cx="126" cy="88" r="4.5" fill="#1f2124" stroke="#595e65" stroke-width="1.2"/>
        <circle cx="154" cy="88" r="4.5" fill="#1f2124" stroke="#595e65" stroke-width="1.2"/>
      </svg>`,
    usb: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="154" rx="64" ry="8" fill="#1f1d1a" fill-opacity="0.10"/>
        <rect x="82" y="30" width="116" height="116" rx="10" fill="#464a4f" stroke="#2f3236" stroke-width="1.5"/>
        <rect x="104" y="50" width="72" height="76" rx="6" fill="#383b40" stroke="#292c30" stroke-width="1.2"/>
        <rect x="122" y="72" width="36" height="11" rx="2.5" fill="#1e2023" stroke="#c7a254" stroke-width="1.2"/>
        <rect x="127" y="96" width="26" height="8" rx="4" fill="#1e2023" stroke="#c7a254" stroke-width="1.2"/>
        <circle cx="140" cy="60" r="2" fill="#c7a254"/>
      </svg>`,
    mcb1p: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="156" rx="36" ry="7" fill="#1f1d1a" fill-opacity="0.12"/>
        <rect x="116" y="24" width="48" height="126" rx="5" fill="#45494e" stroke="#2c2f33" stroke-width="1.5"/>
        <circle cx="140" cy="37" r="6" fill="#26292c" stroke="#b87344" stroke-width="1.8"/>
        <circle cx="140" cy="137" r="6" fill="#26292c" stroke="#b87344" stroke-width="1.8"/>
        <rect x="120" y="54" width="40" height="66" rx="3" fill="#4f545a" stroke="#34383d" stroke-width="1.2"/>
        <rect x="125" y="78" width="30" height="16" rx="3" fill="#c7a254" stroke="#8a6b29" stroke-width="1.2"/>
        <rect x="128" y="64" width="12" height="4" rx="1" fill="#c7a254" fill-opacity="0.7"/>
      </svg>`,
    mcb3p: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="156" rx="68" ry="8" fill="#1f1d1a" fill-opacity="0.12"/>
        <rect x="86" y="24" width="36" height="126" rx="4" fill="#45494e" stroke="#2c2f33" stroke-width="1.4"/>
        <rect x="122" y="24" width="36" height="126" rx="4" fill="#484c52" stroke="#2c2f33" stroke-width="1.4"/>
        <rect x="158" y="24" width="36" height="126" rx="4" fill="#45494e" stroke="#2c2f33" stroke-width="1.4"/>
        <circle cx="104" cy="37" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="140" cy="37" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="176" cy="37" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="104" cy="137" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="140" cy="137" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="176" cy="137" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <rect x="90" y="56" width="100" height="62" rx="3" fill="#50555b" stroke="#34383d" stroke-width="1.2"/>
        <rect x="95" y="80" width="90" height="14" rx="3" fill="#c7a254" stroke="#8a6b29" stroke-width="1.2"/>
      </svg>`,
    rccb: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="156" rx="52" ry="7" fill="#1f1d1a" fill-opacity="0.12"/>
        <rect x="100" y="24" width="40" height="126" rx="4" fill="#45494e" stroke="#2c2f33" stroke-width="1.4"/>
        <rect x="140" y="24" width="40" height="126" rx="4" fill="#484c52" stroke="#2c2f33" stroke-width="1.4"/>
        <circle cx="120" cy="37" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="160" cy="37" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="120" cy="137" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <circle cx="160" cy="137" r="5" fill="#26292c" stroke="#b87344" stroke-width="1.6"/>
        <rect x="104" y="54" width="72" height="66" rx="3" fill="#50555b" stroke="#34383d" stroke-width="1.2"/>
        <rect x="148" y="62" width="18" height="11" rx="2.5" fill="#e6e1d6" stroke="#8a847a" stroke-width="1"/>
        <rect x="110" y="84" width="60" height="14" rx="3" fill="#c7a254" stroke="#8a6b29" stroke-width="1.2"/>
      </svg>`,
    panel12: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="156" rx="82" ry="8" fill="#1f1d1a" fill-opacity="0.10"/>
        <rect x="64" y="28" width="152" height="118" rx="8" fill="#efece4" stroke="#b8b2a6" stroke-width="1.5"/>
        <rect x="74" y="38" width="132" height="98" rx="5" fill="#e5e1d7" stroke="#c5bfb2" stroke-width="1.2"/>
        <rect x="86" y="68" width="108" height="36" rx="3" fill="#3a3d42"/>
        <rect x="91" y="73" width="14" height="26" rx="1.5" fill="#4f545a"/>
        <rect x="107" y="73" width="14" height="26" rx="1.5" fill="#4f545a"/>
        <rect x="123" y="73" width="14" height="26" rx="1.5" fill="#4f545a"/>
        <rect x="139" y="73" width="14" height="26" rx="1.5" fill="#4f545a"/>
        <rect x="155" y="73" width="14" height="26" rx="1.5" fill="#4f545a"/>
        <rect x="171" y="73" width="14" height="26" rx="1.5" fill="#4f545a"/>
        <rect x="91" y="84" width="94" height="4" rx="1" fill="#c7a254"/>
        <rect x="194" y="82" width="4" height="14" rx="2" fill="#9b782f"/>
      </svg>`,
    ats: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="158" rx="74" ry="8" fill="#1f1d1a" fill-opacity="0.12"/>
        <rect x="74" y="20" width="132" height="132" rx="7" fill="#45494e" stroke="#2c2f33" stroke-width="1.5"/>
        <rect x="82" y="28" width="116" height="116" rx="4" fill="#4e5359" stroke="#363a3f" stroke-width="1.2"/>
        <rect x="96" y="44" width="56" height="36" rx="3" fill="#232629" stroke="#c7a254" stroke-width="1.2"/>
        <rect x="104" y="54" width="28" height="4" rx="1" fill="#c7a254"/>
        <rect x="104" y="63" width="40" height="3" rx="1" fill="#8a847a"/>
        <circle cx="172" cy="53" r="4.5" fill="#4cc38a"/>
        <circle cx="172" cy="69" r="4.5" fill="#c7a254"/>
        <circle cx="172" cy="106" r="10" fill="#2c2f33" stroke="#c7a254" stroke-width="1.5"/>
        <rect x="170" y="98" width="4" height="16" rx="1" fill="#c7a254"/>
        <rect x="88" y="98" width="4" height="18" rx="2" fill="#26292c"/>
      </svg>`,
    wire: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="154" rx="74" ry="8" fill="#1f1d1a" fill-opacity="0.11"/>
        <ellipse cx="140" cy="92" rx="58" ry="44" stroke="#3a3d42" stroke-width="16"/>
        <ellipse cx="140" cy="88" rx="58" ry="44" stroke="#4a4e54" stroke-width="14"/>
        <ellipse cx="140" cy="88" rx="58" ry="44" stroke="#5b6068" stroke-width="3"/>
        <path d="M188 114 C204 122, 214 126, 224 126" stroke="#45494e" stroke-width="7" stroke-linecap="round"/>
        <path d="M224 126 L237 126" stroke="#c47a45" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="116" y="78" width="48" height="20" rx="4" fill="#fbfaf6" stroke="#c7a254" stroke-width="1.2"/>
        <rect x="124" y="86" width="32" height="4" rx="1.5" fill="#9b782f"/>
      </svg>`,
    ups: `
      <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="140" cy="156" rx="52" ry="8" fill="#1f1d1a" fill-opacity="0.13"/>
        <rect x="102" y="22" width="76" height="128" rx="7" fill="#2d3034" stroke="#1d1f22" stroke-width="1.5"/>
        <rect x="110" y="30" width="60" height="112" rx="4" fill="#383c41" stroke="#26292c" stroke-width="1.2"/>
        <rect x="118" y="42" width="44" height="28" rx="3" fill="#1b1d20" stroke="#c7a254" stroke-width="1.2"/>
        <rect x="125" y="51" width="22" height="5" rx="1" fill="#c7a254"/>
        <rect x="125" y="60" width="30" height="3" rx="1" fill="#7d828a"/>
        <circle cx="140" cy="88" r="7" fill="#26292c" stroke="#c7a254" stroke-width="1.4"/>
        <line x1="120" y1="112" x2="160" y2="112" stroke="#25282c" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="120" y1="120" x2="160" y2="120" stroke="#25282c" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="120" y1="128" x2="160" y2="128" stroke="#25282c" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
  };

  const categoryCards = [
    {
      id: "switches",
      fromPrice: 95,
      visual: { type: "svg", key: "switch1" },
      en: {
        title: "Switches & sockets",
        desc: "KEMET rocker switches, shuttered Schuko sockets and USB wall chargers",
      },
      ar: {
        title: "المفاتيح والبرايز",
        desc: "مفاتيح وبرايز كيميت المعمارية بغوالق أمان ومخارج شحن USB",
      },
    },
    {
      id: "breakers",
      fromPrice: 165,
      visual: { type: "img", src: "assets/breaker-module.jpg", alt: "Nefertari-JM MCCB and MCB circuit breakers" },
      en: {
        title: "Circuit breakers",
        desc: "1P and 3P MCBs, earth-leakage RCCBs and molded-case MCCBs",
      },
      ar: {
        title: "قواطع الدوائر",
        desc: "قواطع فرعية MCB وقواطع تسرب أرضي RCCB وقواطع مقولبة MCCB",
      },
    },
    {
      id: "panels",
      fromPrice: 1250,
      visual: { type: "svg", key: "panel12" },
      en: {
        title: "Panels & boxes",
        desc: "Flush apartment distribution enclosures and automatic transfer (ATS) panels",
      },
      ar: {
        title: "اللوحات والصناديق",
        desc: "لوحات توزيع غاطسة للشقق ولوحات تحويل تلقائي ATS",
      },
    },
    {
      id: "supplies",
      fromPrice: 3450,
      visual: { type: "svg", key: "wire" },
      en: {
        title: "Wires & UPS",
        desc: "Flame-retardant copper building wire rolls and line-interactive UPS units",
      },
      ar: {
        title: "الأسلاك ووحدات UPS",
        desc: "لفات أسلاك نحاس معزولة مقاومة للهب وأجهزة UPS تفاعلية",
      },
    },
  ];

  const products = [
    {
      sku: "KM-SW-101",
      cat: "switches",
      price: 95,
      visual: { type: "svg", key: "switch1" },
      en: {
        catLabel: "Switches & sockets",
        name: "KEMET 1-gang 2-way rocker switch",
        specs: "16A · 250V · Slate grey & brass trim",
        unit: "/ unit",
      },
      ar: {
        catLabel: "المفاتيح والبرايز",
        name: "مفتاح كيميت مفرد طرف سلم",
        specs: "16A · 250V · رمادي مطفي بإطار نحاسي",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "KM-SW-202",
      cat: "switches",
      price: 135,
      visual: { type: "svg", key: "switch2" },
      en: {
        catLabel: "Switches & sockets",
        name: "KEMET 2-gang architectural switch",
        specs: "16A · 250V · Warm stone & brass frame",
        unit: "/ unit",
      },
      ar: {
        catLabel: "المفاتيح والبرايز",
        name: "مفتاح كيميت مزدوج معماري",
        specs: "16A · 250V · لون حجري دافئ بإطار نحاسي",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "KM-SK-116",
      cat: "switches",
      price: 145,
      visual: { type: "svg", key: "socket" },
      en: {
        catLabel: "Switches & sockets",
        name: "KEMET shuttered Schuko wall socket",
        specs: "16A · 250V · Child-safety shutters · IEC 60884",
        unit: "/ unit",
      },
      ar: {
        catLabel: "المفاتيح والبرايز",
        name: "بريزة كيميت شوكو بغوالق أمان وأرضي",
        specs: "16A · 250V · غوالق أمان للأطفال · IEC 60884",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "KM-USB-220",
      cat: "switches",
      price: 420,
      visual: { type: "svg", key: "usb" },
      en: {
        catLabel: "Switches & sockets",
        name: "KEMET dual USB-A + Type-C wall charger",
        specs: "20W fast charge · Flush modular plate",
        unit: "/ unit",
      },
      ar: {
        catLabel: "المفاتيح والبرايز",
        name: "مخرج شحن كيميت جداري USB-A + Type-C",
        specs: "شحن سريع 20W · تركيب غاطس قياسي",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "NJ-MCB-1P16",
      cat: "breakers",
      price: 165,
      visual: { type: "svg", key: "mcb1p" },
      en: {
        catLabel: "Circuit breakers",
        name: "Nefertari-JM 1-pole MCB, 16A",
        specs: "1P · 16A · 6kA Curve C · 35 mm DIN rail",
        unit: "/ unit",
      },
      ar: {
        catLabel: "قواطع الدوائر",
        name: "قاطع فرعي أحادي MCB قدرة 16A",
        specs: "1P · 16A · سعة فصل 6kA · مجرى DIN",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "NJ-MCB-3P32",
      cat: "breakers",
      price: 540,
      visual: { type: "svg", key: "mcb3p" },
      en: {
        catLabel: "Circuit breakers",
        name: "Nefertari-JM 3-pole MCB, 32A",
        specs: "3P · 32A · 10kA Curve C · IEC 60898-1",
        unit: "/ unit",
      },
      ar: {
        catLabel: "قواطع الدوائر",
        name: "قاطع فرعي ثلاثي MCB قدرة 32A",
        specs: "3P · 32A · سعة فصل 10kA · IEC 60898-1",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "NJ-RCCB-2P40",
      cat: "breakers",
      price: 980,
      visual: { type: "svg", key: "rccb" },
      en: {
        catLabel: "Circuit breakers",
        name: "Nefertari-JM 2-pole RCCB, 40A",
        specs: "2P · 40A · 30mA earth-leakage protection",
        unit: "/ unit",
      },
      ar: {
        catLabel: "قواطع الدوائر",
        name: "قاطع تسرب أرضي ثنائي RCCB قدرة 40A",
        specs: "2P · 40A · حساسية 30mA لحماية الأفراد",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "NJ-MCCB-3P160",
      cat: "breakers",
      price: 4850,
      visual: { type: "img", src: "assets/breaker-module.jpg", alt: "Nefertari-JM 3-pole MCCB 160A" },
      en: {
        catLabel: "Circuit breakers",
        name: "Nefertari-JM 3-pole MCCB, 160A",
        specs: "3P · 160A · 36kA Icu · Main & riser feeder",
        unit: "/ unit",
      },
      ar: {
        catLabel: "قواطع الدوائر",
        name: "قاطع مقولب ثلاثي MCCB قدرة 160A",
        specs: "3P · 160A · سعة فصل 36kA · للمغذيات الرئيسية",
        unit: "/ للقطعة",
      },
    },
    {
      sku: "NJ-DB-12W",
      cat: "panels",
      price: 1250,
      visual: { type: "svg", key: "panel12" },
      en: {
        catLabel: "Panels & boxes",
        name: "12-way flush distribution board",
        specs: "12 DIN modules · Coated steel · Brass busbar",
        unit: "/ panel",
      },
      ar: {
        catLabel: "اللوحات والصناديق",
        name: "لوحة توزيع فرعية غاطسة 12 خط",
        specs: "12 خط DIN · صاج معالج · بارات نحاسية",
        unit: "/ للوحة",
      },
    },
    {
      sku: "NJ-ATS-100",
      cat: "panels",
      price: 18500,
      visual: { type: "svg", key: "ats" },
      en: {
        catLabel: "Panels & boxes",
        name: "Automatic transfer switch (ATS) panel, 100A",
        specs: "4P · 100A · Utility / generator auto-changeover",
        unit: "/ panel",
      },
      ar: {
        catLabel: "اللوحات والصناديق",
        name: "لوحة تحويل تلقائي ATS قدرة 100A",
        specs: "4P · 100A · تحويل تلقائي بين الشبكة والمولد",
        unit: "/ للوحة",
      },
    },
    {
      sku: "NJ-CU-4MM",
      cat: "supplies",
      price: 3450,
      visual: { type: "svg", key: "wire" },
      en: {
        catLabel: "Wires & UPS",
        name: "Copper building wire coil, 4 mm² (100 m)",
        specs: "4 mm² stranded Cu · 450/750V PVC · ES / IEC",
        unit: "/ 100 m roll",
      },
      ar: {
        catLabel: "الأسلاك ووحدات UPS",
        name: "لفة سلك نحاس معزول 4 مم² (طول 100 متر)",
        specs: "نحاس مجدول 4 مم² · عزل PVC · مواصفة ES / IEC",
        unit: "/ لفة 100 م",
      },
    },
    {
      sku: "NJ-UPS-1500",
      cat: "supplies",
      price: 6900,
      visual: { type: "svg", key: "ups" },
      en: {
        catLabel: "Wires & UPS",
        name: "Line-interactive tower UPS, 1500VA",
        specs: "1500VA / 900W · AVR stabilizer · Digital LCD",
        unit: "/ unit",
      },
      ar: {
        catLabel: "الأسلاك ووحدات UPS",
        name: "جهاز UPS تفاعلي قدرة 1500VA / 900W",
        specs: "1500VA / 900W · منظم جهد AVR · شاشة رقمية",
        unit: "/ للجهاز",
      },
    },
  ];

  const timelineCopy = {
    "2011": {
      en: "Initial operations launched in Egypt, building hands-on manufacturing and technical assembly capabilities across low-voltage wiring devices and distribution accessories.",
      ar: "انطلاق العمليات التشغيلية في مصر وتأسيس الخبرات التصنيعية والفنية في تجميع أجهزة التوصيل ومستلزمات الجهد المنخفض.",
    },
    "2015": {
      en: "Established as an independent entity, expanding certified subcontracted assembly for international brands including Legrand and Bticino while growing local and export supply.",
      ar: "تأسست ككيان مستقل في عام 2015، مع التوسع في التصنيع والتجميع المعتمد لعلامات عالمية مثل Legrand / Bticino وخدمة الأسواق المحلية والتصديرية.",
    },
    now: {
      en: "Operating as a strategic joint venture between KEMET and JM within Square Group—manufacturing KEMET switches and sockets alongside electrical supplies and contracting.",
      ar: "تعمل اليوم كشراكة استراتيجية بين كيميت وجي إم ضمن مجموعة سكوير لتصنيع مفاتيح وبرايز كيميت وتوريد المستلزمات وتنفيذ اللوحات الكهربائية.",
    },
  };

  const i18n = {
    en: {
      pageTitle: "Nefertari-JM | KEMET — Electrical Switches, Breakers & Supplies",
      headerCta: "Request a submittal",
      tabOverview: "Overview",
      tabProducts: "Products",
      tabHeritage: "About KEMET",
      tabContact: "Contact",
      heroTitle: "Protection for every circuit, from switchboard to socket",
      heroSub:
        "KEMET switches and sockets, circuit breakers, electrical wires and distribution panels—manufactured and supplied in Egypt to Egyptian and European IEC standards",
      heroPrimary: "Browse products & prices",
      heroSecondary: "About KEMET",
      catSectionTitle: "Shop by product category",
      catSectionSub: "Direct access to KEMET and Nefertari-JM product lines with indicative unit pricing",
      catViewAll: "View all 12 products",
      fromLabel: "From",
      itemsWord: "items",
      divTitle: "Three integrated divisions under Nefertari-JM",
      divSub: "Local manufacturing, direct electrical supply and project contracting within Square Group",
      div1Title: "Nefertari Manufacture",
      div1Desc:
        "Manufactures KEMET electrical switches and sockets—alongside certified Legrand and Bticino production lines—plus distribution boards, ATS panels and lighting poles for local and export markets.",
      div1Action: "View switches & sockets",
      div2Title: "Nefertari Electrical Supplies",
      div2Desc:
        "Supplies miniature, molded-case, residual-current and air circuit breakers, contactors, copper wires and cables, wiring accessories and uninterruptible power supplies (UPS).",
      div2Action: "View breakers & supplies",
      div3Title: "Nefertari Electrical Contracting",
      div3Desc:
        "Delivers main distribution boards (MDBs), motor control centers (MCCs), variable speed drive (VSD) panels, infrastructure installations and light-current fire, CCTV, network and audio systems.",
      div3Action: "Request a project quote",
      prodTitle: "Products and unit prices",
      prodSub: "Indicative sample prices in Egyptian Pounds (EGP, excl. VAT) — add items to build a quick quote request",
      fAll: "All products",
      fSwitches: "Switches & sockets",
      fBreakers: "Circuit breakers",
      fPanels: "Panels & boxes",
      fSupplies: "Wires & UPS",
      searchPh: "Search item, rating or code",
      noResults: "No products match this search",
      addQuote: "Add to quote",
      quoteClear: "Clear",
      quoteProceed: "Send quote request",
      herKicker: "Square Group · KEMET joint venture",
      herTitle: "Egyptian manufacturing, backed by international testing",
      tlToday: "Today",
      cBox1Tag: "Manufacturing",
      cBox1Title: "KEMET & global brand assembly",
      cBox1Desc: "In-house manufacturing of KEMET switches and sockets alongside certified assembly lines for Legrand and Bticino",
      cBox2Tag: "Standards",
      cBox2Title: "Egyptian and European compliance",
      cBox2Desc: "Products engineered and tested to conform with Egyptian specifications (ES) and European IEC standards",
      cBox3Tag: "Verification",
      cBox3Title: "International testing labs",
      cBox3Desc: "Certified by accredited international testing laboratories for electrical safety and thermal durability",
      cntTitle: "Contact sales and technical support",
      cntDesc: "Order from our product catalog, request wholesale contractor pricing or ask for technical datasheets and finish samples",
      cntRow1: "Industrial group",
      cntGroupVal: "Square Group · KEMET",
      cntRowSales: "Sales desk",
      cntRowInfo: "General inquiries",
      cntRow2: "Location",
      cntLoc: "Egypt",
      cntRow3: "Official website",
      formTitle: "Request a quote or submittal",
      formNote: "Items added from the Products page appear below automatically",
      fName: "Name or company",
      fEmail: "Email or phone",
      fType: "Inquiry type",
      opt1: "Product quote & order pricing",
      opt2: "KEMET switches & finish samples",
      opt3: "Custom MDB / MCC / ATS panel build",
      opt4: "Technical datasheets & submittals",
      fDetails: "Requested items or quantities",
      fSubmit: "Send request",
      fSuccess: "Request recorded in this preview. Connect this form to sales@nefertari-jm.com when publishing.",
      namePh: "Company, contractor or buyer name",
      detailsPh: "Select items from the Products tab or list quantities here",
      footLeft: "Nefertari-JM | KEMET, a Square Group company",
      footRight: "Your safety comes first",
    },
    ar: {
      pageTitle: "نفرتاري جي إم | كيميت — المفاتيح والقواطع والمستلزمات الكهربائية",
      headerCta: "طلب اعتماد فني",
      tabOverview: "الرئيسية",
      tabProducts: "المنتجات والأسعار",
      tabHeritage: "عن كيميت",
      tabContact: "تواصل معنا",
      heroTitle: "حماية لكل دائرة، من اللوحة الرئيسية حتى البريزة",
      heroSub:
        "مفاتيح وبرايز كيميت، وقواطع الدوائر، والأسلاك ولوحات التوزيع — تصنيع وتوريد في مصر وفق المواصفات القياسية المصرية والأوروبية IEC",
      heroPrimary: "تصفح المنتجات والأسعار",
      heroSecondary: "عن شراكة كيميت",
      catSectionTitle: "تصفح المنتجات حسب الفئة",
      catSectionSub: "وصول مباشر لمنتجات كيميت ونفرتاري جي إم مع أسعار استرشادية للوحدة",
      catViewAll: "عرض كل المنتجات (12)",
      fromLabel: "يبدأ من",
      itemsWord: "منتجات",
      divTitle: "ثلاثة قطاعات متكاملة تحت مظلة نفرتاري جي إم",
      divSub: "التصنيع المحلي والتوريد المباشر والمقاولات الكهربائية ضمن مجموعة سكوير",
      div1Title: "نفرتاري للتصنيع",
      div1Desc:
        "تصنيع مفاتيح وبرايز كيميت الكهربائية — إلى جانب خطوط الإنتاج المعتمدة لمعايير Legrand / Bticino — ولوحات التوزيع ولوحات ATS وأعمدة الإنارة للسوق المحلي والتصدير.",
      div1Action: "عرض المفاتيح والبرايز",
      div2Title: "نفرتاري للإمدادات الكهربائية",
      div2Desc:
        "توريد قواطع الدوائر الكهربائية والكونتاكتورات والأسلاك والكابلات النحاسية ومستلزمات التوصيل وأجهزة الطاقة غير المنقطعة UPS.",
      div2Action: "عرض القواطع والمستلزمات",
      div3Title: "نفرتاري للمقاولات الكهربائية",
      div3Desc:
        "تنفيذ لوحات التوزيع الرئيسية MDB ولوحات التحكم في المحركات MCC ولوحات السرعة المتغيرة VSD وتركيبات البنية التحتية وأنظمة الحريق والكاميرات والشبكات والصوتيات.",
      div3Action: "اطلب عرض سعر لمشروعك",
      prodTitle: "المنتجات وأسعار الوحدة",
      prodSub: "أسعار استرشادية بالجنيه المصري (غير شاملة الضريبة) — أضف الأصناف المطلوبة لإرسال طلب عرض سعر سريع",
      fAll: "كل المنتجات",
      fSwitches: "المفاتيح والبرايز",
      fBreakers: "قواطع الدوائر",
      fPanels: "اللوحات والصناديق",
      fSupplies: "الأسلاك ووحدات UPS",
      searchPh: "ابحث باسم الصنف أو الأمبير أو الكود",
      noResults: "لا توجد منتجات مطابقة للبحث",
      addQuote: "أضف لعرض السعر",
      quoteClear: "مسح",
      quoteProceed: "إرسال طلب السعر",
      herKicker: "مجموعة سكوير · شراكة كيميت",
      herTitle: "تصنيع مصري بمعايير اختبار دولية",
      tlToday: "اليوم",
      cBox1Tag: "التصنيع",
      cBox1Title: "تصنيع كيميت والتجميع العالمي",
      cBox1Desc: "تصنيع مفاتيح وبرايز كيميت محلياً إلى جانب خطوط تجميع معتمدة لعلامات دولية منها Legrand / Bticino",
      cBox2Tag: "المواصفات",
      cBox2Title: "مطابقة مصرية وأوروبية",
      cBox2Desc: "منتجات مصممة ومختبرة وفق المواصفات القياسية المصرية ES والمعايير الأوروبية IEC",
      cBox3Tag: "الاعتماد",
      cBox3Title: "معامل اختبار دولية",
      cBox3Desc: "معتمدة من معامل اختبار دولية معترف بها لضمان الأمان الكهربائي والتحمل الحراري",
      cntTitle: "تواصل مع المبيعات والدعم الفني",
      cntDesc: "اطلب من كتالوج المنتجات أو استفسر عن أسعار الجملة للمقاولين أو اطلب أوراق البيانات وعينات التشطيب",
      cntRow1: "المجموعة الصناعية",
      cntGroupVal: "مجموعة سكوير · كيميت",
      cntRowSales: "مكتب المبيعات",
      cntRowInfo: "الاستفسارات العامة",
      cntRow2: "المقر",
      cntLoc: "مصر",
      cntRow3: "الموقع الرسمي",
      formTitle: "طلب عرض سعر أو اعتماد فني",
      formNote: "الأصناف المضافة من صفحة المنتجات تظهر أدناه تلقائياً",
      fName: "الاسم أو الشركة",
      fEmail: "البريد الإلكتروني أو الهاتف",
      fType: "نوع الطلب",
      opt1: "عرض سعر وطلب شراء منتجات",
      opt2: "عينات مفاتيح وتشطيبات كيميت",
      opt3: "تصنيع لوحات MDB / MCC / ATS",
      opt4: "أوراق بيانات واعتمادات فنية",
      fDetails: "الأصناف أو الكميات المطلوبة",
      fSubmit: "إرسال الطلب",
      fSuccess: "تم تسجيل الطلب في هذه المعاينة. يمكن ربط النموذج مباشرة ببريد sales@nefertari-jm.com عند النشر.",
      namePh: "اسم الشركة أو المقاول أو المشتري",
      detailsPh: "اختر الأصناف من صفحة المنتجات أو اكتب الكميات المطلوبة هنا",
      footLeft: "نفرتاري جي إم | كيميت، إحدى شركات مجموعة سكوير",
      footRight: "سلامتك تأتي أولاً",
    },
  };

  const arrowIcon =
    '<svg class="icon-directional" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>';

  const numFmt = new Intl.NumberFormat("en-US");

  function formatMoney(amount) {
    const formatted = numFmt.format(amount);
    return lang === "ar" ? `${formatted} ج.م` : `EGP ${formatted}`;
  }

  function renderVisual(v) {
    if (v.type === "img") {
      return `<img src="${v.src}" alt="${v.alt}" loading="lazy" />`;
    }
    return visuals[v.key] || "";
  }

  function positionIndicator() {
    const bar = document.getElementById("primaryTabBar");
    const indicator = document.getElementById("tabIndicator");
    if (!bar || !indicator) return;
    const activeBtn = bar.querySelector(".primary-tab.is-active");
    if (!activeBtn) return;

    const barRect = bar.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${btnRect.left - barRect.left}px)`;
  }

  function switchTab(nextTab) {
    if (!document.getElementById(`panel-${nextTab}`)) return;
    activeTab = nextTab;

    document.querySelectorAll(".primary-tab, .mobile-tab-btn").forEach((btn) => {
      const match = btn.getAttribute("data-tab") === nextTab;
      btn.classList.toggle("is-active", match);
      if (btn.hasAttribute("aria-selected")) {
        btn.setAttribute("aria-selected", match ? "true" : "false");
      }
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      if (panel.id === `panel-${nextTab}`) {
        panel.classList.add("is-visible");
        panel.classList.remove("is-entered");
        requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("is-entered")));
      } else {
        panel.classList.remove("is-entered", "is-visible");
      }
    });

    positionIndicator();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToCategory(catId) {
    activeFilter = catId;
    searchQuery = "";
    const searchEl = document.getElementById("skuSearch");
    if (searchEl) searchEl.value = "";
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("is-active", p.getAttribute("data-filter") === catId);
    });
    renderProducts();
    switchTab("products");
  }

  function renderOverviewCategories() {
    const grid = document.getElementById("overviewCategoryGrid");
    if (!grid) return;
    grid.innerHTML = "";

    categoryCards.forEach((cat) => {
      const count = products.filter((p) => p.cat === cat.id).length;
      const copy = cat[lang];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "cat-card";
      card.innerHTML = `
        <div class="cat-thumb">${renderVisual(cat.visual)}</div>
        <div class="cat-body">
          <div class="cat-top">
            <h3 class="cat-title">${copy.title}</h3>
            <span class="cat-count mono">${count} ${i18n[lang].itemsWord}</span>
          </div>
          <p class="cat-desc">${copy.desc}</p>
          <div class="cat-foot">
            <span class="cat-price mono">${i18n[lang].fromLabel} <bdi>${formatMoney(cat.fromPrice)}</bdi></span>
            ${arrowIcon}
          </div>
        </div>
      `;
      card.addEventListener("click", () => jumpToCategory(cat.id));
      grid.appendChild(card);
    });
  }

  function syncQuoteToForm() {
    const bar = document.getElementById("quoteBar");
    const countEl = document.getElementById("quoteBarCount");
    const totalEl = document.getElementById("quoteBarTotal");
    const detailsEl = document.getElementById("fDetails");

    let totalQty = 0;
    let totalAmount = 0;
    const lines = [];

    products.forEach((p) => {
      const qty = quoteCart.get(p.sku) || 0;
      if (qty > 0) {
        totalQty += qty;
        const lineTotal = qty * p.price;
        totalAmount += lineTotal;
        const d = p[lang];
        lines.push(`${qty} × ${d.name} (${p.sku}) — ${formatMoney(lineTotal)}`);
      }
    });

    if (totalQty === 0) {
      bar.hidden = true;
    } else {
      bar.hidden = false;
      countEl.textContent =
        lang === "ar"
          ? `${totalQty} ${totalQty === 1 ? "صنف" : "أصناف"}`
          : `${totalQty} ${totalQty === 1 ? "item" : "items"}`;
      totalEl.textContent = formatMoney(totalAmount);
    }

    if (detailsEl && lines.length > 0) {
      const footerLine =
        lang === "ar"
          ? `الإجمالي الاسترشادي: ${formatMoney(totalAmount)}`
          : `Estimated total: ${formatMoney(totalAmount)}`;
      detailsEl.value = `${lines.join("\n")}\n—\n${footerLine}`;
    }
  }

  function setItemQty(sku, nextQty) {
    if (nextQty <= 0) {
      quoteCart.delete(sku);
    } else {
      quoteCart.set(sku, nextQty);
    }
    renderProducts();
    syncQuoteToForm();
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    const countBadge = document.getElementById("prodCountBadge");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = products.filter((item) => {
      if (activeFilter !== "all" && item.cat !== activeFilter) return false;
      if (!q) return true;
      const blob = `${item.sku} ${item.en.name} ${item.en.specs} ${item.ar.name} ${item.ar.specs}`.toLowerCase();
      return blob.includes(q);
    });

    if (countBadge) {
      countBadge.textContent =
        lang === "ar" ? `${filtered.length} منتج` : `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
    }

    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="product-empty">${i18n[lang].noResults}</div>`;
      return;
    }

    filtered.forEach((item) => {
      const d = item[lang];
      const qty = quoteCart.get(item.sku) || 0;
      const article = document.createElement("article");
      article.className = "product-card" + (qty > 0 ? " is-selected" : "");

      const actionHtml =
        qty === 0
          ? `<button type="button" class="btn btn-sm btn-add" data-add="${item.sku}">${i18n[lang].addQuote}</button>`
          : `
            <div class="qty-stepper" role="group" aria-label="${d.name}">
              <button type="button" class="qty-btn" data-dec="${item.sku}" aria-label="Decrease">−</button>
              <span class="qty-val mono">${qty}</span>
              <button type="button" class="qty-btn" data-inc="${item.sku}" aria-label="Increase">+</button>
            </div>
          `;

      article.innerHTML = `
        <div class="product-thumb">${renderVisual(item.visual)}</div>
        <div class="product-body">
          <div class="product-meta">
            <span>${d.catLabel}</span>
            <span class="mono" dir="ltr">${item.sku}</span>
          </div>
          <h3 class="product-name">${d.name}</h3>
          <p class="product-specs">${d.specs}</p>
          <div class="product-bottom">
            <div class="product-price-wrap">
              <span class="product-price mono"><bdi>${formatMoney(item.price)}</bdi></span>
              <span class="product-unit">${d.unit}</span>
            </div>
            ${actionHtml}
          </div>
        </div>
      `;

      grid.appendChild(article);
    });

    grid.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => setItemQty(btn.getAttribute("data-add"), 1));
    });
    grid.querySelectorAll("[data-inc]").forEach((btn) => {
      const sku = btn.getAttribute("data-inc");
      btn.addEventListener("click", () => setItemQty(sku, (quoteCart.get(sku) || 0) + 1));
    });
    grid.querySelectorAll("[data-dec]").forEach((btn) => {
      const sku = btn.getAttribute("data-dec");
      btn.addEventListener("click", () => setItemQty(sku, (quoteCart.get(sku) || 0) - 1));
    });
  }

  function renderTimeline() {
    const el = document.getElementById("tlText");
    if (el) el.textContent = timelineCopy[activeTimeline][lang];
  }

  function applyLanguage(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = i18n[lang].pageTitle;
    document.getElementById("langBtn").textContent = lang === "en" ? "العربية" : "English";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (i18n[lang][k]) el.textContent = i18n[lang][k];
    });

    document.getElementById("skuSearch").placeholder = i18n[lang].searchPh;
    document.getElementById("fName").placeholder = i18n[lang].namePh;
    document.getElementById("fDetails").placeholder = i18n[lang].detailsPh;

    renderOverviewCategories();
    renderProducts();
    renderTimeline();
    syncQuoteToForm();
    requestAnimationFrame(positionIndicator);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

    document.querySelectorAll(".primary-tab, .mobile-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.getAttribute("data-tab"));
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.querySelectorAll("[data-tab-target]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab-target")));
    });

    document.querySelectorAll("[data-jump-cat]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToCategory(btn.getAttribute("data-jump-cat")));
    });

    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.getElementById("langBtn").addEventListener("click", () => {
      applyLanguage(lang === "en" ? "ar" : "en");
    });

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        activeFilter = pill.getAttribute("data-filter");
        renderProducts();
      });
    });

    document.getElementById("skuSearch").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });

    document.getElementById("clearQuoteBtn").addEventListener("click", () => {
      quoteCart.clear();
      document.getElementById("fDetails").value = "";
      renderProducts();
      syncQuoteToForm();
    });

    document.getElementById("proceedQuoteBtn").addEventListener("click", () => {
      document.getElementById("fType").value = "order";
      switchTab("contact");
    });

    document.querySelectorAll(".tl-tab").forEach((tl) => {
      tl.addEventListener("click", () => {
        document.querySelectorAll(".tl-tab").forEach((t) => t.classList.remove("is-active"));
        tl.classList.add("is-active");
        activeTimeline = tl.getAttribute("data-tl");
        renderTimeline();
      });
    });

    document.getElementById("submittalForm").addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("formSuccess").classList.add("is-visible");
    });

    window.addEventListener("resize", positionIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionIndicator);

    const params = new URLSearchParams(location.search);
    const initTab = params.get("tab");
    applyLanguage(params.get("lang") === "ar" ? "ar" : "en");
    if (initTab && document.getElementById(`panel-${initTab}`)) switchTab(initTab);
  });
})();
