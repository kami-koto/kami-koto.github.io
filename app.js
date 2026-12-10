(() => {
  // Detect Apple / macOS / Safari for boosted Liquid Glass vibrancy
  const ua = navigator.userAgent || "";
  const isApple = /Macintosh|Mac OS X|iPhone|iPad|iPod/i.test(ua);
  if (isApple) {
    document.documentElement.classList.add("apple-glass");
  }

  // -------------------------------------------------------
  // Translations: DE (Schweizer Hochdeutsch, strictly ss), EN, UK
  // -------------------------------------------------------
  const i18n = {
    de: {
      docTitle: "Daniil Anhurets - Systemtechnik, 3D-CAD & Daten-Workflows",
      "nav.home": "Übersicht",
      "nav.projects": "Projekte",
      "nav.skills": "Kompetenzen",
      "nav.timeline": "Werdegang",
      "nav.contact": "Kontakt",
      "theme.toPaper": "Paper",
      "theme.toDark": "Dark",
      "hero.badge": "Verfügbar für Einstieg, Praktikum & Lehrstelle Informatiker EFZ · Schutzstatus S (CH)",
      "hero.title": "Daniil Anhurets - Systemtechnik, 3D-CAD & Daten-Workflows",
      "hero.subtitle": "Technischer Allrounder in der Region Zürich mit praktischem Fokus auf PC-Hardware, Windows-Systemoptimierung, parametrische 3D-CAD-Konstruktion (Fusion 360) und strukturierte Datenverarbeitung.",
      "hero.ctaProjects": "Projekte & 3D-Modelle ansehen",
      "hero.ctaContact": "Kontakt & Dossier",
      "home.card1Tag": "01 · PROJEKTE & 3D",
      "home.card1Title": "Praxisnahe Technik & 3D-CAD",
      "home.card1Desc": "Interaktive 3D-Ansicht eigener Fusion-360-Teile (Stream Deck Halterung, Maus-Bauteil), GitHub-Debugging (DPI & OCR), Hardware-Telemetrie und lokale LLMs.",
      "home.card2Tag": "02 · KOMPETENZEN",
      "home.card2Title": "System- & Tool-Stack",
      "home.card2Desc": "Workstation-Montage und Troubleshooting, Windows 11 (inkl. Enterprise LTSC), Netzwerkgrundlagen, FDM-3D-Druck sowie strukturierte Datenhaltung.",
      "home.card3Tag": "03 · WERDEGANG",
      "home.card3Title": "Ausbildung & Schnuppertage",
      "home.card3Desc": "ICT-Schnuppertage bei UBS und PwC Zürich, Futurecoders Web-Kurs, START! Berufsbildung an der EB Zürich («sehr gut erreicht» in ICT) sowie BVJ in Uster.",
      "home.ctaMeta": "REGION ZÜRICH · 8127 FORCH · SCHUTZSTATUS S",
      "home.ctaText": "Offen für IT 1st Level Support, Hardware-Rollout, Technik & Montage, 3D-CAD sowie Lehrstelle Informatiker EFZ.",
      "home.ctaBtn": "Direkt kontaktieren",
      "projects.eyebrow": "AUSGEWÄHLTE ARBEITEN · 01 - 05",
      "projects.title": "Projekte & Technische Umsetzung",
      "projects.desc": "Dokumentierte Eigenprojekte aus 3D-Konstruktion, Debugging, Systemtechnik und Daten-Automatisierung.",
      "viewer.mouseTab": "Maus-Teil",
      "viewer.hint": "Ziehen zum Drehen · Scroll = Zoom",
      "viewer.expand": "Vollbild ⤢",
      "viewer.close": "Schliessen ✕",
      "p1.tag": "3D-CAD · Prototyping · FDM-Druck",
      "p1.title": "Parametrische 3D-Konstruktion (Autodesk Fusion 360)",
      "p1.desc": "Entwicklung funktionaler Bauteile und Halterungen für Peripherie von Grund auf (u. a. Monitor-Halterung für Elgato Stream Deck MK.2 und Maus-Komponenten). Massgenaue parametrische Konstruktion sowie Vorbereitung und Slicing für den FDM-3D-Druck (Bambu Lab).",
      "p2.tag": "Open-Source Fork · Debugging & OCR",
      "p2.title": "Flea-Tooltip - DPI-Skalierung & Mehrsprachigkeit (GitHub)",
      "p2.desc": "Anpassung und Fehlerbehebung eines bestehenden Overlay-Tools auf GitHub. Korrektur der Bildschirmkoordinaten-Berechnung bei 150 % Windows-DPI-Skalierung sowie Erweiterung der Texterkennung (OCR) um mehrsprachige Zeichensätze.",
      "p2.cta": "GitHub Profil öffnen",
      "p3.tag": "Hardware · Telemetrie · Windows",
      "p3.title": "PC-Systemtechnik, Undervolting & Stabilitätsanalyse",
      "p3.desc": "Aufbau von Workstations von Grund auf, Komponentendiagnose und thermische Optimierung. Spannungs- und Taktoptimierung (GPU/CPU) sowie Verifizierung der Systemstabilität und Frametime-Konstanz mittels 3DMark und CapFrameX. Konfiguration von Windows 11 Enterprise LTSC und Heimnetzwerken.",
      "p4.tag": "Datenbanken · Automation · Archive",
      "p4.title": "Strukturierte Datenverwaltung & Scripting",
      "p4.desc": "Aufbau und Pflege strukturierter Wissens- und Mediendatenbanken in Obsidian (hunderte Einträge, YAML-Metadaten, Dataview-Abfragen). Automatisierung von Export- und Dateiprozessen mit Python und PowerShell sowie Integritätsprüfung grosser digitaler Archive.",
      "p5.tag": "Lokale KI · GPU-Inferenz",
      "p5.title": "Lokaler Betrieb von Open-Source-Sprachmodellen",
      "p5.desc": "Installation, Konfiguration und Optimierung lokaler LLMs auf eigener GPU-Hardware (llama.cpp, CUDA). Strukturierte Prompt-Workflows zur Unterstützung technischer Analysen und Dokumentation.",
      "skills.eyebrow": "TECHNISCHES PROFIL",
      "skills.title": "Kompetenzen & Tools",
      "skills.fAll": "Alle",
      "skills.fHw": "Hardware",
      "skills.fCad": "3D-CAD",
      "skills.fData": "Daten & KI",
      "skills.fLang": "Sprachen",
      "skills.c1Title": "Hardware & Systeme",
      "skills.c1i1": "Workstation-Montage & Troubleshooting",
      "skills.c1i2": "Windows 11 (inkl. Enterprise LTSC)",
      "skills.c1i3": "Netzwerkgrundlagen & Router-Konfiguration",
      "skills.c1i4": "3DMark & CapFrameX (Telemetrie / Frametimes)",
      "skills.c1i5": "MSI Afterburner (Undervolting & Lüfterkurven)",
      "skills.c2Title": "3D-CAD & Fertigung",
      "skills.c2i1": "Autodesk Fusion 360 (parametrisch)",
      "skills.c2i2": "FDM 3D-Druck (Bambu Lab)",
      "skills.c2i3": "Bambu Studio (Slicing & Materialprofile)",
      "skills.c2i4": "Funktionales Prototyping & Halterungen",
      "skills.c2i5": "Export-Workflows (STEP, 3MF, GLB, STL)",
      "skills.c3Title": "Daten, Scripting & KI",
      "skills.c3i1": "Obsidian (Dataview, YAML-Metadaten)",
      "skills.c3i2": "Python & PowerShell (Grundlagen / Automation)",
      "skills.c3i3": "llama.cpp / CUDA (lokale LLM-Inferenz)",
      "skills.c3i4": "HTML5 & CSS3 (Grundlagen)",
      "skills.c3i5": "GitHub & strukturierte Dokumentation",
      "skills.c4Title": "Sprachen",
      "skills.c4i1": "Deutsch B1.2 (Abendkurs, sicheres technisches Verständnis)",
      "skills.c4i2": "Englisch B2.2 Lesen / B1.1 Sprechen",
      "skills.c4i3": "Ukrainisch (Muttersprache)",
      "skills.c4i4": "Russisch (Muttersprache)",
      "timeline.eyebrow": "AUSBILDUNG & SCHNUPPERTAGE",
      "timeline.title": "Werdegang & Praxiseinblicke",
      "timeline.desc": "Schulische Vorbildung in Automatisierungstechnik und IT sowie praktische Einblicke in Schweizer Unternehmen.",
      "t1.date": "10.2026 - aktuell",
      "t1.title": "Intensiv-Abendkurs Deutsch (Niveau B1.2)",
      "t1.org": "Italk Sprachschule, Zürich",
      "t1.desc": "Gezielter Ausbau von Grammatik, schriftlichem Ausdruck und mündlicher Kommunikation im beruflichen Umfeld.",
      "t2.title": "Website Development Kurs (15 Stunden)",
      "t2.org": "Futurecoders, Zürich",
      "t2.desc": "Aufbau einer eigenen statischen Website mit HTML5, CSS3 und Grundlagen in JavaScript in Replit; logische Ordnerstruktur und Navigation.",
      "t3.title": "ICT-Schnuppertage (Applikations- & Plattformentwicklung)",
      "t3.org": "UBS Zürich (25.11.2026) & PwC Zürich (19.11.2026)",
      "t3.desc": "Praktische Aufgaben aus dem ICT-Lehralltag: Code-Debugging, Testen von Applikationen, Behebung von Netzwerkproblemen und Hardware-Analyse.",
      "t4.title": "Programm START! Berufsbildung",
      "t4.org": "EB Zürich, Kantonale Schule für Berufsbildung",
      "t4.desc": "Bewertung Q4/2025: «sehr gut erreicht» in ICT, Arbeiten in der Schweiz, Lernwerkstatt sowie Lern- und Arbeitstechniken; Mathematik Level 2-3.",
      "t5.title": "Schnupperlehre Printmedienpraktiker EBA",
      "t5.org": "IDEEL AG, Stäfa",
      "t5.desc": "Praktischer Einblick in betriebliche Abläufe; Gesamtbewertung «gut geeignet» mit Rückmeldung zu schneller Auffassungsgabe und sauberer Arbeitsweise.",
      "t6.title": "Praktisches Berufsvorbereitungsjahr (Profil GHH)",
      "t6.org": "Berufswahlschule Uster (BWS Uster)",
      "t6.desc": "Mathematik Niveau e (Note 6), Englisch Niveau B1, Berufspraxis sowie Berufskurs Verkauf, Medien und Logistik.",
      "t7.title": "Allgemeine mittlere Bildung (Automatisierungstechnik & IT)",
      "t7.org": "Fachschule für Verkehrsinfrastruktur, Mykolajiw (UA)",
      "t7.desc": "Schwerpunkte: Informatik, Computertechnik und Programmierung, Elektrotechnik, Physik sowie Technische und Computergrafik.",
      "contact.eyebrow": "DIREKTKONTAKT & DOSSIER",
      "contact.title": "Kontakt & Unterlagen",
      "contact.lead": "Offen für Positionen im Bereich IT 1st Level Support, Hardware-Rollout, Technik & Montage, 3D-CAD sowie für eine Lehrstelle als Informatiker EFZ im Raum Zürich. Vollständige Zeugnisse, Teilnahmebestätigungen und Referenzen sende ich gerne auf Anfrage zu.",
      "contact.mName": "NAME",
      "contact.mLoc": "STANDORT",
      "contact.vLoc": "8127 Forch (Region Zürich)",
      "contact.mPermit": "ARBEITSBEWILLIGUNG",
      "contact.vPermit": "Schutzstatus S (ohne Kontingente, Online-Meldung)",
      "contact.btnSend": "E-Mail senden",
      "contact.btnCopy": "E-Mail kopieren",
      "contact.copied": "Kopiert!",
      "pager.toSkills": "Weiter: Kompetenzen",
      "pager.toTimeline": "Weiter: Werdegang",
      "pager.toContact": "Weiter: Kontakt",
      "pager.toHome": "Zurück zur Übersicht",
      "footer.left": "Daniil Anhurets · Region Zürich",
      "footer.right": "Systemtechnik · 3D-CAD · Daten-Workflows"
    },
    en: {
      docTitle: "Daniil Anhurets - Systems Tech, 3D CAD & Data Workflows",
      "nav.home": "Overview",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.timeline": "Background",
      "nav.contact": "Contact",
      "theme.toPaper": "Paper",
      "theme.toDark": "Dark",
      "hero.badge": "Available for Entry-Level Roles, Internships & Informatiker EFZ Apprenticeship · Permit S (CH)",
      "hero.title": "Daniil Anhurets - Systems Tech, 3D CAD & Data Workflows",
      "hero.subtitle": "Hands-on technical generalist in the Zurich area focusing on PC hardware, Windows system tuning, parametric 3D CAD design (Fusion 360), and structured data workflows.",
      "hero.ctaProjects": "View Projects & 3D Models",
      "hero.ctaContact": "Contact & Dossier",
      "home.card1Tag": "01 · PROJECTS & 3D",
      "home.card1Title": "Applied Tech & 3D CAD",
      "home.card1Desc": "Interactive 3D viewer for custom Fusion 360 parts (Stream Deck mount, mouse component), GitHub debugging (DPI & OCR), workstation telemetry, and local LLMs.",
      "home.card2Tag": "02 · SKILLS",
      "home.card2Title": "Systems & Tool Stack",
      "home.card2Desc": "Workstation assembly and diagnostics, Windows 11 (incl. Enterprise LTSC), networking basics, FDM 3D printing, and structured data management.",
      "home.card3Tag": "03 · BACKGROUND",
      "home.card3Title": "Education & Trial Days",
      "home.card3Desc": "ICT trial days at UBS and PwC Zurich, Futurecoders web course, START! Berufsbildung at EB Zurich (top marks in ICT), and BVJ in Uster.",
      "home.ctaMeta": "ZURICH AREA · 8127 FORCH · PERMIT S",
      "home.ctaText": "Open to IT 1st Level Support, Hardware Rollout, Technical Assembly, 3D CAD, and Informatiker EFZ apprenticeships.",
      "home.ctaBtn": "Get in Touch",
      "projects.eyebrow": "SELECTED WORK · 01 - 05",
      "projects.title": "Projects & Technical Execution",
      "projects.desc": "Documented hands-on projects covering 3D CAD modeling, debugging, system engineering, and data automation.",
      "viewer.mouseTab": "Mouse Part",
      "viewer.hint": "Drag to Orbit · Scroll to Zoom",
      "viewer.expand": "Expand ⤢",
      "viewer.close": "Close ✕",
      "p1.tag": "3D CAD · Prototyping · FDM Printing",
      "p1.title": "Parametric 3D CAD Design (Autodesk Fusion 360)",
      "p1.desc": "From-scratch design of functional parts and peripheral mounts (including an Elgato Stream Deck MK.2 monitor bracket and custom mouse components). Parametric history modeling and FDM slicing for Bambu Lab printers.",
      "p2.tag": "Open-Source Fork · Debugging & OCR",
      "p2.title": "Flea-Tooltip - DPI Scaling & Multilingual OCR (GitHub)",
      "p2.desc": "Debugging and extending an existing overlay tool on GitHub. Fixed screen-coordinate drift under 150% Windows DPI scaling and expanded OCR text recognition for multilingual character sets.",
      "p2.cta": "Open GitHub Profile",
      "p3.tag": "Hardware · Telemetry · Windows",
      "p3.title": "PC Hardware, Undervolting & Stability Analysis",
      "p3.desc": "Custom workstation builds from scratch, component diagnostics, and thermal tuning. GPU/CPU voltage-frequency optimization validated for stability and frametime consistency via 3DMark and CapFrameX. Windows 11 Enterprise LTSC and home networking setup.",
      "p4.tag": "Databases · Automation · Archives",
      "p4.title": "Structured Data Management & Scripting",
      "p4.desc": "Designing and maintaining large structured Obsidian vaults (hundreds of entries, YAML schemas, Dataview queries). Export and file workflow automation with Python and PowerShell, plus integrity verification for large digital archives.",
      "p5.tag": "Local AI · GPU Inference",
      "p5.title": "Local Deployment of Open-Source LLMs",
      "p5.desc": "Installing, configuring, and tuning local open-source language models on dedicated GPU hardware (llama.cpp, CUDA). Structured prompt workflows supporting technical analysis and documentation.",
      "skills.eyebrow": "TECHNICAL PROFILE",
      "skills.title": "Skills & Tools",
      "skills.fAll": "All",
      "skills.fHw": "Hardware",
      "skills.fCad": "3D CAD",
      "skills.fData": "Data & AI",
      "skills.fLang": "Languages",
      "skills.c1Title": "Hardware & Systems",
      "skills.c1i1": "Workstation Assembly & Troubleshooting",
      "skills.c1i2": "Windows 11 (incl. Enterprise LTSC)",
      "skills.c1i3": "Networking Basics & Router Setup",
      "skills.c1i4": "3DMark & CapFrameX (Telemetry / Frametimes)",
      "skills.c1i5": "MSI Afterburner (Undervolting & Fan Curves)",
      "skills.c2Title": "3D CAD & Manufacturing",
      "skills.c2i1": "Autodesk Fusion 360 (Parametric)",
      "skills.c2i2": "FDM 3D Printing (Bambu Lab)",
      "skills.c2i3": "Bambu Studio (Slicing & Material Profiles)",
      "skills.c2i4": "Functional Prototyping & Mounts",
      "skills.c2i5": "Export Workflows (STEP, 3MF, GLB, STL)",
      "skills.c3Title": "Data, Scripting & AI",
      "skills.c3i1": "Obsidian (Dataview, YAML Metadata)",
      "skills.c3i2": "Python & PowerShell (Basics / Automation)",
      "skills.c3i3": "llama.cpp / CUDA (Local LLM Inference)",
      "skills.c3i4": "HTML5 & CSS3 (Fundamentals)",
      "skills.c3i5": "GitHub & Technical Documentation",
      "skills.c4Title": "Languages",
      "skills.c4i1": "German B1.2 (Evening course, solid technical comprehension)",
      "skills.c4i2": "English B2.2 Reading / B1.1 Speaking",
      "skills.c4i3": "Ukrainian (Native)",
      "skills.c4i4": "Russian (Native)",
      "timeline.eyebrow": "EDUCATION & TRIAL DAYS",
      "timeline.title": "Background & Practical Experience",
      "timeline.desc": "Academic foundation in automation and IT combined with hands-on trial days at Swiss companies.",
      "t1.date": "10.2026 - present",
      "t1.title": "Intensive Evening German Course (Level B1.2)",
      "t1.org": "Italk Sprachschule, Zurich",
      "t1.desc": "Focused improvement in grammar, written expression, and spoken communication for workplace contexts.",
      "t2.title": "Website Development Course (15 Hours)",
      "t2.org": "Futurecoders, Zurich",
      "t2.desc": "Built a static website with HTML5, CSS3, and JavaScript fundamentals in Replit; structured folder hierarchy and navigation.",
      "t3.title": "ICT Trial Days (Application & Platform Development)",
      "t3.org": "UBS Zurich (25.11.2026) & PwC Zurich (19.11.2026)",
      "t3.desc": "Practical apprenticeship tasks: debugging code, testing applications, resolving network issues, and inspecting hardware.",
      "t4.title": "Programm START! Berufsbildung",
      "t4.org": "EB Zurich, Cantonal School for Vocational Education",
      "t4.desc": "Q4/2025 rating: highest mark («sehr gut erreicht») in ICT, Swiss workplace prep, learning workshop, and work techniques; Math Level 2-3.",
      "t5.title": "Trial Day - Print Media Specialist EBA",
      "t5.org": "IDEEL AG, Stäfa",
      "t5.desc": "Hands-on insight into production workflows; rated «well suited» with strong feedback on fast comprehension and clean execution.",
      "t6.title": "Practical Pre-Vocational Year (BVJ, Profile GHH)",
      "t6.org": "Berufswahlschule Uster (BWS Uster)",
      "t6.desc": "Mathematics extended level (Grade 6/6), English B1, vocational practice, and Media/Logistics coursework.",
      "t7.title": "Secondary Technical Education (Automation & IT)",
      "t7.org": "College of Transport Infrastructure, Mykolaiv (UA)",
      "t7.desc": "Core subjects: Computer Science, Computer Engineering & Programming, Electrical Engineering, Physics, and Technical/CAD Graphics.",
      "contact.eyebrow": "DIRECT CONTACT & DOSSIER",
      "contact.title": "Contact & Documents",
      "contact.lead": "Open to roles in IT 1st Level Support, Hardware Rollout, Technical Assembly, 3D CAD, and Informatiker EFZ apprenticeships in the Zurich region. Full certificates, confirmations, and references are available on request.",
      "contact.mName": "NAME",
      "contact.mLoc": "LOCATION",
      "contact.vLoc": "8127 Forch (Zurich Region, CH)",
      "contact.mPermit": "WORK PERMIT",
      "contact.vPermit": "Protection Status S (No quotas, simple online registration)",
      "contact.btnSend": "Send Email",
      "contact.btnCopy": "Copy Email",
      "contact.copied": "Copied!",
      "pager.toSkills": "Next: Skills",
      "pager.toTimeline": "Next: Background",
      "pager.toContact": "Next: Contact",
      "pager.toHome": "Back to Overview",
      "footer.left": "Daniil Anhurets · Zurich Region",
      "footer.right": "Systems Tech · 3D CAD · Data Workflows"
    },
    uk: {
      docTitle: "Данііл Ангурець - Системна техніка, 3D-CAD та дані",
      "nav.home": "Огляд",
      "nav.projects": "Проєкти",
      "nav.skills": "Навички",
      "nav.timeline": "Досвід",
      "nav.contact": "Контакт",
      "theme.toPaper": "Папір",
      "theme.toDark": "Темна",
      "hero.badge": "Відкритий до старту, практики та Lehrstelle Informatiker EFZ · Статус S (Швейцарія)",
      "hero.title": "Данііл Ангурець - Системна техніка, 3D-CAD та автоматизація даних",
      "hero.subtitle": "Технічний спеціаліст у регіоні Цюрих із практичним фокусом на ПК-залізі, оптимізації Windows, параметричному 3D-моделюванні (Fusion 360) та структурованій роботі з даними.",
      "hero.ctaProjects": "Дивитись проєкти та 3D-моделі",
      "hero.ctaContact": "Контакт і документи",
      "home.card1Tag": "01 · ПРОЄКТИ ТА 3D",
      "home.card1Title": "Практичні проєкти та 3D-CAD",
      "home.card1Desc": "Інтерактивний 3D-перегляд власних деталей із Fusion 360 (кріплення Stream Deck, деталь миші), дебаггінг на GitHub (DPI та OCR), телеметрія заліза та локальні LLM.",
      "home.card2Tag": "02 · НАВИЧКИ",
      "home.card2Title": "Стек систем та інструментів",
      "home.card2Desc": "Збірка та діагностика робочих станцій, Windows 11 (включно з Enterprise LTSC), основи мереж, FDM 3D-друк і систематизація баз даних.",
      "home.card3Tag": "03 · ДОСВІД І ОСВІТА",
      "home.card3Title": "Навчання та практичні дні",
      "home.card3Desc": "ICT-Schnuppertage в UBS та PwC Zürich, веб-курс Futurecoders, програма START! в EB Zürich (найвища оцінка з ICT) та BVJ в Uster.",
      "home.ctaMeta": "РЕГІОН ЦЮРИХ · 8127 FORCH · СТАТУС S",
      "home.ctaText": "Розглядаю позиції IT 1st Level Support, Hardware-Rollout, монтаж/електроніка, 3D-CAD та Lehrstelle Informatiker EFZ.",
      "home.ctaBtn": "Написати напряму",
      "projects.eyebrow": "ВИБРАНІ РОБОТИ · 01 - 05",
      "projects.title": "Проєкти та технічна реалізація",
      "projects.desc": "Задокументовані власні проєкти з 3D-конструювання, дебаггінгу, системної техніки та автоматизації даних.",
      "viewer.mouseTab": "Деталь миші",
      "viewer.hint": "Тягни для обертання · Колесо = зум",
      "viewer.expand": "На весь екран ⤢",
      "viewer.close": "Закрити ✕",
      "p1.tag": "3D-CAD · Прототипування · FDM-друк",
      "p1.title": "Параметричне 3D-моделювання (Autodesk Fusion 360)",
      "p1.desc": "Проєктування функціональних деталей та кріплень для периферії з нуля (зокрема кріплення на монітор для Elgato Stream Deck MK.2 та елементи миші). Точна параметрична історія та підготовка до FDM 3D-друку (Bambu Lab).",
      "p2.tag": "Open-Source форк · Дебаггінг і OCR",
      "p2.title": "Flea-Tooltip - Масштабування DPI та мультимовний OCR (GitHub)",
      "p2.desc": "Доопрацювання та виправлення багів готового оверлей-інструменту на GitHub. Виправлення розрахунку координат екрана при 150% масштабуванні Windows DPI та розширення розпізнавання тексту (OCR) на кілька мов.",
      "p2.cta": "Відкрити GitHub профіль",
      "p3.tag": "Залізо · Телеметрія · Windows",
      "p3.title": "ПК-системотехніка, андервольтинг та аналіз стабільності",
      "p3.desc": "Збірка робочих станцій з нуля, діагностика комплектуючих і термічна оптимізація. Налаштування кривої напруги/частот GPU та CPU з перевіркою стабільності й рівності фреймтайму через 3DMark та CapFrameX. Налаштування Windows 11 Enterprise LTSC і домашніх мереж.",
      "p4.tag": "Бази даних · Автоматизація · Архіви",
      "p4.title": "Структуроване керування даними та скриптинг",
      "p4.desc": "Створення та підтримка великих структурованих баз у Obsidian (сотні записів, YAML-схеми, Dataview-запити). Автоматизація експорту та роботи з файлами на Python і PowerShell, перевірка цілісності великих цифрових архівів.",
      "p5.tag": "Локальний ШІ · GPU-інференс",
      "p5.title": "Локальний запуск Open-Source мовних моделей",
      "p5.desc": "Встановлення, конфігурація та оптимізація локальних LLM на власному GPU (llama.cpp, CUDA). Структуровані промпт-воркфлоу для технічного аналізу та документації.",
      "skills.eyebrow": "ТЕХНІЧНИЙ ПРОФІЛЬ",
      "skills.title": "Навички та інструменти",
      "skills.fAll": "Усі",
      "skills.fHw": "Залізо",
      "skills.fCad": "3D-CAD",
      "skills.fData": "Дані та ШІ",
      "skills.fLang": "Мови",
      "skills.c1Title": "Залізо та системи",
      "skills.c1i1": "Збірка робочих станцій та діагностика",
      "skills.c1i2": "Windows 11 (включно з Enterprise LTSC)",
      "skills.c1i3": "Основи мереж і налаштування роутерів",
      "skills.c1i4": "3DMark та CapFrameX (телеметрія / фреймтайм)",
      "skills.c1i5": "MSI Afterburner (андервольтинг і криві охолодження)",
      "skills.c2Title": "3D-CAD та виробництво",
      "skills.c2i1": "Autodesk Fusion 360 (параметрика)",
      "skills.c2i2": "FDM 3D-друк (Bambu Lab)",
      "skills.c2i3": "Bambu Studio (слайсинг і профілі матеріалів)",
      "skills.c2i4": "Функціональне прототипування та кріплення",
      "skills.c2i5": "Експорт і конвертація (STEP, 3MF, GLB, STL)",
      "skills.c3Title": "Дані, скриптинг та ШІ",
      "skills.c3i1": "Obsidian (Dataview, YAML-метадані)",
      "skills.c3i2": "Python та PowerShell (базова автоматизація)",
      "skills.c3i3": "llama.cpp / CUDA (локальний інференс LLM)",
      "skills.c3i4": "HTML5 та CSS3 (основи)",
      "skills.c3i5": "GitHub і структурована документація",
      "skills.c4Title": "Мови",
      "skills.c4i1": "Німецька B1.2 (вечірній курс, впевнене розуміння технічних текстів)",
      "skills.c4i2": "Англійська B2.2 читання / B1.1 розмовна",
      "skills.c4i3": "Українська (рідна)",
      "skills.c4i4": "Російська (рідна)",
      "timeline.eyebrow": "ОСВІТА ТА ПРАКТИЧНІ ДНІ",
      "timeline.title": "Шлях і практичний досвід",
      "timeline.desc": "Профільна база з автоматизації та ІТ у поєднанні з практичними днями у швейцарських компаніях.",
      "t1.date": "10.2026 - дотепер",
      "t1.title": "Інтенсивний вечірній курс німецької (рівень B1.2)",
      "t1.org": "Italk Sprachschule, Цюрих",
      "t1.desc": "Системний розвиток граматики, ділового письма та усної комунікації для робочого середовища.",
      "t2.title": "Курс Website Development (15 годин)",
      "t2.org": "Futurecoders, Цюрих",
      "t2.desc": "Створення власного статичного сайту на HTML5, CSS3 та основах JavaScript у Replit; логічна структура файлів і навігація.",
      "t3.title": "ICT-Schnuppertage (розробка ПЗ та платформ)",
      "t3.org": "UBS Zürich (25.11.2026) та PwC Zürich (19.11.2026)",
      "t3.desc": "Практичні задачі з ІТ-учнівства: дебаггінг коду, тестування додатків, усунення мережевих несправностей та розбір заліза.",
      "t4.title": "Програма START! Berufsbildung",
      "t4.org": "EB Zürich, Кантональна школа профпідготовки",
      "t4.desc": "Оцінка Q4/2025: «sehr gut erreicht» (найвищий бал) з ICT, роботи в Швейцарії, Lernwerkstatt та технік роботи; математика Level 2-3.",
      "t5.title": "Пробний день Printmedienpraktiker EBA",
      "t5.org": "IDEEL AG, Штефа (Stäfa)",
      "t5.desc": "Ознайомлення з виробничими процесами; підсумкова оцінка «gut geeignet», відзначено швидке засвоєння задач і акуратність.",
      "t6.title": "Практичний підготовчий рік (BVJ, профіль GHH)",
      "t6.org": "Berufswahlschule Uster (BWS Uster)",
      "t6.desc": "Математика розширеного рівня (оцінка 6 із 6), англійська B1, виробнича практика та курс медіа й логістики.",
      "t7.title": "Повна середня профільна освіта (Автоматизація та ІТ)",
      "t7.org": "Фаховий коледж транспортної інфраструктури, Миколаїв (UA)",
      "t7.desc": "Профільні предмети: інформатика, комп'ютерна техніка і програмування, електротехніка, фізика, інженерна та комп'ютерна графіка.",
      "contact.eyebrow": "ПРЯМИЙ КОНТАКТ І ДОСЬЄ",
      "contact.title": "Контакт і документи",
      "contact.lead": "Відкритий до пропозицій у сфері IT 1st Level Support, Hardware-Rollout, монтажу й техніки, 3D-CAD, а також на Lehrstelle Informatiker EFZ у кантоні Цюрих. Повний пакет атестатів, сертифікатів та рекомендацій надсилаю за запитом.",
      "contact.mName": "ІМ'Я",
      "contact.mLoc": "ЛОКАЦІЯ",
      "contact.vLoc": "8127 Forch (регіон Цюрих, Швейцарія)",
      "contact.mPermit": "ДОЗВІЛ НА РОБОТУ",
      "contact.vPermit": "Статус захисту S (без квот, проста онлайн-реєстрація)",
      "contact.btnSend": "Надіслати E-Mail",
      "contact.btnCopy": "Копіювати E-Mail",
      "contact.copied": "Скопійовано!",
      "pager.toSkills": "Далі: Навички",
      "pager.toTimeline": "Далі: Досвід",
      "pager.toContact": "Далі: Контакт",
      "pager.toHome": "Назад до огляду",
      "footer.left": "Данііл Ангурець · Регіон Цюрих",
      "footer.right": "Системна техніка · 3D-CAD · Дані"
    }
  };

  let currentLang = localStorage.getItem("portfolio_lang") || "de";
  if (!i18n[currentLang]) currentLang = "de";

  let currentTheme = localStorage.getItem("portfolio_theme") || "dark";
  if (currentTheme !== "dark" && currentTheme !== "paper") currentTheme = "dark";

  const routes = ["home", "projekte", "kompetenzen", "werdegang", "kontakt"];
  let currentIndex = 0;

  const navButtons = Array.from(document.querySelectorAll(".nav-btn"));
  const indicator = document.getElementById("nav-indicator");
  const pages = Array.from(document.querySelectorAll(".page"));
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function updateIndicator(activeBtn) {
    if (!indicator || !activeBtn) return;
    const parent = activeBtn.parentElement;
    const parentRect = parent.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const offsetLeft = btnRect.left - parentRect.left + parent.scrollLeft;
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${offsetLeft - 5}px)`;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    updateThemeLabel();
    if (window.__updateCadTheme) window.__updateCadTheme(theme);
  }

  function updateThemeLabel() {
    if (!themeLabel) return;
    const dict = i18n[currentLang];
    themeLabel.textContent = currentTheme === "dark" ? dict["theme.toPaper"] : dict["theme.toDark"];
  }

  function applyLanguage(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang === "de" ? "de-CH" : lang;
    const dict = i18n[lang];
    document.title = dict.docTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    updateThemeLabel();
    requestAnimationFrame(() => {
      const activeNav = document.querySelector(".nav-btn.active");
      updateIndicator(activeNav);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "paper" : "dark");
    });
  }

  // -------------------------------------------------------
  // Directional Horizontal Page Navigation
  // -------------------------------------------------------
  function navigateTo(route, updateHash = true) {
    const nextIndex = routes.indexOf(route);
    if (nextIndex === -1) return;

    const direction = nextIndex >= currentIndex ? "enter-from-right" : "enter-from-left";
    currentIndex = nextIndex;

    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.target === route;
      btn.classList.toggle("active", isMatch);
      if (isMatch) {
        updateIndicator(btn);
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    pages.forEach((page) => {
      page.classList.remove("active", "enter-from-right", "enter-from-left");
      if (page.dataset.route === route) {
        void page.offsetWidth;
        page.classList.add("active", direction);
      }
    });

    if (updateHash) {
      history.replaceState(null, "", `#${route}`);
    }

    if (route === "projekte" && window.__resizeCadViewer) {
      requestAnimationFrame(() => window.__resizeCadViewer());
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-target]");
    if (!trigger) return;
    const targetRoute = trigger.dataset.target;
    if (routes.includes(targetRoute)) {
      e.preventDefault();
      navigateTo(targetRoute);
    }
  });

  document.addEventListener("keydown", (e) => {
    const card = e.target.closest(".overview-card[data-target]");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      navigateTo(card.dataset.target);
    }
  });

  window.addEventListener("resize", () => {
    const activeBtn = document.querySelector(".nav-btn.active");
    updateIndicator(activeBtn);
  });

  window.addEventListener("hashchange", () => {
    const hashRoute = window.location.hash.replace("#", "").toLowerCase();
    if (routes.includes(hashRoute)) {
      navigateTo(hashRoute, false);
    }
  });

  // -------------------------------------------------------
  // Cursor-Tracked Spotlight Hover on Interactive Cards
  // -------------------------------------------------------
  document.querySelectorAll(".interactive-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // -------------------------------------------------------
  // Kompetenzen Category Filter
  // -------------------------------------------------------
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      skillCards.forEach((card) => {
        if (filter === "all") {
          card.classList.remove("dimmed", "highlighted");
        } else if (card.dataset.category === filter) {
          card.classList.remove("dimmed");
          card.classList.add("highlighted");
        } else {
          card.classList.add("dimmed");
          card.classList.remove("highlighted");
        }
      });
    });
  });

  // -------------------------------------------------------
  // One-Click Email Copy
  // -------------------------------------------------------
  const copyBtn = document.getElementById("btn-copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email;
      const label = copyBtn.querySelector("span");
      const dict = i18n[currentLang];
      try {
        await navigator.clipboard.writeText(email);
        label.textContent = dict["contact.copied"];
        setTimeout(() => {
          label.textContent = i18n[currentLang]["contact.btnCopy"];
        }, 2000);
      } catch {
        label.textContent = email;
      }
    });
  }

  // -------------------------------------------------------
  // Interactive 3D CAD Viewer (Real StreamDeck + Maus GLB + Fullscreen Modal)
  // -------------------------------------------------------
  function initCadViewer() {
    const canvas = document.getElementById("cad-canvas");
    const viewerFrame = document.getElementById("cad-dropzone");
    const cardParent = viewerFrame ? viewerFrame.parentElement : null;
    const modal = document.getElementById("cad-modal");
    const modalSlot = document.getElementById("modal-canvas-slot");
    const expandBtn = document.getElementById("btn-expand-3d");
    const closeModalBtn = document.getElementById("btn-close-modal");
    const wireframeBtn = document.getElementById("btn-wireframe");
    const resetBtn = document.getElementById("btn-reset-cam");
    const fileInput = document.getElementById("glb-file-input");
    const modelTabs = Array.from(document.querySelectorAll(".model-tab"));

    if (!canvas || !viewerFrame || typeof THREE === "undefined") return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 16 / 10, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(3.1, 2.2, 3.6);
    camera.position.copy(defaultCamPos);
    camera.lookAt(0, 0, 0);

    // Warm studio 3-point lighting
    const hemiLight = new THREE.HemisphereLight(0xfff6e9, 0x2b211a, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.35);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4a373, 0.75);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xa3b1c6, 0.4);
    fillLight.position.set(-3, -4, 4);
    scene.add(fillLight);

    let gridHelper = null;
    function rebuildGrid(theme) {
      if (gridHelper) scene.remove(gridHelper);
      const isPaper = theme === "paper";
      gridHelper = new THREE.GridHelper(
        6,
        14,
        isPaper ? 0x8c6d59 : 0x5c4738,
        isPaper ? 0xcabca5 : 0x241e19
      );
      gridHelper.position.y = -1.05;
      scene.add(gridHelper);
    }
    rebuildGrid(currentTheme);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    let isWireframe = false;
    let currentModelKey = "streamdeck";
    const modelCache = {};
    const gltfLoader = typeof THREE.GLTFLoader !== "undefined" ? new THREE.GLTFLoader() : null;

    function createThemeMaterial(theme) {
      const isPaper = theme === "paper";
      return new THREE.MeshStandardMaterial({
        color: isPaper ? 0x7d604d : 0xb38e73,
        metalness: isPaper ? 0.22 : 0.36,
        roughness: isPaper ? 0.5 : 0.38,
        side: THREE.DoubleSide,
        wireframe: isWireframe
      });
    }

    function applyMaterialToGroup(group, theme) {
      const mat = createThemeMaterial(theme);
      group.traverse((child) => {
        if (child.isMesh) {
          child.material = mat;
        }
      });
    }

    function mountObject(object3d) {
      while (rootGroup.children.length > 0) {
        rootGroup.remove(rootGroup.children[0]);
      }

      const clone = object3d.clone(true);
      applyMaterialToGroup(clone, currentTheme);

      const box = new THREE.Box3().setFromObject(clone);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.45 / maxDim;

      clone.position.sub(center);
      const wrapper = new THREE.Group();
      wrapper.add(clone);
      wrapper.scale.setScalar(scale);

      rootGroup.add(wrapper);
    }

    const modelUrls = {
      streamdeck: "assets/streamdeck.glb",
      maus: "assets/maus.glb"
    };

    function loadNamedModel(key) {
      currentModelKey = key;
      modelTabs.forEach((t) => t.classList.toggle("active", t.dataset.model === key));

      if (modelCache[key]) {
        mountObject(modelCache[key]);
        return;
      }

      if (!gltfLoader || !modelUrls[key]) return;
      gltfLoader.load(
        modelUrls[key],
        (gltf) => {
          modelCache[key] = gltf.scene;
          if (currentModelKey === key) {
            mountObject(gltf.scene);
          }
        },
        undefined,
        () => {}
      );
    }

    modelTabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.stopPropagation();
        loadNamedModel(tab.dataset.model);
      });
    });

    // Load default real Fusion 360 Stream Deck mount immediately
    loadNamedModel("streamdeck");

    // Local .glb preview via file picker or drag-and-drop
    function loadGlbFile(file) {
      if (!file || !gltfLoader) return;
      const url = URL.createObjectURL(file);
      gltfLoader.load(url, (gltf) => {
        modelTabs.forEach((t) => t.classList.remove("active"));
        mountObject(gltf.scene);
        URL.revokeObjectURL(url);
      });
    }

    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          loadGlbFile(e.target.files[0]);
        }
      });
    }

    viewerFrame.addEventListener("dragover", (e) => e.preventDefault());
    viewerFrame.addEventListener("drop", (e) => {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        loadGlbFile(e.dataTransfer.files[0]);
      }
    });

    if (wireframeBtn) {
      wireframeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        isWireframe = !isWireframe;
        wireframeBtn.textContent = isWireframe ? "Solid" : "Wireframe";
        rootGroup.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.wireframe = isWireframe;
          }
        });
      });
    }

    // Orbit rotation & zoom controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let autoRotate = true;

    viewerFrame.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".viewer-hud-bottom") || e.target.closest(".viewer-hud-top")) return;
      isDragging = true;
      autoRotate = false;
      prevX = e.clientX;
      prevY = e.clientY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rootGroup.rotation.y += dx * 0.01;
      rootGroup.rotation.x = Math.max(-1.2, Math.min(1.2, rootGroup.rotation.x + dy * 0.01));
    });

    window.addEventListener("pointerup", () => {
      isDragging = false;
    });

    viewerFrame.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 1.08 : 0.92;
        camera.position.multiplyScalar(factor);
        const len = camera.position.length();
        if (len < 2.1) camera.position.setLength(2.1);
        if (len > 8.8) camera.position.setLength(8.8);
      },
      { passive: false }
    );

    if (resetBtn) {
      resetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        rootGroup.rotation.set(0, 0, 0);
        camera.position.copy(defaultCamPos);
        camera.lookAt(0, 0, 0);
        autoRotate = true;
      });
    }

    function resize() {
      const rect = viewerFrame.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    }

    // Fullscreen modal expand / collapse
    let isExpanded = false;
    function setModalOpen(open) {
      if (!modal || !modalSlot || !cardParent) return;
      isExpanded = open;
      if (open) {
        modalSlot.appendChild(viewerFrame);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        if (expandBtn) expandBtn.style.display = "none";
      } else {
        cardParent.insertBefore(viewerFrame, cardParent.firstChild);
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        if (expandBtn) expandBtn.style.display = "";
      }
      requestAnimationFrame(resize);
    }

    if (expandBtn) {
      expandBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setModalOpen(true);
      });
    }

    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", () => setModalOpen(false));
    }

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) setModalOpen(false);
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isExpanded) setModalOpen(false);
    });

    window.__resizeCadViewer = resize;
    window.__updateCadTheme = (theme) => {
      rebuildGrid(theme);
      applyMaterialToGroup(rootGroup, theme);
    };

    window.addEventListener("resize", resize);
    resize();

    function animate() {
      requestAnimationFrame(animate);
      if (autoRotate && !isDragging) {
        rootGroup.rotation.y += 0.0045;
      }
      renderer.render(scene, camera);
    }
    animate();
  }

  // Initialize everything
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  initCadViewer();

  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  if (routes.includes(initialHash) && initialHash !== "home") {
    navigateTo(initialHash, false);
  } else {
    requestAnimationFrame(() => updateIndicator(navButtons[0]));
  }
})();
