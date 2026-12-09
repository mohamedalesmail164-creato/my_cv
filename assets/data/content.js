/* =====================================================================
   ملف بيانات الموقع — الأعمال وسجل الإنجازات
   ---------------------------------------------------------------------
   الطريقة الأسهل للتعديل: افتح admin.html ← أضف/عدّل ← "حفظ الملف"
   ثم ضع الملف الناتج مكان هذا الملف (assets/data/content.js).
   تنبيه: كل البيانات في العروض المرئية توضيحية وليست حقيقية.
   ===================================================================== */
window.SITE_DATA = {
  "updated": "2026-12-10",

  /* demo = نوع العرض المرئي:
     map | measure | edit | brief | dashboard | quality | tracking | merge | poster | curriculum | flow
     الحقول المنتهية بـ _en هي الترجمة الإنجليزية (اختيارية؛ عند غيابها يظهر النص العربي) */
  "projects": [
    {
      "id": "p-exporter",
      "featured": true,
      "category": "dev",
      "demo": "map",
      "title": "مصدّر الخرائط التفاعلية · الإصدار المميز",
      "subtitle": "Interactive HTML Map Exporter 5.31 · إضافة QGIS",
      "oneLiner": "بضغطة زر تتحول طبقات QGIS إلى خريطة ويب تفاعلية ثنائية وثلاثية الأبعاد تعمل دون إنترنت.",
      "problem": "مشاركة الخرائط كانت تتم بصور ثابتة أو تحتاج خادماً وإنترنت، فيضيع جزء كبير من قيمة البيانات.",
      "benefit": "ملف واحد يفتحه أي شخص: تحليل جودة البيانات، تصنيف لوني، عرض 3D للتضاريس، تقرير احترافي، وتشفير موثّق بكلمة مرور. ومن نفس البيانات يولّد فيديو إنفوغرافي جاهزاً للعرض دون أي مونتاج.",
      "steps": [
        { "t": "اختيار الطبقات", "d": "تحدد الطبقات والحقول والثيم من نافذة عربية داخل QGIS.", "t_en": "Choose layers", "d_en": "Pick layers, fields and a theme from an Arabic dialog inside QGIS." },
        { "t": "التحليل والمعالجة", "d": "إحصاءات وقيم شاذة وتصنيف لوني وتجميع وخرائط حرارية وتشفير AES-GCM.", "t_en": "Analyze and process", "d_en": "Statistics, outliers, color classification, clustering, heatmaps and AES-GCM encryption." },
        { "t": "مخرجات جاهزة", "d": "خريطة 2D/3D تعمل دون اتصال، تقرير مرئي، وفيديو يُولَّد من البيانات تلقائياً.", "t_en": "Ready outputs", "d_en": "An offline 2D/3D map, a visual report, and a video generated automatically from the data." }
      ],
      "tech": ["PyQGIS", "PyQt", "JavaScript", "Leaflet", "CesiumJS", "Turf.js", "MBTiles", "AES-GCM"],
      "stats": [
        { "n": "40+", "l": "إصداراً تطويرياً", "l_en": "development releases" },
        { "n": "2D + 3D", "l": "أنماط العرض", "l_en": "view modes" },
        { "n": "0", "l": "حاجة للإنترنت", "l_en": "internet required" }
      ],
      "title_en": "Interactive Map Exporter · Premium Edition",
      "subtitle_en": "Interactive HTML Map Exporter 5.31 · QGIS plugin",
      "oneLiner_en": "One click turns QGIS layers into an interactive 2D and 3D web map that works offline.",
      "problem_en": "Maps were shared as static images or needed a server and an internet connection, so much of the value of the data was lost.",
      "benefit_en": "A single file anyone can open: data quality analysis, thematic color classification, 3D terrain view, a professional report, and password-authenticated encryption. From the same data it generates a ready-to-present infographic video with no editing."
    },
    {
      "id": "p-lite",
      "featured": true,
      "category": "dev",
      "demo": "measure",
      "title": "مصدّر الخرائط · النسخة المقيّدة Lite",
      "subtitle": "Interactive Map Exporter Lite 1.7 · إضافة QGIS",
      "oneLiner": "نسخة خفيفة ومركّزة للطبقات غير الزمنية: تحديد، قياس، بحث وفلترة بأبسط واجهة.",
      "problem": "ليس كل مستخدم يحتاج كل الأدوات المتقدمة؛ كثرة الخيارات تُبطئ العمل وتشتت المستخدم الجديد.",
      "benefit": "أدوات يومية سريعة: قياس المسافة والمساحة، تحديد بالمستطيل واللاسو مع التراجع، بحث عربي ذكي، خرائط حرارية، ومفتاح للخريطة.",
      "steps": [
        { "t": "تصدير الطبقة", "d": "اختيار الطبقات من QGIS مع الرموز ومكتبة الأيقونات.", "t_en": "Export the layer", "d_en": "Choose layers in QGIS together with their symbols and the icon library." },
        { "t": "أدوات على الخريطة", "d": "قياس، تحديد، فلترة لكل طبقة، وبحث ذكي بالعربية.", "t_en": "Tools on the map", "d_en": "Measure, select, filter each layer and search smartly in Arabic." },
        { "t": "تصدير النتائج", "d": "حفظ المعالم المحددة بصيغة CSV أو GeoJSON.", "t_en": "Export results", "d_en": "Save the selected features as CSV or GeoJSON." }
      ],
      "tech": ["PyQGIS", "JavaScript", "Leaflet", "Canvas", "AES-256-GCM"],
      "stats": [
        { "n": "33", "l": "أيقونة مخصصة", "l_en": "custom icons" },
        { "n": "3", "l": "أدوات قياس", "l_en": "measuring tools" },
        { "n": "Ctrl+K", "l": "لوحة أوامر", "l_en": "command palette" }
      ],
      "title_en": "Map Exporter · Lite Edition",
      "subtitle_en": "Interactive Map Exporter Lite 1.7 · QGIS plugin",
      "oneLiner_en": "A light, focused edition for non-temporal layers: select, measure, search and filter with the simplest interface.",
      "problem_en": "Not every user needs every advanced tool; too many options slow the work down and distract new users.",
      "benefit_en": "Fast everyday tools: distance and area measurement, rectangle and lasso selection with undo, smart Arabic search, heatmaps and a map legend."
    },
    {
      "id": "p-smartedit",
      "featured": false,
      "category": "dev",
      "demo": "edit",
      "title": "أدوات التحرير الذكية",
      "subtitle": "Smart Edit Tools · إضافة QGIS",
      "oneLiner": "رسم وتعديل المضلعات والخطوط بدقة وسرعة: تتبع ذكي، قص، وتعبئة الفراغات.",
      "problem": "الرقمنة اليدوية تترك فراغات وتداخلات بين المضلعات وتستهلك وقتاً طويلاً في التصحيح.",
      "benefit": "أدوات تلتقط حواف المعالم المجاورة وتملأ الفجوات وتقص المضلعات بخط واحد، فتخرج الطبقة نظيفة من أول مرة.",
      "steps": [
        { "t": "التتبع الذكي", "d": "Smart Trace يرسم على حواف المعالم المجاورة تلقائياً.", "t_en": "Smart tracing", "d_en": "Smart Trace draws along the edges of neighboring features automatically." },
        { "t": "القص والتعبئة", "d": "Cut لتقسيم المضلع، وFill Gap لسد الفراغات بين المعالم.", "t_en": "Cut and fill", "d_en": "Cut splits a polygon, and Fill Gap closes the gaps between features." },
        { "t": "طبقة نظيفة", "d": "بدون تداخل ولا فجوات، جاهزة للتحليل.", "t_en": "A clean layer", "d_en": "No overlaps and no gaps, ready for analysis." }
      ],
      "tech": ["PyQGIS", "Python", "Qt6"],
      "stats": [
        { "n": "4", "l": "أدوات تحرير", "l_en": "editing tools" },
        { "n": "Qt6", "l": "متوافقة مع QGIS الحديث", "l_en": "compatible with modern QGIS" },
        { "n": "3.28+", "l": "إصدار QGIS", "l_en": "QGIS version" }
      ],
      "title_en": "Smart Edit Tools",
      "subtitle_en": "Smart Edit Tools · QGIS plugin",
      "oneLiner_en": "Draw and edit polygons and lines quickly and precisely: smart tracing, cutting and gap filling.",
      "problem_en": "Manual digitizing leaves gaps and overlaps between polygons and takes a long time to correct.",
      "benefit_en": "Tools that follow the edges of neighboring features, fill gaps and split polygons with a single line, so the layer comes out clean the first time."
    },
    {
      "id": "p-fieldstudio",
      "featured": true,
      "category": "dev",
      "demo": "brief",
      "title": "استوديو الخرائط الميدانية",
      "subtitle": "Field Studio · تطبيق سطح مكتب للشاشات اللمسية",
      "oneLiner": "تقديم عروض تقديمية وقصص خرائط على شاشة كبيرة: ارسم بإصبعك فيتحرك العنصر على المسار.",
      "problem": "شرح فكرة أو قصة على خريطة ثابتة صعب، والعروض التقليدية لا تُظهر الحركة والتسلسل الزمني.",
      "benefit": "واجهة لمسية تعمل دون إنترنت: رسم حر، تحريك العناصر على مسارات، شريط زمني، ومجسمات ثلاثية الأبعاد.",
      "steps": [
        { "t": "اختيار الخريطة", "d": "طبقة أساس محلية أو تراكب جاهز دون اتصال.", "t_en": "Choose the map", "d_en": "A local basemap or a ready overlay, no connection needed." },
        { "t": "رسم المسار", "d": "اسحب بإصبعك من البداية للنهاية فيتحرك العنصر تلقائياً.", "t_en": "Draw the path", "d_en": "Drag your finger from start to end and the item moves automatically." },
        { "t": "العرض", "d": "تحكم بالزمن والتشغيل والإيقاف أمام الجمهور.", "t_en": "Present", "d_en": "Control time, play and pause in front of the audience." }
      ],
      "tech": ["Electron", "JavaScript", "Leaflet", "Three.js", "GLB 3D"],
      "stats": [
        { "n": "لمس", "l": "مصمم للشاشات الكبيرة", "l_en": "designed for large screens", "n_en": "Touch" },
        { "n": "3D", "l": "مجسمات GLB", "l_en": "GLB models" },
        { "n": "0", "l": "حاجة للإنترنت", "l_en": "internet required" }
      ],
      "title_en": "Field Map Studio",
      "subtitle_en": "Field Studio · desktop app for touch screens",
      "oneLiner_en": "Give presentations and map stories on a big screen: draw with your finger and the item moves along the path.",
      "problem_en": "Explaining an idea or a story on a static map is hard, and traditional slides cannot show movement and sequence over time.",
      "benefit_en": "An offline touch interface: freehand drawing, items moving along paths, a timeline and 3D models."
    },
    {
      "id": "p-reports-app",
      "featured": true,
      "category": "data",
      "demo": "dashboard",
      "title": "نظام تحليل ومتابعة الطلبات",
      "subtitle": "تطبيق ويب · React + TypeScript",
      "oneLiner": "من ملف Excel خام إلى قرار واضح: أين يضيع الزمن، ومن الأسرع، وأين تتأخر الطلبات.",
      "problem": "آلاف السجلات في جداول لا تكشف مراحل التأخير ولا تقارن الأداء بين المناطق.",
      "benefit": "يحسب زمن كل مرحلة، ويعرض مؤشرات ومخططات وخريطة بالتجميع الذكي، مع تنبيه مرئي عند تجاوز المهلة وتصدير Excel وPNG وPDF.",
      "steps": [
        { "t": "رفع الملف محلياً", "d": "يُقرأ Excel داخل المتصفح ولا يُرسل لأي خادم.", "t_en": "Load the file locally", "d_en": "Excel is read inside the browser and never sent to any server." },
        { "t": "حساب المراحل", "d": "زمن الاستلام والتنفيذ والوصول والإغلاق لكل سجل.", "t_en": "Compute the stages", "d_en": "Receipt, handling, arrival and closing times for every record." },
        { "t": "قراءة وقرار", "d": "مؤشرات ومخططات وخريطة تفاعلية تتحدث فور تغيير الفلتر.", "t_en": "Read and decide", "d_en": "Indicators, charts and an interactive map that update as soon as a filter changes." }
      ],
      "tech": ["React", "TypeScript", "Vite", "Recharts", "Leaflet", "SheetJS"],
      "stats": [
        { "n": "4", "l": "مراحل زمنية", "l_en": "time stages" },
        { "n": "فوري", "l": "تحديث الفلاتر", "l_en": "filter updates", "n_en": "Instant" },
        { "n": "3", "l": "صيغ تصدير", "l_en": "export formats" }
      ],
      "title_en": "Service Request Analysis & Follow-up System",
      "subtitle_en": "Web app · React + TypeScript",
      "oneLiner_en": "From a raw Excel file to a clear decision: where time is lost, who is fastest, and where requests are delayed.",
      "problem_en": "Thousands of service requests in spreadsheets do not reveal where delays happen or compare performance between areas.",
      "benefit_en": "Computes the time of each stage and shows indicators, charts and a map with smart clustering, with a visual alert when a deadline is exceeded and export to Excel, PNG and PDF."
    },
    {
      "id": "p-tracking",
      "featured": false,
      "category": "data",
      "demo": "tracking",
      "title": "نظام التتبع اللحظي",
      "subtitle": "خادم FastAPI + قاعدة PostGIS",
      "oneLiner": "مواقع مركبات التوصيل أو الفرق الميدانية تظهر على الخريطة لحظة بلحظة مع السرعة والاتجاه.",
      "problem": "معرفة موقع الفرق الميدانية أو مركبات التوصيل تعتمد على الاتصال الهاتفي والتقدير.",
      "benefit": "استقبال الإحداثيات وتخزينها مكانياً في PostGIS وتحديثها فوراً، لتُعرض على الخريطة وتُحلَّل لاحقاً.",
      "steps": [
        { "t": "إرسال الموقع", "d": "الجهاز يرسل الإحداثيات والسرعة والاتجاه دورياً.", "t_en": "Send the location", "d_en": "The device periodically sends its coordinates, speed and heading." },
        { "t": "التخزين المكاني", "d": "إدخال أو تحديث فوري (UPSERT) كهندسة نقطية في PostGIS.", "t_en": "Spatial storage", "d_en": "Instant insert or update (UPSERT) as point geometry in PostGIS." },
        { "t": "العرض الحي", "d": "خريطة تتحدث تلقائياً بآخر موقع لكل جهاز.", "t_en": "Live view", "d_en": "A map that refreshes automatically with the latest position of each device." }
      ],
      "tech": ["Python", "FastAPI", "PostgreSQL", "PostGIS", "SQL"],
      "stats": [
        { "n": "لحظي", "l": "تحديث المواقع", "l_en": "location updates", "n_en": "Live" },
        { "n": "4326", "l": "نظام الإحداثيات", "l_en": "coordinate system" },
        { "n": "API", "l": "واجهة استقبال", "l_en": "ingest interface" }
      ],
      "title_en": "Real-Time Tracking System",
      "subtitle_en": "FastAPI server + PostGIS database",
      "oneLiner_en": "Delivery vehicles or field teams appear on the map moment by moment, with speed and heading.",
      "problem_en": "Knowing where field teams or delivery vehicles are depended on phone calls and guesswork.",
      "benefit_en": "Receives coordinates, stores them spatially in PostGIS and updates them instantly, so they can be shown on the map and analyzed later."
    },
    {
      "id": "p-quality",
      "featured": false,
      "category": "data",
      "demo": "quality",
      "title": "لوحة جودة البيانات",
      "subtitle": "لوحة تحليلية تعمل دون إنترنت",
      "oneLiner": "ترفع ملف Excel فتعرف خلال ثوانٍ أي مصدر بياناته ناقصة وأين المشكلة.",
      "problem": "مع تعدد مصادر البيانات يصعب معرفة مدى اكتمال كل مصدر قبل الاعتماد عليه.",
      "benefit": "مؤشرات اكتمال لكل مصدر، فلاتر فورية، مقارنات مرئية، وتصدير ملخص Excel جاهز للإدارة.",
      "steps": [
        { "t": "رفع الملف", "d": "تختار ملف Excel من جهازك، ويُعالج محلياً.", "t_en": "Upload the file", "d_en": "Pick an Excel file from your device; it is processed locally." },
        { "t": "قياس الاكتمال", "d": "نسبة الخلايا المعبأة لكل مصدر وحجم السجلات.", "t_en": "Measure completeness", "d_en": "The share of filled cells and the record volume for each source." },
        { "t": "قرار واضح", "d": "رسوم ومؤشرات ملونة وتصدير ملخص بضغطة زر.", "t_en": "A clear decision", "d_en": "Color-coded charts and indicators, with a one-click summary export." }
      ],
      "tech": ["JavaScript", "SheetJS", "Chart.js"],
      "stats": [
        { "n": "100%", "l": "معالجة محلية", "l_en": "local processing" },
        { "n": "ثوانٍ", "l": "زمن التحليل", "l_en": "analysis time", "n_en": "Seconds" },
        { "n": "Excel", "l": "تصدير الملخص", "l_en": "summary export" }
      ],
      "title_en": "Data Quality Dashboard",
      "subtitle_en": "Analytical dashboard that works offline",
      "oneLiner_en": "Upload an Excel file and within seconds see which source has missing data and where the problem is.",
      "problem_en": "With many data sources, it is hard to know how complete each one is before relying on it.",
      "benefit_en": "Completeness indicators for every source, instant filters, visual comparisons, and an Excel summary ready for management."
    },
    {
      "id": "p-merge",
      "featured": false,
      "category": "dev",
      "demo": "merge",
      "title": "برنامج دمج الطبقات",
      "subtitle": "أداة سطح مكتب تعمل مباشرة",
      "oneLiner": "طبقات وملفات متفرقة تصبح طبقة واحدة منظمة بضغطة واحدة.",
      "problem": "تجميع الطبقات يدوياً يستهلك ساعات ويُدخل أخطاء وتكرارات.",
      "benefit": "دمج آلي سريع بنتيجة موحّدة، يوفّر الوقت ويلغي الأخطاء البشرية.",
      "steps": [
        { "t": "اختيار الملفات", "d": "تحدد الطبقات أو المجلد المراد دمجه.", "t_en": "Choose the files", "d_en": "Select the layers or the folder to merge." },
        { "t": "الدمج", "d": "البرنامج يوحّد الطبقات في ناتج واحد.", "t_en": "Merge", "d_en": "The tool unifies the layers into a single output." },
        { "t": "طبقة واحدة", "d": "جاهزة للتحليل أو للخريطة التفاعلية.", "t_en": "One layer", "d_en": "Ready for analysis or for the interactive map." }
      ],
      "tech": ["Python", "EXE"],
      "stats": [
        { "n": "ساعات ← ثوانٍ", "l": "توفير الوقت", "l_en": "time saved", "n_en": "Hours → seconds" },
        { "n": "0", "l": "نسخ يدوي", "l_en": "manual copying" },
        { "n": ".exe", "l": "بدون تثبيت", "l_en": "no installation" }
      ],
      "title_en": "Layer Merge Tool",
      "subtitle_en": "Desktop tool that runs directly",
      "oneLiner_en": "Scattered layers and files become one organized layer in a single click.",
      "problem_en": "Combining layers by hand takes hours and introduces errors and duplicates.",
      "benefit_en": "Fast automated merging with a unified result, saving time and removing human error."
    },
    {
      "id": "p-curriculum",
      "featured": true,
      "category": "training",
      "demo": "curriculum",
      "title": "المنهاج المعتمد لنظم المعلومات الجغرافية",
      "subtitle": "منهاج كامل · 22 ورشة · امتحانات · دليل المدرب",
      "oneLiner": "حزمة تدريبية متكاملة تأخذ المتدرب من الصفر حتى مشروع GIS كامل.",
      "problem": "كثير من الدورات تشرح الأدوات منفصلة، فيخرج المتدرب دون قدرة على تنفيذ مشروع كامل.",
      "benefit": "منهاج مكتوب، 22 ورشة عملية بملفات بيانات جاهزة، امتحان نظري وعملي، دليل للمدرب، وبرنامج زمني للدورة.",
      "steps": [
        { "t": "الأساسيات", "d": "تهيئة المشروع والإحداثيات وإدخال البيانات.", "t_en": "Foundations", "d_en": "Project setup, coordinates and data entry." },
        { "t": "التطبيق", "d": "الجداول والترميز والاستعلام والتحليل والمعالجة.", "t_en": "Application", "d_en": "Tables, symbology, queries, analysis and processing." },
        { "t": "الإتقان", "d": "3D والإخراج والخريطة التفاعلية وفحص الجودة والامتحان.", "t_en": "Mastery", "d_en": "3D, map output, the interactive map, quality checks and the exam." }
      ],
      "tech": ["QGIS", "GeoPackage", "منهجية تدريب"],
      "modules": [
        { "t": "تهيئة المشروع والواجهة", "d": "إنشاء المشروع وفهم الواجهة والطبقات.", "t_en": "Project setup and interface", "d_en": "Create the project and understand the interface and layers." },
        { "t": "تحويل الإحداثيات", "d": "أنظمة الإحداثيات والتحويل بينها.", "t_en": "Coordinate transformation", "d_en": "Coordinate systems and converting between them." },
        { "t": "إدخال البيانات", "d": "إدخال النقاط من الجداول والملفات.", "t_en": "Data entry", "d_en": "Adding points from tables and files." },
        { "t": "طبقة المنشآت", "d": "إنشاء طبقة ورقمنة معالمها.", "t_en": "Facilities layer", "d_en": "Create a layer and digitize its features." },
        { "t": "جدول السمات والتعريب", "d": "إدارة الحقول وتعريب البيانات.", "t_en": "Attribute table and localization", "d_en": "Managing fields and localizing data into Arabic." },
        { "t": "الترميز والتسميات", "d": "التصنيف والرموز والتسميات.", "t_en": "Symbology and labels", "d_en": "Classification, symbols and labels." },
        { "t": "التصفية والاستعلام", "d": "الاستعلامات والتعابير والتحديد.", "t_en": "Filtering and queries", "d_en": "Queries, expressions and selection." },
        { "t": "حاسب الحقل", "d": "حساب القيم والتعابير.", "t_en": "Field calculator", "d_en": "Calculating values with expressions." },
        { "t": "الإحصاء والرسوم", "d": "الإحصاء الوصفي والمخططات.", "t_en": "Statistics and charts", "d_en": "Descriptive statistics and charts." },
        { "t": "الربط Join", "d": "ربط الجداول والطبقات.", "t_en": "Joins", "d_en": "Joining tables and layers." },
        { "t": "تصدير KMZ", "d": "التصدير لصيغ المشاركة.", "t_en": "KMZ export", "d_en": "Exporting to shareable formats." },
        { "t": "المعالجة الجغرافية", "d": "Buffer وClip وIntersect وغيرها.", "t_en": "Geoprocessing", "d_en": "Buffer, Clip, Intersect and more." },
        { "t": "الأدوات الهندسية", "d": "حساب الأطوال والمساحات والمراكز.", "t_en": "Geometry tools", "d_en": "Computing lengths, areas and centroids." },
        { "t": "أدوات التحليل", "d": "تحليل التوزع والكثافة.", "t_en": "Analysis tools", "d_en": "Distribution and density analysis." },
        { "t": "توحيد قاعدة البيانات", "d": "تنظيم البيانات في GeoPackage.", "t_en": "Database consolidation", "d_en": "Organizing the data in a GeoPackage." },
        { "t": "الإرجاع الجغرافي", "d": "Georeferencing للخرائط والصور.", "t_en": "Georeferencing", "d_en": "Georeferencing scanned maps and images." },
        { "t": "العرض ثلاثي الأبعاد", "d": "عرض التضاريس والمعالم بالأبعاد الثلاثة.", "t_en": "3D view", "d_en": "Displaying terrain and features in three dimensions." },
        { "t": "التخطيط والطباعة", "d": "Print Layout وإخراج الخرائط.", "t_en": "Layout and printing", "d_en": "Print Layout and map output." },
        { "t": "الخريطة التفاعلية", "d": "تصدير خريطة ويب تفاعلية.", "t_en": "Interactive map", "d_en": "Exporting an interactive web map." },
        { "t": "فحص جودة البيانات", "d": "كشف الأخطاء والقيم الناقصة.", "t_en": "Data quality checks", "d_en": "Finding errors and missing values." },
        { "t": "التوثيق وتنظيم المشروع", "d": "هيكلة الملفات والتوثيق.", "t_en": "Documentation and project structure", "d_en": "Organizing files and documenting the work." },
        { "t": "نموذج المعالجة", "d": "أتمتة الخطوات بـ Model Designer.", "t_en": "Processing model", "d_en": "Automating steps with the Model Designer." }
      ],
      "stats": [
        { "n": "22", "l": "ورشة عملية", "l_en": "hands-on workshops" },
        { "n": "2", "l": "امتحان نظري وعملي", "l_en": "theory & practical exams" },
        { "n": "5", "l": "دفعات متدربين", "l_en": "trainee cohorts" }
      ],
      "title_en": "Accredited GIS Curriculum",
      "subtitle_en": "Full curriculum · 22 workshops · exams · trainer’s guide",
      "oneLiner_en": "A complete training package that takes trainees from zero to a full GIS project.",
      "problem_en": "Many courses teach tools in isolation, so trainees finish without being able to deliver a complete project.",
      "benefit_en": "A written curriculum, 22 hands-on workshops with ready data files, a theory and a practical exam, a trainer’s guide and a course schedule.",
      "tech_en": ["QGIS", "GeoPackage", "Training methodology"]
    },
    {
      "id": "p-reports-course",
      "featured": false,
      "category": "training",
      "demo": "curriculum",
      "title": "دورة أساسيات تصميم التقارير",
      "subtitle": "كتاب تدريبي مصمم بالكامل",
      "oneLiner": "كيف تحوّل الأرقام والخرائط إلى تقرير يُقرأ في دقيقة ويُقنع صاحب القرار.",
      "problem": "التقارير المزدحمة تُخفي الرسالة الأساسية، والقارئ لا يملك وقتاً للبحث عنها.",
      "benefit": "كتاب من الأساس النظري حتى التطبيق في QGIS، مع أمثلة قبل/بعد وتمارين محلولة.",
      "steps": [
        { "t": "النظرية", "d": "مبادئ التسلسل البصري وتصميم الصفحة.", "t_en": "Theory", "d_en": "Principles of visual hierarchy and page design." },
        { "t": "التطبيق", "d": "الخرائط والمحتوى وأنواع التقارير في QGIS.", "t_en": "Application", "d_en": "Maps, content and report types in QGIS." },
        { "t": "التمرين", "d": "تمارين واقعية مع حلولها.", "t_en": "Practice", "d_en": "Realistic exercises with their solutions." }
      ],
      "tech": ["QGIS", "Print Layout", "Word", "تصميم"],
      "modules": [
        { "t": "المقدمة", "d": "لماذا يفشل التقرير وكيف ينجح.", "t_en": "Introduction", "d_en": "Why reports fail and how they succeed." },
        { "t": "الأساس النظري", "d": "الإدراك البصري والتسلسل وتخفيف الجهد الذهني.", "t_en": "Theoretical foundations", "d_en": "Visual perception, hierarchy and reducing mental effort." },
        { "t": "تصميم الصفحة", "d": "الشبكة والهوامش والخطوط والألوان.", "t_en": "Page design", "d_en": "Grid, margins, typefaces and colors." },
        { "t": "الخرائط في التقرير", "d": "اختيار الخريطة المناسبة للرسالة.", "t_en": "Maps in the report", "d_en": "Choosing the right map for the message." },
        { "t": "المحتوى", "d": "صياغة العناوين والأرقام والملخصات.", "t_en": "Content", "d_en": "Writing headlines, figures and summaries." },
        { "t": "التطبيق في QGIS", "d": "بناء التقرير خطوة بخطوة.", "t_en": "Application in QGIS", "d_en": "Building the report step by step." },
        { "t": "أنواع التقارير", "d": "يومي، شهري، تحليلي، ملخص تنفيذي.", "t_en": "Report types", "d_en": "Daily, monthly, analytical and executive-summary reports." },
        { "t": "الملحق والتمارين", "d": "تمارين محلولة ونماذج جاهزة.", "t_en": "Appendix and exercises", "d_en": "Solved exercises and ready-made templates." }
      ],
      "stats": [
        { "n": "8", "l": "فصول", "l_en": "chapters" },
        { "n": "2", "l": "دورتان مُخرّجتان", "l_en": "courses graduated" },
        { "n": "قبل/بعد", "l": "أمثلة مقارنة", "l_en": "comparison examples", "n_en": "Before/after" }
      ],
      "title_en": "Report Design Fundamentals Course",
      "subtitle_en": "A fully designed training book",
      "oneLiner_en": "How to turn numbers and maps into a report that is read in a minute and convinces the decision-maker.",
      "problem_en": "Crowded reports hide the main message, and readers have no time to search for it.",
      "benefit_en": "A book that goes from theory to application in QGIS, with before/after examples and solved exercises.",
      "tech_en": ["QGIS", "Print Layout", "Word", "Design"]
    },
    {
      "id": "p-poster",
      "featured": false,
      "category": "maps",
      "demo": "poster",
      "title": "الخرائط والتقارير المطبوعة",
      "subtitle": "إخراج احترافي عبر Print Layout",
      "oneLiner": "خرائط وتقارير تحليلية بقياسات كبيرة تُقرأ من النظرة الأولى.",
      "problem": "الخريطة المزدحمة تُربك القارئ، والمعلومة المهمة تضيع بين التفاصيل.",
      "benefit": "تسلسل بصري مدروس: عنوان واضح، خريطة رئيسية، مفتاح مختصر، ومؤشرات داعمة.",
      "steps": [
        { "t": "تحليل البيانات", "d": "اختيار المؤشر الأهم والرسالة الأساسية.", "t_en": "Analyze the data", "d_en": "Choose the key indicator and the core message." },
        { "t": "التصميم الكارتوغرافي", "d": "ألوان وتصنيف ورموز تخدم الرسالة.", "t_en": "Cartographic design", "d_en": "Colors, classification and symbols that serve the message." },
        { "t": "الإخراج", "d": "لوحة للطباعة بقياس كبير أو تقرير رقمي.", "t_en": "Output", "d_en": "A large-format print board or a digital report." }
      ],
      "tech": ["QGIS", "Print Layout", "Illustrator", "Photoshop"],
      "stats": [
        { "n": "فلكس", "l": "طباعة بقياس كبير", "l_en": "large-format printing", "n_en": "Banner" },
        { "n": "4", "l": "عناصر تسلسل بصري", "l_en": "visual hierarchy elements" },
        { "n": "عالية", "l": "دقة الإخراج", "l_en": "output resolution", "n_en": "High" }
      ],
      "title_en": "Printed Maps & Reports",
      "subtitle_en": "Professional output with Print Layout",
      "oneLiner_en": "Large-format maps and analytical reports that read at first glance.",
      "problem_en": "A crowded map confuses the reader, and the important information gets lost in the details.",
      "benefit_en": "A deliberate visual hierarchy: a clear title, a main map, a concise legend and supporting indicators."
    },
    {
      "id": "p-websites",
      "featured": true,
      "category": "design",
      "demo": "flow",
      "title": "المواقع الإلكترونية الحديثة",
      "subtitle": "HTML · CSS · JavaScript · React",
      "oneLiner": "مواقع سريعة وتفاعلية تشرح الفكرة في ثوانٍ وتعمل على كل الشاشات.",
      "problem": "كثير من المواقع بطيئة ومزدحمة، فيغادرها الزائر قبل أن يفهم ما تقدمه.",
      "benefit": "تسلسل بصري يخفف الجهد الذهني، تفاعل مدروس، أداء سريع، وعمل بدون إنترنت عند الحاجة. هذا الموقع نفسه مثال حي.",
      "steps": [
        { "t": "التخطيط", "d": "تحديد الجمهور والرسالة وترتيب الأقسام.", "t_en": "Planning", "d_en": "Define the audience and the message, and order the sections." },
        { "t": "التصميم والتطوير", "d": "واجهة متجاوبة وتفاعلات هادئة وكود نظيف.", "t_en": "Design and development", "d_en": "A responsive interface, calm interactions and clean code." },
        { "t": "الإطلاق", "d": "نشر الموقع وتسليم لوحة لإدارة المحتوى.", "t_en": "Launch", "d_en": "Publish the site and hand over a panel for managing content." }
      ],
      "tech": ["HTML", "CSS", "JavaScript", "React", "TypeScript", "GitHub Pages"],
      "stats": [
        { "n": "100%", "l": "متجاوب مع الشاشات", "l_en": "responsive on every screen" },
        { "n": "عربي + EN", "l": "دعم اللغتين", "n_en": "AR + EN", "l_en": "bilingual support" },
        { "n": "لوحة إدارة", "l": "لتحديث المحتوى", "n_en": "Admin panel", "l_en": "for updating content" }
      ],
      "title_en": "Modern Websites",
      "subtitle_en": "HTML · CSS · JavaScript · React",
      "oneLiner_en": "Fast, interactive websites that explain the idea in seconds and work on every screen.",
      "problem_en": "Many websites are slow and cluttered, so visitors leave before they understand what is on offer.",
      "benefit_en": "A visual hierarchy that reduces mental effort, thoughtful interaction, fast performance, and offline support when needed. This very site is a live example."
    },
    {
      "id": "p-identity",
      "featured": false,
      "category": "design",
      "demo": "flow",
      "title": "السير الذاتية والهويات البصرية",
      "subtitle": "تصميم · Illustrator · Photoshop",
      "oneLiner": "هوية واضحة وسيرة ذاتية تُقرأ في 6 ثوانٍ.",
      "problem": "السيرة المزدحمة والهوية غير المتناسقة تُضعف الانطباع الأول مهما كانت الخبرة قوية.",
      "benefit": "تسلسل بصري يقود العين لأهم المعلومات، وهوية موحّدة (شعار، ألوان، خطوط، قرطاسية) تمنح الجهة حضوراً احترافياً ثابتاً.",
      "steps": [
        { "t": "فهم الشخصية", "d": "جمع المعلومات وتحديد الرسالة والجمهور.", "t_en": "Understand the identity", "d_en": "Gather the information and define the message and audience." },
        { "t": "التصميم", "d": "الشعار والألوان والخطوط وتسلسل المعلومات.", "t_en": "Design", "d_en": "Logo, colors, typefaces and the order of information." },
        { "t": "التسليم", "d": "ملفات جاهزة للطباعة والويب مع دليل الاستخدام.", "t_en": "Delivery", "d_en": "Print- and web-ready files with a usage guide." }
      ],
      "tech": ["Illustrator", "Photoshop", "Word", "تسلسل بصري"],
      "stats": [
        { "n": "6 ثوانٍ", "l": "زمن القراءة الأولى للسيرة", "n_en": "6 seconds", "l_en": "first read of a CV" },
        { "n": "عربي + EN", "l": "نسختان", "n_en": "AR + EN", "l_en": "two versions" },
        { "n": "دليل", "l": "استخدام الهوية", "n_en": "Guide", "l_en": "identity usage" }
      ],
      "title_en": "CVs & Visual Identities",
      "subtitle_en": "Design · Illustrator · Photoshop",
      "oneLiner_en": "A clear identity and a CV that can be read in 6 seconds.",
      "problem_en": "A crowded CV or an inconsistent identity weakens the first impression, however strong the experience behind it.",
      "benefit_en": "A visual hierarchy that leads the eye to the most important information, and a unified identity (logo, colors, typefaces, stationery) that gives the organization a consistent, professional presence.",
      "tech_en": ["Illustrator", "Photoshop", "Word", "Visual hierarchy"]
    }
  ],

  /* category: dev | training | curriculum | career | data | design
     month: رقم الشهر 1-12 أو null إذا غير معروف */
  "achievements": [
    { "id": "a26-12-1", "year": 2026, "month": 12, "category": "dev", "title": "الإصدار 5.31 من مصدّر الخرائط التفاعلية", "desc": "تقنية البيانات المرئية: توليد فيديو إنفوغرافي تلقائياً من بيانات الخريطة نفسها؛ تقسيم زمني للأحداث، كاميرا تقترب من بؤرة كل فترة، ورسم الطبقات تدريجياً، وترجمة وخلاصة محسوبة من البيانات. مع تحسين العرض ثلاثي الأبعاد، ووضع عدم الاتصال يمنع الموارد الخارجية، ودعم MBTiles محلية.", "tags": ["PyQGIS","CesiumJS","فيديو البيانات"], "title_en": "Interactive Map Exporter release 5.31", "desc_en": "Data storytelling: an infographic video generated automatically from the map’s own data, with events split into time periods, a camera that zooms to the focus of each period, layers drawn progressively, and captions and a summary computed from the data. Also an improved 3D view, an offline mode that blocks external resources, and support for local MBTiles.", "tags_en": ["PyQGIS","CesiumJS","Data video"] },
    { "id": "a26-12-2", "year": 2026, "month": 12, "category": "dev", "title": "النسخة المقيّدة Lite 1.7", "desc": "واجهة أبسط، خرائط أساس متعددة، وزر نهار/ليل تحت أدوات التكبير.", "tags": ["PyQGIS","Leaflet"], "title_en": "Lite Edition 1.7", "desc_en": "A simpler interface, multiple basemaps, and a day/night toggle under the zoom controls." },
    { "id": "a26-12-3", "year": 2026, "month": 12, "category": "dev", "title": "استوديو الخرائط الميدانية Field Studio", "desc": "تطبيق سطح مكتب لمسي للعروض التقديمية وقصص الخرائط: رسم مسارات بالإصبع، تحريك العناصر، شريط زمني ومجسمات 3D.", "tags": ["Electron","Three.js"], "title_en": "Field Studio map app", "desc_en": "A touch-screen desktop app for presentations and map stories: finger-drawn paths, moving items, a timeline and 3D models." },
    { "id": "a26-12-4", "year": 2026, "month": 12, "category": "dev", "title": "إطلاق الموقع الشخصي التفاعلي", "desc": "موقع سيرة ذاتية تفاعلي بعروض حية للأدوات ولوحة لإدارة الإنجازات، منشور على GitHub Pages.", "tags": ["JavaScript","GitHub Pages"], "title_en": "Launched my interactive personal website", "desc_en": "An interactive CV website with live tool demos and a panel for managing achievements, published on GitHub Pages." },
    { "id": "a26-11-1", "year": 2026, "month": 11, "category": "curriculum", "title": "المنهاج المعتمد لنظم المعلومات الجغرافية", "desc": "منهاج كامل مع 22 ورشة عملية، امتحان نظري وعملي، دليل المدرب وبرنامج الدورة.", "tags": ["QGIS","منهاج"], "title_en": "Accredited GIS Curriculum", "desc_en": "A complete curriculum with 22 hands-on workshops, a theory and a practical exam, a trainer’s guide and a course schedule.", "tags_en": ["QGIS","Curriculum"] },
    { "id": "a26-11-2", "year": 2026, "month": 11, "category": "curriculum", "title": "كتاب دورة أساسيات تصميم التقارير", "desc": "كتاب تدريبي من 8 فصول مع أمثلة قبل/بعد وتمارين محلولة.", "tags": ["تصميم","تقارير"], "title_en": "Report Design Fundamentals course book", "desc_en": "An 8-chapter training book with before/after examples and solved exercises.", "tags_en": ["Design","Reports"] },
    { "id": "a26-11-3", "year": 2026, "month": 11, "category": "dev", "title": "إضافة أدوات التحرير الذكية Smart Edit Tools", "desc": "التتبع الذكي والقص وتعبئة الفراغات وأدوات الخطوط، متوافقة مع Qt6.", "tags": ["PyQGIS","Qt6"], "title_en": "Smart Edit Tools plugin", "desc_en": "Smart tracing, cutting, gap filling and line tools, compatible with Qt6." },
    { "id": "a26-11-4", "year": 2026, "month": 11, "category": "dev", "title": "إطلاق النسخة المقيّدة Lite من مصدّر الخرائط", "desc": "قياس، تحديد باللاسو، بحث عربي ذكي، مكتبة 33 أيقونة ومفتاح للخريطة.", "tags": ["PyQGIS","JavaScript"], "title_en": "Launch of the Map Exporter Lite Edition", "desc_en": "Measurement, lasso selection, smart Arabic search, a 33-icon library and a map legend." },
    { "id": "a26-11-5", "year": 2026, "month": 11, "category": "dev", "title": "الفيديو الإنفوغرافي والتقرير الاحترافي في مصدّر الخرائط", "desc": "الإصدارات 5.12 حتى 5.28: فيديو MP4 يُولَّد من بيانات الخريطة بتجميع يومي أو أسبوعي أو شهري، مع تنظيف البيانات قبل العرض، ومشهد للسياق الجغرافي يرسم المسارات والمساحات، وتصدير سريع، وتقارير بثيم الخريطة.", "tags": ["JavaScript","MP4"], "title_en": "Infographic video and professional report in the Map Exporter", "desc_en": "Releases 5.12 to 5.28: an MP4 video generated from the map data with daily, weekly or monthly grouping, data cleaning before display, a geographic context scene that draws routes and areas, fast export, and reports styled with the map theme." },
    { "id": "a26-10-1", "year": 2026, "month": 10, "category": "data", "title": "نظام تحليل ومتابعة الطلبات", "desc": "تطبيق React وTypeScript يحسب مراحل الزمن ويعرض المؤشرات والخريطة مع تنبيه مرئي عند تجاوز المهلة.", "tags": ["React","TypeScript"], "title_en": "Service Request Analysis & Follow-up System", "desc_en": "A React and TypeScript app that computes time stages and shows indicators and a map with a visual alert when a deadline is exceeded." },
    { "id": "a26-10-2", "year": 2026, "month": 10, "category": "dev", "title": "الإصدار المميز 5.7 من مصدّر الخرائط", "desc": "تحليل الجودة والتصنيف اللوني وخط قمرة العربي والتشفير الموثّق.", "tags": ["PyQGIS","AES-GCM"], "title_en": "Map Exporter Premium Edition 5.7", "desc_en": "Quality analysis, color classification, the Qomra Arabic typeface and authenticated encryption." },
    { "id": "a26-08-1", "year": 2026, "month": 8, "category": "data", "title": "نظام التتبع اللحظي", "desc": "خادم FastAPI يستقبل المواقع ويخزنها مكانياً في PostGIS ويحدثها فوراً.", "tags": ["FastAPI","PostGIS"], "title_en": "Real-Time Tracking System", "desc_en": "A FastAPI server that receives locations, stores them spatially in PostGIS and updates them instantly." },
    { "id": "a26-08-2", "year": 2026, "month": 8, "category": "dev", "title": "محاكي سير العمل · مرحلة التأسيس", "desc": "بناء معمارية نظيفة بطبقات منفصلة مع اختبارات آلية، تمهيداً للمحاكاة والتحليل.", "tags": ["Python","Clean Architecture"], "title_en": "Workflow Simulator · foundation phase", "desc_en": "A clean, layered architecture with automated tests, laying the groundwork for simulation and analysis." },
    { "id": "a26-07-1", "year": 2026, "month": 7, "category": "dev", "title": "برنامج دمج الطبقات", "desc": "أداة سطح مكتب تدمج الطبقات المتفرقة في طبقة واحدة بضغطة زر.", "tags": ["Python"], "title_en": "Layer Merge Tool", "desc_en": "A desktop tool that merges scattered layers into a single layer with one click." },
    { "id": "a26-00-1", "year": 2026, "month": null, "category": "training", "title": "تخريج دورتين في تصميم التقارير التفاعلية", "desc": "تدريب المشاركين على بناء تقارير ولوحات تفاعلية.", "tags": ["تدريب"], "title_en": "Graduated two Interactive Report Design courses", "desc_en": "Trained participants to build interactive reports and dashboards.", "tags_en": ["Training"] },
    { "id": "a25-00-1", "year": 2025, "month": null, "category": "career", "title": "تولّي مسؤولية مكتب إدارة قواعد البيانات", "desc": "الإشراف على المكتب وتنظيم سير العمل وضمان دقة البيانات وتحديثها.", "tags": ["إدارة البيانات"], "title_en": "Took charge of the Database Management Office", "desc_en": "Supervising the office, organizing its workflow and keeping the data accurate and up to date.", "tags_en": ["Data management"] },
    { "id": "a25-00-2", "year": 2025, "month": null, "category": "training", "title": "بدء تدريب دفعات المتدربين على QGIS", "desc": "تدريب 5 دفعات على QGIS وExcel وWord مع مشاريع عملية وتقييم مستمر.", "tags": ["QGIS","تدريب"], "title_en": "Started training cohorts in QGIS", "desc_en": "Trained 5 cohorts in QGIS, Excel and Word with hands-on projects and continuous assessment.", "tags_en": ["QGIS","Training"] },
    { "id": "a19-00-1", "year": 2019, "month": null, "category": "design", "title": "بدء العمل الحر في تصميم السير الذاتية", "title_en": "Started freelance CV design", "desc": "تصميم سير ذاتية احترافية بتسلسل بصري واضح، تطوّر لاحقاً إلى الهويات البصرية والمواقع الإلكترونية.", "desc_en": "Designing professional CVs with a clear visual hierarchy, later expanding into visual identities and websites.", "tags": ["تصميم", "Illustrator"], "tags_en": ["Design", "Illustrator"] }
  ]
};
