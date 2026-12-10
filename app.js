(() => {
  const ua = navigator.userAgent || "";
  if (/Macintosh|Mac OS X|iPhone|iPad|iPod/i.test(ua)) {
    document.documentElement.classList.add("apple-glass");
  }

  // -------------------------------------------------------
  // UI Translations: DE (Schweizer Hochdeutsch, strictly ss), EN, UK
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
      "btn.details": "Details & Specs",
      "hero.badge": "Verfügbar für Einstieg, Praktikum & Lehrstelle Informatiker EFZ · Schutzstatus S (CH)",
      "hero.title": "Daniil Anhurets - Systemtechnik, 3D-CAD & Daten-Workflows",
      "hero.subtitle": "Technischer Allrounder in der Region Zürich mit praktischem Fokus auf PC-Hardware, Windows-Systemoptimierung, parametrische 3D-CAD-Konstruktion (Fusion 360) und strukturierte Datenverarbeitung.",
      "hero.ctaProjects": "Projekte & 3D-Modelle ansehen",
      "hero.ctaContact": "Kontakt & Dossier",
      "home.card1Tag": "01 · PROJEKTE & 3D",
      "home.card1Title": "Praxisnahe Technik & 3D-CAD",
      "home.card1Desc": "Interaktive 3D-Ansicht eigener Fusion-360-Teile, echte Afterburner VF-Kurven (3007 MHz @ 950 mV), GitHub-Debugging (DPI & OCR), 300-GB-Archiv und lokale LLMs.",
      "home.card2Tag": "02 · KOMPETENZEN",
      "home.card2Title": "System- & Tool-Stack",
      "home.card2Desc": "Workstation-Montage und Troubleshooting, Windows 11 Enterprise LTSC, Netzwerkgrundlagen, FDM-3D-Druck sowie strukturierte Datenhaltung.",
      "home.card3Tag": "03 · WERDEGANG",
      "home.card3Title": "Ausbildung & Schnuppertage",
      "home.card3Desc": "ICT-Schnuppertage bei UBS und PwC Zürich, Futurecoders Web-Kurs, START! Berufsbildung an der EB Zürich («sehr gut erreicht» in ICT) sowie BVJ in Uster.",
      "home.ctaMeta": "REGION ZÜRICH · 8127 FORCH · SCHUTZSTATUS S",
      "home.ctaText": "Offen für IT 1st Level Support, Hardware-Rollout, Technik & Montage, 3D-CAD sowie Lehrstelle Informatiker EFZ.",
      "home.ctaBtn": "Direkt kontaktieren",
      "projects.eyebrow": "AUSGEWÄHLTE ARBEITEN · 01 - 05",
      "projects.title": "Projekte & Technische Umsetzung",
      "projects.desc": "Dokumentierte Eigenprojekte mit echten Messdaten, 3D-Modellen und vollständigen technischen Details pro Karte.",
      "viewer.mouseTab": "Maus-Teil",
      "viewer.hint": "Ziehen zum Drehen · Scroll = Zoom",
      "viewer.expand": "Vollbild ⤢",
      "viewer.zoom": "Zoom ⤢",
      "viewer.close": "Schliessen ✕",
      "p1.tag": "3D-CAD · Prototyping · FDM-Druck",
      "p1.title": "Parametrische 3D-Konstruktion (Autodesk Fusion 360)",
      "p1.desc": "Funktionale Bauteile von Grund auf konstruiert (Monitor-Halterung für Elgato Stream Deck MK.2, 142×125×41 mm, sowie passgenaue Maus-Komponenten). Parametrische Historie, FDM-Toleranzen und Slicing für Bambu Lab.",
      "p2.tag": "Open-Source Fork · Debugging & OCR",
      "p2.title": "Flea-Tooltip - DPI-Skalierung & Mehrsprachigkeit",
      "p2.desc": "Analyse und Bugfix eines bestehenden Overlay-Tools (Fork von sammereye/flea-tooltip). Korrektur der Koordinaten-Berechnung bei 150 % Windows-DPI sowie Erweiterung der OCR-Erkennung für RU/EN.",
      "p3.tag": "Hardware · Telemetrie · Windows 11 LTSC",
      "p3.title": "PC-Systemtechnik, Undervolting & Stabilitätsanalyse",
      "p3.desc": "Eigenbau-Workstation (Ryzen 7 7800X3D, RTX 5080, 64 GB DDR5-6000 CL30). Manuelle VF-Kurve auf 3007 MHz bei 950 mV (~290 W statt ~400 W Stock), verifiziert mit 98.8 % Stabilität in 20 Loops 3DMark Steel Nomad und CapFrameX.",
      "p4.tag": "Datenbanken · Scripting · 300-GB-Archiv",
      "p4.title": "Strukturierte Datenverwaltung & Medien-Pipeline",
      "p4.desc": "5 strukturierte Obsidian-Datenbanken mit YAML-Schemas, Dataview und Python-Export (mega_exporter.py) plus ein 300-GB-FLAC-Archiv (9'157 Tracks) mit Spektralprüfung, VGMdb-Tagging und Opus-Mirroring.",
      "p5.tag": "Lokale KI · GPU-Inferenz · Workflows",
      "p5.title": "Lokaler Betrieb von Open-Source-Sprachmodellen",
      "p5.desc": "Lokales Deployment und Optimierung quantisierter Open-Source-LLMs (GGUF) via llama.cpp und Ollama auf eigener CUDA-Hardware inkl. VRAM-Budgeting, Flash-Attention und lokalem API-Betrieb.",
      "skills.eyebrow": "TECHNISCHES PROFIL",
      "skills.title": "Kompetenzen & Tools",
      "skills.fAll": "Alle",
      "skills.fHw": "Hardware",
      "skills.fCad": "3D-CAD",
      "skills.fData": "Daten & KI",
      "skills.fLang": "Sprachen",
      "skills.c1Title": "Hardware & Systeme",
      "skills.c1i1": "Workstation-Montage & Troubleshooting",
      "skills.c1i2": "Windows 11 (inkl. Enterprise LTSC IoT)",
      "skills.c1i3": "Netzwerke (FRITZ!Box, Router, IoT-Subnetz)",
      "skills.c1i4": "3DMark & CapFrameX (Telemetrie / Frametimes)",
      "skills.c1i5": "MSI Afterburner (VF-Kurven & Lüftersteuerung)",
      "skills.c1i6": "FIDO2 / YubiKey & ICC-Farbkalibrierung",
      "skills.c2Title": "3D-CAD & Fertigung",
      "skills.c2i1": "Autodesk Fusion 360 (parametrische Konstruktion)",
      "skills.c2i2": "FDM 3D-Druck (Bambu Lab)",
      "skills.c2i3": "Bambu Studio (Slicing, Stützen & Toleranzen)",
      "skills.c2i4": "Funktionales Prototyping & Halterungen",
      "skills.c2i5": "Export-Workflows (STEP, 3MF, GLB, STL)",
      "skills.c3Title": "Daten, Scripting & KI",
      "skills.c3i1": "Obsidian (Dataview, YAML-Schemas, CSS)",
      "skills.c3i2": "Python & PowerShell (Grundlagen / Automation)",
      "skills.c3i3": "llama.cpp, Ollama & CUDA (lokale LLMs)",
      "skills.c3i4": "HTML5 & CSS3 (Grundlagen)",
      "skills.c3i5": "GitHub, foobar2000 & Mp3tag (Batch-Workflows)",
      "skills.c4Title": "Sprachen",
      "skills.c4i1": "Deutsch B1.2 (Abendkurs, Hör-/Leseverständnis B2)",
      "skills.c4i2": "Englisch B2.2 Lesen & Hören / B1.1 Sprechen",
      "skills.c4i3": "Ukrainisch (Muttersprache)",
      "skills.c4i4": "Russisch (Muttersprache)",
      "timeline.eyebrow": "AUSBILDUNG & SCHNUPPERTAGE",
      "timeline.title": "Werdegang & Praxiseinblicke",
      "timeline.desc": "Vollständiger Bildungsweg in der Ukraine und der Schweiz sowie dokumentierte ICT-Praxiseinblicke.",
      "t1.date": "10.2026 - aktuell",
      "t1.title": "Intensiv-Abendkurs Deutsch (Niveau B1.2)",
      "t1.org": "Italk Sprachschule, Zürich",
      "t1.desc": "Gezielter Ausbau von Grammatik, schriftlichem Ausdruck und mündlicher Kommunikation im beruflichen Umfeld.",
      "t2.title": "Website Development Kurs (15 Stunden, mit Zertifikat)",
      "t2.org": "Futurecoders, Zürich",
      "t2.desc": "Aufbau einer eigenen statischen Website mit HTML5, CSS3 und Grundlagen in JavaScript in Replit; logische Ordnerstruktur, Navigation und Einbindung externer Medien.",
      "t3a.title": "ICT-Schnuppertag (Applikations- & Plattformentwicklung)",
      "t3a.org": "UBS Zürich (in Zusammenarbeit mit Futurecoders)",
      "t3a.desc": "Praktische Einzelaufgaben am eigenen PC: Fehleranalyse und Debugging von Code, Testen von Applikationen, Behebung von Netzwerkproblemen sowie Kennenlernen von Hardware.",
      "t3b.title": "ICT-Schnuppertag",
      "t3b.org": "PwC Zürich (in Zusammenarbeit mit Futurecoders)",
      "t3b.desc": "Lösen von Praxisaufgaben aus dem ICT-Lehralltag gemeinsam mit Lernenden, Einblick in IT-Ausbildungswege sowie Austausch mit Berufsbildnern und HR.",
      "t4.title": "Programm START! Berufsbildung",
      "t4.org": "EB Zürich, Kantonale Schule für Berufsbildung",
      "t4.desc": "Bewertung Q4/2025: «sehr gut erreicht» in ICT, Arbeiten in der Schweiz, Lernwerkstatt sowie Lern- und Arbeitstechniken; Deutsch B1.1 bestätigt, Mathematik Level 2-3.",
      "t5.title": "Schnupperlehre Printmedienpraktiker EBA (1 Tag)",
      "t5.org": "IDEEL AG, Stäfa",
      "t5.desc": "Praktischer Einblick in betriebliche Abläufe; Gesamtbewertung «gut geeignet» mit Rückmeldung zu schneller Auffassungsgabe sowie ruhiger, zügiger und sauberer Arbeitsweise.",
      "t6.title": "Praktisches Berufsvorbereitungsjahr (Profil GHH)",
      "t6.org": "Berufswahlschule Uster (BWS Uster)",
      "t6.desc": "Mathematik Niveau e (Note 6), Englisch Niveau B1 bestätigt, Berufspraxis (Note 5) sowie Berufskurs Verkauf, Medien und Logistik.",
      "t7.title": "Vollständige allgemeine mittlere Bildung (Automatisierungstechnik & IT)",
      "t7.org": "Fachschule für Verkehrsinfrastruktur, Mykolajiw (UA)",
      "t7.desc": "Relevante Fächer: Informatik, Computertechnik und Programmierung, Physik und Astronomie, Technologien, Elektrotechnik sowie Technische und Computergrafik (Abschluss 30.06.2024).",
      "t8.title": "Grund- und Sekundarschulbildung (Schulabschluss)",
      "t8.org": "Gymnasium Nr. 13, Mykolajiw (UA)",
      "t8.desc": "Allgemeinbildender Abschluss mit Schwerpunkten in Informatik, Technologien, Mathematik und Sprachen.",
      "dossier.tag": "NACHWEISE & REFERENZ (AUF ANFRAGE)",
      "dossier.title": "Vollständiges Bewerbungsdossier verfügbar",
      "dossier.desc": "Zeugnisse und Berichte (EB Zürich Q4/2025, BWS Uster, übersetzte ukrainische Schulzeugnisse), Zertifikat Futurecoders, Teilnahmebestätigungen UBS & PwC, Schnupperbericht IDEEL AG sowie Referenz der Klassenlehrperson (EB Zürich).",
      "dossier.btn": "Dossier anfragen",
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
      "btn.details": "Details & Specs",
      "hero.badge": "Available for Entry-Level Roles, Internships & Informatiker EFZ Apprenticeship · Permit S (CH)",
      "hero.title": "Daniil Anhurets - Systems Tech, 3D CAD & Data Workflows",
      "hero.subtitle": "Hands-on technical generalist in the Zurich area focusing on PC hardware, Windows system tuning, parametric 3D CAD design (Fusion 360), and structured data workflows.",
      "hero.ctaProjects": "View Projects & 3D Models",
      "hero.ctaContact": "Contact & Dossier",
      "home.card1Tag": "01 · PROJECTS & 3D",
      "home.card1Title": "Applied Tech & 3D CAD",
      "home.card1Desc": "Interactive 3D viewer for custom Fusion 360 parts, real Afterburner VF curves (3007 MHz @ 950 mV), GitHub debugging (DPI & OCR), 300 GB archive, and local LLMs.",
      "home.card2Tag": "02 · SKILLS",
      "home.card2Title": "Systems & Tool Stack",
      "home.card2Desc": "Workstation assembly and diagnostics, Windows 11 Enterprise LTSC, networking basics, FDM 3D printing, and structured data management.",
      "home.card3Tag": "03 · BACKGROUND",
      "home.card3Title": "Education & Trial Days",
      "home.card3Desc": "ICT trial days at UBS and PwC Zurich, Futurecoders web course, START! Berufsbildung at EB Zurich (highest marks in ICT), and BVJ in Uster.",
      "home.ctaMeta": "ZURICH AREA · 8127 FORCH · PERMIT S",
      "home.ctaText": "Open to IT 1st Level Support, Hardware Rollout, Technical Assembly, 3D CAD, and Informatiker EFZ apprenticeships.",
      "home.ctaBtn": "Get in Touch",
      "projects.eyebrow": "SELECTED WORK · 01 - 05",
      "projects.title": "Projects & Technical Execution",
      "projects.desc": "Documented self-driven projects with real telemetry data, interactive 3D models, and full engineering breakdowns.",
      "viewer.mouseTab": "Mouse Part",
      "viewer.hint": "Drag to Orbit · Scroll to Zoom",
      "viewer.expand": "Expand ⤢",
      "viewer.zoom": "Zoom ⤢",
      "viewer.close": "Close ✕",
      "p1.tag": "3D CAD · Prototyping · FDM Printing",
      "p1.title": "Parametric 3D CAD Design (Autodesk Fusion 360)",
      "p1.desc": "Functional parts designed from scratch (monitor mount for Elgato Stream Deck MK.2, 142×125×41 mm, and custom mouse components). Parametric history, FDM tolerances, and Bambu Lab slicing.",
      "p2.tag": "Open-Source Fork · Debugging & OCR",
      "p2.title": "Flea-Tooltip - DPI Scaling & Multilingual OCR",
      "p2.desc": "Debugging and extending an existing overlay tool (fork of sammereye/flea-tooltip). Fixed screen-coordinate drift under 150% Windows DPI scaling and expanded OCR parsing for RU/EN.",
      "p3.tag": "Hardware · Telemetry · Windows 11 LTSC",
      "p3.title": "PC Hardware, Undervolting & Stability Analysis",
      "p3.desc": "Custom workstation (Ryzen 7 7800X3D, RTX 5080, 64 GB DDR5-6000 CL30). Custom VF curve at 3007 MHz @ 950 mV (~290 W vs ~400 W stock), validated at 98.8% stability across 20 loops of 3DMark Steel Nomad and CapFrameX.",
      "p4.tag": "Databases · Scripting · 300 GB Archive",
      "p4.title": "Structured Data Management & Media Pipeline",
      "p4.desc": "5 structured Obsidian databases with YAML schemas, Dataview, and Python export automation (mega_exporter.py), plus a 300 GB lossless FLAC archive (9,157 tracks) with spectral checks, VGMdb tagging, and Opus mirroring.",
      "p5.tag": "Local AI · GPU Inference · Workflows",
      "p5.title": "Local Deployment of Open-Source LLMs",
      "p5.desc": "Local deployment and tuning of quantized open-source LLMs (GGUF) via llama.cpp and Ollama on dedicated CUDA hardware, including VRAM budgeting, Flash Attention, and local API workflows.",
      "skills.eyebrow": "TECHNICAL PROFILE",
      "skills.title": "Skills & Tools",
      "skills.fAll": "All",
      "skills.fHw": "Hardware",
      "skills.fCad": "3D CAD",
      "skills.fData": "Data & AI",
      "skills.fLang": "Languages",
      "skills.c1Title": "Hardware & Systems",
      "skills.c1i1": "Workstation Assembly & Troubleshooting",
      "skills.c1i2": "Windows 11 (incl. Enterprise LTSC IoT)",
      "skills.c1i3": "Networking (FRITZ!Box, Router, IoT Subnet)",
      "skills.c1i4": "3DMark & CapFrameX (Telemetry / Frametimes)",
      "skills.c1i5": "MSI Afterburner (VF Curves & Fan Control)",
      "skills.c1i6": "FIDO2 / YubiKey & ICC Display Calibration",
      "skills.c2Title": "3D CAD & Manufacturing",
      "skills.c2i1": "Autodesk Fusion 360 (Parametric Design)",
      "skills.c2i2": "FDM 3D Printing (Bambu Lab)",
      "skills.c2i3": "Bambu Studio (Slicing, Supports & Tolerances)",
      "skills.c2i4": "Functional Prototyping & Mounts",
      "skills.c2i5": "Export Workflows (STEP, 3MF, GLB, STL)",
      "skills.c3Title": "Data, Scripting & AI",
      "skills.c3i1": "Obsidian (Dataview, YAML Schemas, CSS)",
      "skills.c3i2": "Python & PowerShell (Basics / Automation)",
      "skills.c3i3": "llama.cpp, Ollama & CUDA (Local LLMs)",
      "skills.c3i4": "HTML5 & CSS3 (Fundamentals)",
      "skills.c3i5": "GitHub, foobar2000 & Mp3tag (Batch Workflows)",
      "skills.c4Title": "Languages",
      "skills.c4i1": "German B1.2 (Evening course, B2 listening/reading)",
      "skills.c4i2": "English B2.2 Reading & Listening / B1.1 Speaking",
      "skills.c4i3": "Ukrainian (Native)",
      "skills.c4i4": "Russian (Native)",
      "timeline.eyebrow": "EDUCATION & TRIAL DAYS",
      "timeline.title": "Background & Practical Experience",
      "timeline.desc": "Complete academic background in Ukraine and Switzerland alongside documented ICT trial days.",
      "t1.date": "10.2026 - present",
      "t1.title": "Intensive Evening German Course (Level B1.2)",
      "t1.org": "Italk Sprachschule, Zurich",
      "t1.desc": "Focused improvement in grammar, written expression, and spoken communication for workplace contexts.",
      "t2.title": "Website Development Course (15 Hours, Certified)",
      "t2.org": "Futurecoders, Zurich",
      "t2.desc": "Built a static website with HTML5, CSS3, and JavaScript fundamentals in Replit; structured folder hierarchy, navigation, and media integration.",
      "t3a.title": "ICT Trial Day (Application & Platform Development)",
      "t3a.org": "UBS Zurich (in collaboration with Futurecoders)",
      "t3a.desc": "Individual hands-on PC tasks: code error analysis and debugging, application testing, resolving network issues, and hardware inspection.",
      "t3b.title": "ICT Trial Day",
      "t3b.org": "PwC Zurich (in collaboration with Futurecoders)",
      "t3b.desc": "Solved practical apprenticeship tasks alongside ICT apprentices, explored IT career tracks, and exchanged with vocational trainers and HR.",
      "t4.title": "Programm START! Berufsbildung",
      "t4.org": "EB Zurich, Cantonal School for Vocational Education",
      "t4.desc": "Q4/2025 evaluation: highest mark ('very well achieved') in ICT, Swiss workplace prep, learning workshop, and work techniques; certified German B1.1, Math Level 2-3.",
      "t5.title": "Trial Day - Print Media Specialist EBA (1 Day)",
      "t5.org": "IDEEL AG, Stäfa",
      "t5.desc": "Practical insight into production workflows; rated 'well suited' with feedback noting fast comprehension and a calm, brisk, clean working style.",
      "t6.title": "Practical Pre-Vocational Year (BVJ, Profile GHH)",
      "t6.org": "Berufswahlschule Uster (BWS Uster)",
      "t6.desc": "Mathematics extended level (Grade 6/6), certified English B1, vocational practice (Grade 5/6), and Media/Logistics coursework.",
      "t7.title": "Complete Secondary Technical Education (Automation & IT)",
      "t7.org": "College of Transport Infrastructure, Mykolaiv (UA)",
      "t7.desc": "Core subjects: Computer Science, Computer Engineering & Programming, Physics & Astronomy, Technologies, Electrical Engineering, and Technical/CAD Graphics (graduated 30.06.2024).",
      "t8.title": "Primary & Secondary Education (School Diploma)",
      "t8.org": "Gymnasium No. 13, Mykolaiv (UA)",
      "t8.desc": "General secondary school diploma with emphasis on Computer Science, Technologies, Mathematics, and Languages.",
      "dossier.tag": "CERTIFICATES & REFERENCE (ON REQUEST)",
      "dossier.title": "Complete Application Dossier Available",
      "dossier.desc": "School reports and transcripts (EB Zurich Q4/2025, BWS Uster, translated Ukrainian diplomas), Futurecoders certificate, UBS & PwC confirmations, IDEEL AG trial report, and class teacher reference (EB Zurich).",
      "dossier.btn": "Request Dossier",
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
      "btn.details": "Деталі та спеки",
      "hero.badge": "Відкритий до старту, практики та Lehrstelle Informatiker EFZ · Статус S (Швейцарія)",
      "hero.title": "Данііл Ангурець - Системна техніка, 3D-CAD та автоматизація даних",
      "hero.subtitle": "Технічний спеціаліст у регіоні Цюрих із практичним фокусом на ПК-залізі, оптимізації Windows, параметричному 3D-моделюванні (Fusion 360) та структурованій роботі з даними.",
      "hero.ctaProjects": "Дивитись проєкти та 3D-моделі",
      "hero.ctaContact": "Контакт і документи",
      "home.card1Tag": "01 · ПРОЄКТИ ТА 3D",
      "home.card1Title": "Практичні проєкти та 3D-CAD",
      "home.card1Desc": "Інтерактивний 3D-перегляд власних деталей із Fusion 360, реальні криві Afterburner (3007 MHz @ 950 mV), дебаггінг на GitHub (DPI та OCR), 300-ГБ архів і локальні LLM.",
      "home.card2Tag": "02 · НАВИЧКИ",
      "home.card2Title": "Стек систем та інструментів",
      "home.card2Desc": "Збірка та діагностика робочих станцій, Windows 11 Enterprise LTSC, основи мереж, FDM 3D-друк і систематизація баз даних.",
      "home.card3Tag": "03 · ДОСВІД І ОСВІТА",
      "home.card3Title": "Навчання та практичні дні",
      "home.card3Desc": "ICT-Schnuppertage в UBS та PwC Zürich, веб-курс Futurecoders, програма START! в EB Zürich (найвища оцінка з ICT) та BVJ в Uster.",
      "home.ctaMeta": "РЕГІОН ЦЮРИХ · 8127 FORCH · СТАТУС S",
      "home.ctaText": "Розглядаю позиції IT 1st Level Support, Hardware-Rollout, монтаж/електроніка, 3D-CAD та Lehrstelle Informatiker EFZ.",
      "home.ctaBtn": "Написати напряму",
      "projects.eyebrow": "ВИБРАНІ РОБОТИ · 01 - 05",
      "projects.title": "Проєкти та технічна реалізація",
      "projects.desc": "Задокументовані власні проєкти з реальними замірами, інтерактивними 3D-моделями та детальним технічним розбором по кожній картці.",
      "viewer.mouseTab": "Деталь миші",
      "viewer.hint": "Тягни для обертання · Колесо = зум",
      "viewer.expand": "На весь екран ⤢",
      "viewer.zoom": "Збільшити ⤢",
      "viewer.close": "Закрити ✕",
      "p1.tag": "3D-CAD · Прототипування · FDM-друк",
      "p1.title": "Параметричне 3D-моделювання (Autodesk Fusion 360)",
      "p1.desc": "Функціональні деталі спроєктовані з нуля (кріплення на монітор для Elgato Stream Deck MK.2, 142×125×41 мм, та елементи миші). Параметрична історія, допуски під FDM і слайсинг для Bambu Lab.",
      "p2.tag": "Open-Source форк · Дебаггінг і OCR",
      "p2.title": "Flea-Tooltip - Масштабування DPI та мультимовний OCR",
      "p2.desc": "Аналіз і виправлення багів готового оверлей-інструменту (форк sammereye/flea-tooltip). Виправлення розрахунку координат при 150% Windows DPI та розширення розпізнавання тексту (OCR) для RU/EN.",
      "p3.tag": "Залізо · Телеметрія · Windows 11 LTSC",
      "p3.title": "ПК-системотехніка, андервольтинг та аналіз стабільності",
      "p3.desc": "Кастомна робоча станція (Ryzen 7 7800X3D, RTX 5080, 64 ГБ DDR5-6000 CL30). Ручна VF-крива 3007 MHz @ 950 mV (~290 Вт замість ~400 Вт у стоці), перевірено з 98.8% стабільності у 20 прогонах 3DMark Steel Nomad та CapFrameX.",
      "p4.tag": "Бази даних · Скриптинг · Архів 300 ГБ",
      "p4.title": "Структуроване керування даними та медіа-пайплайн",
      "p4.desc": "5 структурованих баз в Obsidian (YAML-схеми, Dataview, Python-експорт mega_exporter.py) плюс lossless FLAC-архів на 300 ГБ (9'157 треків) зі спектральною перевіркою, VGMdb-тегуванням та Opus-дзеркалом.",
      "p5.tag": "Локальний ШІ · GPU-інференс · Воркфлоу",
      "p5.title": "Локальний запуск Open-Source мовних моделей",
      "p5.desc": "Локальне розгортання та тюнінг квантизованих Open-Source LLM (GGUF) через llama.cpp і Ollama на власній CUDA-відеокарті: розрахунок VRAM, Flash-Attention і локальний API.",
      "skills.eyebrow": "ТЕХНІЧНИЙ ПРОФІЛЬ",
      "skills.title": "Навички та інструменти",
      "skills.fAll": "Усі",
      "skills.fHw": "Залізо",
      "skills.fCad": "3D-CAD",
      "skills.fData": "Дані та ШІ",
      "skills.fLang": "Мови",
      "skills.c1Title": "Залізо та системи",
      "skills.c1i1": "Збірка робочих станцій та діагностика",
      "skills.c1i2": "Windows 11 (включно з Enterprise LTSC IoT)",
      "skills.c1i3": "Мережі (FRITZ!Box, роутери, окрема IoT-підмережа)",
      "skills.c1i4": "3DMark та CapFrameX (телеметрія / фреймтайм)",
      "skills.c1i5": "MSI Afterburner (VF-криві та керування кулерами)",
      "skills.c1i6": "FIDO2 / YubiKey та ICC-калібрування моніторів",
      "skills.c2Title": "3D-CAD та виробництво",
      "skills.c2i1": "Autodesk Fusion 360 (параметрика)",
      "skills.c2i2": "FDM 3D-друк (Bambu Lab)",
      "skills.c2i3": "Bambu Studio (слайсинг, підтримки та допуски)",
      "skills.c2i4": "Функціональне прототипування та кріплення",
      "skills.c2i5": "Експорт і конвертація (STEP, 3MF, GLB, STL)",
      "skills.c3Title": "Дані, скриптинг та ШІ",
      "skills.c3i1": "Obsidian (Dataview, YAML-схеми, CSS)",
      "skills.c3i2": "Python та PowerShell (базова автоматизація)",
      "skills.c3i3": "llama.cpp, Ollama та CUDA (локальні LLM)",
      "skills.c3i4": "HTML5 та CSS3 (основи)",
      "skills.c3i5": "GitHub, foobar2000 та Mp3tag (пакетна обробка)",
      "skills.c4Title": "Мови",
      "skills.c4i1": "Німецька B1.2 (вечірній курс, розуміння на рівні B2)",
      "skills.c4i2": "Англійська B2.2 читання та аудіо / B1.1 розмовна",
      "skills.c4i3": "Українська (рідна)",
      "skills.c4i4": "Російська (рідна)",
      "timeline.eyebrow": "ОСВІТА ТА ПРАКТИЧНІ ДНІ",
      "timeline.title": "Шлях і практичний досвід",
      "timeline.desc": "Повний освітній шлях в Україні та Швейцарії, а також задокументовані практичні ICT-дні.",
      "t1.date": "10.2026 - дотепер",
      "t1.title": "Інтенсивний вечірній курс німецької (рівень B1.2)",
      "t1.org": "Italk Sprachschule, Цюрих",
      "t1.desc": "Системний розвиток граматики, ділового письма та усної комунікації для робочого середовища.",
      "t2.title": "Курс Website Development (15 годин, із сертифікатом)",
      "t2.org": "Futurecoders, Цюрих",
      "t2.desc": "Створення власного статичного сайту на HTML5, CSS3 та основах JavaScript у Replit; логічна структура папок, навігація та інтеграція медіа.",
      "t3a.title": "ICT-Schnuppertag (розробка ПЗ та платформ)",
      "t3a.org": "UBS Zürich (спільно з Futurecoders)",
      "t3a.desc": "Практичні індивідуальні задачі за ПК: аналіз помилок і дебаггінг коду, тестування додатків, усунення мережевих несправностей та розбір заліза.",
      "t3b.title": "ICT-Schnuppertag",
      "t3b.org": "PwC Zürich (спільно з Futurecoders)",
      "t3b.desc": "Вирішення реальних задач з ІТ-учнівства разом з учнями компанії, огляд ІТ-напрямків та спілкування з наставниками й HR.",
      "t4.title": "Програма START! Berufsbildung",
      "t4.org": "EB Zürich, Кантональна школа профпідготовки",
      "t4.desc": "Оцінка Q4/2025: «sehr gut erreicht» (найвищий бал) з ICT, роботи у Швейцарії, Lernwerkstatt та технік роботи; підтверджено німецьку B1.1, математика Level 2-3.",
      "t5.title": "Пробний день Printmedienpraktiker EBA (1 день)",
      "t5.org": "IDEEL AG, Штефа (Stäfa)",
      "t5.desc": "Ознайомлення з виробничими процесами; підсумкова оцінка «gut geeignet», відзначено швидке засвоєння задач і спокійну акуратну роботу.",
      "t6.title": "Практичний підготовчий рік (BVJ, профіль GHH)",
      "t6.org": "Berufswahlschule Uster (BWS Uster)",
      "t6.desc": "Математика розширеного рівня (оцінка 6 із 6), підтверджена англійська B1, виробнича практика (оцінка 5) та курс медіа й логістики.",
      "t7.title": "Повна загальна середня та фахова освіта (Автоматизація та ІТ)",
      "t7.org": "Фаховий коледж транспортної інфраструктури, Миколаїв (UA)",
      "t7.desc": "Профільні предмети: інформатика, комп'ютерна техніка і програмування, фізика й астрономія, технології, електротехніка, інженерна та комп'ютерна графіка (диплом 30.06.2024).",
      "t8.title": "Базова середня освіта (атестат)",
      "t8.org": "Гімназія №13, Миколаїв (UA)",
      "t8.desc": "Загальноосвітній атестат із акцентом на інформатику, технології, математику та іноземні мови.",
      "dossier.tag": "СЕРТИФІКАТИ ТА РЕКОМЕНДАЦІЯ (ЗА ЗАПИТОМ)",
      "dossier.title": "Повне досьє документів готове до відправки",
      "dossier.desc": "Табелі та звіти (EB Zürich Q4/2025, BWS Uster, перекладені українські атестати), сертифікат Futurecoders, підтвердження UBS і PwC, відгук IDEEL AG та рекомендація класної керівниці (EB Zürich).",
      "dossier.btn": "Запитати досьє",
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

  // -------------------------------------------------------
  // Deep Technical Case-Study Data for All 5 Projects (DE / EN / UK)
  // -------------------------------------------------------
  const projectDetails = {
    cad: {
      de: {
        eyebrow: "CASE STUDY 01 · 3D-CAD & PROTOTYPING",
        title: "Parametrische 3D-Konstruktion (Autodesk Fusion 360)",
        lead: "Konstruktion funktionaler Halterungen und Peripherie-Bauteile von Grund auf mit sauberer parametrischer Timeline und FDM-Fertigung.",
        kpis: [
          { label: "HAUPTMODELL", value: "142 × 125 × 41 mm" },
          { label: "MESH-DETAIL", value: "17'706 Dreiecke" },
          { label: "FERTIGUNG", value: "Bambu Lab FDM" }
        ],
        secGoalTitle: "Ausgangslage & Ziel",
        goal: "Standard-Halterungen passen oft nicht exakt an spezifische Monitorrahmen oder Peripheriegehäuse. Ziel war es, belastbare, spielfreie Bauteile ohne Fremdvorlagen selbst zu vermessen, parametrisch aufzubauen und direkt reproduzierbar zu drucken.",
        secImplTitle: "Technische Umsetzung",
        steps: [
          "Vermessung der Original-Peripherie (Elgato Stream Deck MK.2 sowie Maus-Geometrie) inkl. Einrechnung realer FDM-Schrumpfung und Passungstoleranzen.",
          "Vollständig parametrischer Aufbau in Autodesk Fusion 360 (Skizzen-Constraints, Rippenverstärkungen, saubere Fasen für stützenarmen Druck).",
          "Slicing und Profilabstimmung in Bambu Studio (Wandstärken, Infill-Ausrichtung entlang der Belastungsachse, Druckbetthaftung).",
          "Export-Pipeline in STEP/3MF für Fertigung und optimierte GLB-Meshes mit gesplitteten CAD-Normalen für diese Web-Vorschau."
        ],
        stack: ["Autodesk Fusion 360", "Bambu Studio", "Bambu Lab A1", "FDM Prototyping", "STEP / 3MF / GLB"],
        action: { type: "open3d", label: "Interaktiven 3D-Inspektor öffnen" }
      },
      en: {
        eyebrow: "CASE STUDY 01 · 3D CAD & PROTOTYPING",
        title: "Parametric 3D CAD Design (Autodesk Fusion 360)",
        lead: "From-scratch design of functional mounts and peripheral components with clean parametric history and FDM 3D printing.",
        kpis: [
          { label: "PRIMARY PART", value: "142 × 125 × 41 mm" },
          { label: "MESH DETAIL", value: "17,706 Triangles" },
          { label: "PRODUCTION", value: "Bambu Lab FDM" }
        ],
        secGoalTitle: "Context & Goal",
        goal: "Off-the-shelf mounts rarely fit specific monitor bezels or peripheral enclosures cleanly. The objective was to measure hardware directly, design rigid tolerance-matched parts parametrically from zero, and print functional iterations.",
        secImplTitle: "Technical Execution",
        steps: [
          "Physical measurement of target peripherals (Elgato Stream Deck MK.2 monitor bracket and custom mouse component) factoring in real FDM clearance tolerances.",
          "Fully parametric timeline construction in Autodesk Fusion 360 using constrained sketches, structural ribs, and chamfers for clean support-minimal printing.",
          "Slicing and mechanical profile tuning in Bambu Studio (wall loops, infill alignment along load paths, bed adhesion).",
          "Multi-format export pipeline (STEP/3MF for manufacturing, plus optimized GLB meshes with split CAD normals for this web viewer)."
        ],
        stack: ["Autodesk Fusion 360", "Bambu Studio", "Bambu Lab A1", "FDM Prototyping", "STEP / 3MF / GLB"],
        action: { type: "open3d", label: "Open Fullscreen 3D Inspector" }
      },
      uk: {
        eyebrow: "КЕЙС 01 · 3D-CAD ТА ПРОТОТИПУВАННЯ",
        title: "Параметричне 3D-моделювання (Autodesk Fusion 360)",
        lead: "Проєктування функціональних кріплень та елементів периферії з нуля з чистою параметричною історією та FDM 3D-друком.",
        kpis: [
          { label: "ОСНОВНА ДЕТАЛЬ", value: "142 × 125 × 41 мм" },
          { label: "СІТКА МОДЕЛІ", value: "17'706 трикутників" },
          { label: "ВИРОБНИЦТВО", value: "Bambu Lab FDM" }
        ],
        secGoalTitle: "Задача та мета",
        goal: "Готові кріплення рідко точно сідають під конкретну рамку монітора чи корпус периферії. Мета - самостійно зняти розміри, зібрати жорсткі параметричні деталі без сторонніх шаблонів і надрукувати робочий прототип.",
        secImplTitle: "Технічна реалізація",
        steps: [
          "Точні заміри периферії (кріплення на монітор для Elgato Stream Deck MK.2 та деталь миші) з урахуванням реальних допусків та усадки FDM-друку.",
          "Повністю параметрична побудова в Autodesk Fusion 360: ескізи з жорсткими обмеженнями, ребра жорсткості, фаски під друк із мінімумом підтримок.",
          "Слайсинг і налаштування профілів у Bambu Studio (кількість периметрів, напрямок заповнення під навантаження, адгезія).",
          "Пайплайн експорту у STEP/3MF для друку та оптимізовані GLB-меші з розділеними CAD-нормалями для цього веб-в'ювера."
        ],
        stack: ["Autodesk Fusion 360", "Bambu Studio", "Bambu Lab A1", "FDM Prototyping", "STEP / 3MF / GLB"],
        action: { type: "open3d", label: "Відкрити 3D-інспектор на весь екран" }
      }
    },
    hardware: {
      de: {
        eyebrow: "CASE STUDY 02 · SYSTEMTECHNIK & TELEMETRIE",
        title: "PC-Workstation, Undervolting & Windows-11-LTSC-Tuning",
        lead: "Eigenbau, thermische Optimierung, manuelle GPU-Spannungskurve und systemweite Infrastruktur (OS, Farbprofile, Audio-Routing, Heimnetz).",
        kpis: [
          { label: "GPU VF-KURVE", value: "3007 MHz @ 950 mV" },
          { label: "STABILITÄT", value: "98.8 % (20 Loops)" },
          { label: "LEISTUNGSAUFNAHME", value: "~290 W (-25 %)" }
        ],
        secGoalTitle: "Ausgangslage & Ziel",
        goal: "Maximale Dauerleistung bei minimierter Abwärme, reduzierter Leistungsaufnahme und absolut ruhiger Frametime-Kurve - kombiniert mit einem schlanken, telemetriefreien Windows-System ohne Bloatware.",
        secImplTitle: "Technische Umsetzung",
        steps: [
          "Komplettaufbau und Luftstrom-Abstimmung: AMD Ryzen 7 7800X3D, Noctua NH-D15, ASUS ROG Astral RTX 5080 White OC, 64 GB DDR5-6000 CL30, Samsung 990 Pro NVMe im Fractal North.",
          "Manuelle Voltage/Frequency-Kurve im MSI Afterburner Curve Editor: 3007 MHz konstant bei 950 mV sowie +1450 MHz VRAM-Takt, verifiziert über 20 Loops 3DMark Steel Nomad (98.8 % Score) und CapFrameX Frametime-Logs.",
          "Sauberes Deployment von Windows 11 Enterprise LTSC IoT 2024 inkl. Hardware-Farbprofilen (ICC/ICM für 34″ QD-OLED), XML-Mixer-Routing (Audient iD14 MKII) und FIDO2-Absicherung per YubiKey.",
          "Heimnetzwerk-Konfiguration mit FRITZ!Box + TP-Link AX1500 und sauber getrenntem Gast-/IoT-WLAN."
        ],
        stack: ["Ryzen 7 7800X3D", "RTX 5080", "MSI Afterburner", "3DMark Steel Nomad", "CapFrameX", "Windows 11 LTSC", "FRITZ!Box", "YubiKey FIDO2"],
        gallery: [
          { src: "assets/shot-hardware-curve.png", caption: "MSI Afterburner Curve Editor - 3007 MHz @ 950 mV" },
          { src: "assets/shot-hardware-afterburner.png", caption: "MSI Afterburner Profil - RTX 5080 (+1450 MHz VRAM)" }
        ]
      },
      en: {
        eyebrow: "CASE STUDY 02 · SYSTEMS & TELEMETRY",
        title: "Custom Workstation, Undervolting & Windows 11 LTSC",
        lead: "Ground-up workstation build, manual GPU voltage-frequency curve tuning, and full system infrastructure (OS, ICC profiles, XML audio routing, home network).",
        kpis: [
          { label: "GPU VF CURVE", value: "3007 MHz @ 950 mV" },
          { label: "STABILITY", value: "98.8% (20 Loops)" },
          { label: "POWER DRAW", value: "~290 W (-25%)" }
        ],
        secGoalTitle: "Context & Goal",
        goal: "Achieve sustained peak performance with lower thermals, significantly reduced wattage, and flat frametimes - running on a clean, bloat-free Windows workstation environment.",
        secImplTitle: "Technical Execution",
        steps: [
          "Ground-up build and airflow tuning: AMD Ryzen 7 7800X3D, Noctua NH-D15, ASUS ROG Astral RTX 5080 White OC, 64 GB DDR5-6000 CL30, Samsung 990 Pro NVMe in a Fractal North chassis.",
          "Manual Voltage/Frequency curve in MSI Afterburner Curve Editor: locked 3007 MHz at 950 mV with +1450 MHz VRAM, stress-tested across 20 consecutive loops of 3DMark Steel Nomad (98.8% stability) and CapFrameX frametime profiling.",
          "Windows 11 Enterprise LTSC IoT 2024 deployment with custom ICC/ICM monitor profiles (34″ QD-OLED), Audient iD14 MKII XML routing presets, and hardware FIDO2 YubiKey authentication.",
          "Home network setup pairing FRITZ!Box with TP-Link AX1500 and a segmented guest/IoT subnet."
        ],
        stack: ["Ryzen 7 7800X3D", "RTX 5080", "MSI Afterburner", "3DMark Steel Nomad", "CapFrameX", "Windows 11 LTSC", "FRITZ!Box", "YubiKey FIDO2"],
        gallery: [
          { src: "assets/shot-hardware-curve.png", caption: "MSI Afterburner Curve Editor - 3007 MHz @ 950 mV" },
          { src: "assets/shot-hardware-afterburner.png", caption: "MSI Afterburner Profile - RTX 5080 (+1450 MHz VRAM)" }
        ]
      },
      uk: {
        eyebrow: "КЕЙС 02 · СИСТЕМОТЕХНІКА ТА ТЕЛЕМЕТРІЯ",
        title: "Кастомна робоча станція, андервольтинг і Windows 11 LTSC",
        lead: "Збірка ПК з нуля, ручне налаштування кривої напруги/частоти GPU та повна системна інфраструктура (ОС, ICC-профілі, XML-роутинг аудіо, мережа).",
        kpis: [
          { label: "VF-КРИВА GPU", value: "3007 MHz @ 950 mV" },
          { label: "СТАБІЛЬНІСТЬ", value: "98.8% (20 прогонів)" },
          { label: "СПОЖИВАННЯ", value: "~290 Вт (-25%)" }
        ],
        secGoalTitle: "Задача та мета",
        goal: "Отримати стабільну максимальну продуктивність при нижчих температурах, меншому енергоспоживанні й рівному фреймтаймі - на чистій Windows без зайвого сміття.",
        secImplTitle: "Технічна реалізація",
        steps: [
          "Збірка з нуля та налаштування охолодження: AMD Ryzen 7 7800X3D, Noctua NH-D15, ASUS ROG Astral RTX 5080 White OC, 64 ГБ DDR5-6000 CL30, Samsung 990 Pro NVMe у корпусі Fractal North.",
          "Ручна крива Voltage/Frequency в MSI Afterburner Curve Editor: стабільні 3007 MHz при 950 mV та +1450 MHz по VRAM, перевірено у 20 циклах 3DMark Steel Nomad (98.8%) та логами фреймтайму CapFrameX.",
          "Розгортання Windows 11 Enterprise LTSC IoT 2024, ICC/ICM-калібрування 34″ QD-OLED монітора, XML-пресети мікшера Audient iD14 MKII та апаратна безпека FIDO2 на базі двох YubiKey.",
          "Налаштування домашньої мережі (FRITZ!Box + TP-Link AX1500) з ізольованою гостьовою підмережею для IoT-пристроїв."
        ],
        stack: ["Ryzen 7 7800X3D", "RTX 5080", "MSI Afterburner", "3DMark Steel Nomad", "CapFrameX", "Windows 11 LTSC", "FRITZ!Box", "YubiKey FIDO2"],
        gallery: [
          { src: "assets/shot-hardware-curve.png", caption: "MSI Afterburner Curve Editor - 3007 MHz @ 950 mV" },
          { src: "assets/shot-hardware-afterburner.png", caption: "Профіль MSI Afterburner - RTX 5080 (+1450 MHz VRAM)" }
        ]
      }
    },
    github: {
      de: {
        eyebrow: "CASE STUDY 03 · OPEN-SOURCE DEBUGGING",
        title: "Flea-Tooltip Fork - 150 % Windows-DPI & OCR-Kalibrierung",
        lead: "Fehlersuche und Weiterentwicklung eines bestehenden Open-Source-Overlay-Tools (Upstream: sammereye/flea-tooltip).",
        kpis: [
          { label: "DPI-SKALIERUNG", value: "150 % (1.5× Fix)" },
          { label: "OCR-SPRACHEN", value: "EN + RU Toggle" },
          { label: "REPOSITORY", value: "github.com/kami-koto" }
        ],
        secGoalTitle: "Problem im Original-Repository",
        goal: "Auf hochauflösenden Monitoren mit 150 % Windows-Skalierung verschob sich der OCR-Erfassungsbereich gegenüber den logischen Mauskoordinaten, wodurch die Texterkennung fehlschlug. Zudem fehlte ein sauberer Umschalter für mehrsprachige (kyrillische/englische) Benutzeroberflächen.",
        secImplTitle: "Technische Umsetzung",
        steps: [
          "Analyse der Bildschirmkoordinaten-Berechnung zwischen logischen Fensterkoordinaten und physischer Pixel-Erfassung bei 150 % DPI-Skalierung.",
          "Korrektur der Capture-Bounding-Box unter Berücksichtigung des effektiven Skalierungsfaktors.",
          "Erweiterung der OCR-Pipeline um wählbare Sprachprofile (EN / RU) sowie robustere Erkennung von Währungssymbolen und Zeichenketten.",
          "Saubere Versionierung und technische Dokumentation (README) für den öffentlichen Fork auf GitHub."
        ],
        stack: ["Git / GitHub", "Debugging", "Windows DPI Scaling", "OCR Pipeline", "Technical Documentation"],
        action: { type: "link", url: "https://github.com/kami-koto", label: "GitHub Profil öffnen ↗" }
      },
      en: {
        eyebrow: "CASE STUDY 03 · OPEN-SOURCE DEBUGGING",
        title: "Flea-Tooltip Fork - 150% Windows DPI & OCR Calibration",
        lead: "Root-cause debugging and extension of an existing open-source overlay utility (upstream: sammereye/flea-tooltip).",
        kpis: [
          { label: "DPI SCALING", value: "150% (1.5× Fix)" },
          { label: "OCR PROFILES", value: "EN + RU Toggle" },
          { label: "REPOSITORY", value: "github.com/kami-koto" }
        ],
        secGoalTitle: "Issue in Upstream Repository",
        goal: "On HiDPI displays running 150% Windows scaling, the OCR screen-capture rectangle drifted away from logical cursor coordinates, breaking recognition. Additionally, there was no clean switch between English and Cyrillic UI profiles.",
        secImplTitle: "Technical Execution",
        steps: [
          "Traced the coordinate mismatch between logical cursor coordinates and physical screen capture regions under 150% Windows DPI scaling.",
          "Corrected capture bounding-box scaling logic to align accurately across DPI ratios.",
          "Extended the OCR pipeline with selectable language handling (EN / RU) and improved parsing of localized symbols and strings.",
          "Organized commits and technical README documentation for the public GitHub fork."
        ],
        stack: ["Git / GitHub", "Debugging", "Windows DPI Scaling", "OCR Pipeline", "Technical Documentation"],
        action: { type: "link", url: "https://github.com/kami-koto", label: "Open GitHub Profile ↗" }
      },
      uk: {
        eyebrow: "КЕЙС 03 · OPEN-SOURCE ДЕБАГГІНГ",
        title: "Форк Flea-Tooltip - 150% Windows DPI та калібрування OCR",
        lead: "Пошук причин збоїв і доопрацювання готового open-source оверлей-інструменту (оригінал: sammereye/flea-tooltip).",
        kpis: [
          { label: "МАСШТАБ DPI", value: "150% (фікс 1.5×)" },
          { label: "МОВИ OCR", value: "EN + RU перемикач" },
          { label: "РЕПОЗИТОРІЙ", value: "github.com/kami-koto" }
        ],
        secGoalTitle: "Проблема в оригінальному репозиторії",
        goal: "На моніторах із масштабуванням Windows 150% область захоплення OCR з'їжджала відносно логічних координат курсора, через що розпізнавання не спрацьовувало. Крім того, не було перемикача між англійською та кириличною локалізацією.",
        secImplTitle: "Технічна реалізація",
        steps: [
          "Розбір розбіжності між логічними координатами вікна та фізичними пікселями екрана при 150% DPI scaling у Windows.",
          "Виправлення розрахунку координат області захоплення (bounding box) з урахуванням реального коефіцієнта масштабування.",
          "Розширення OCR-пайплайну підтримкою перемикання мов (EN / RU) та коректного парсингу символів.",
          "Оформлення коммітів і технічного README для публічного форку на GitHub."
        ],
        stack: ["Git / GitHub", "Debugging", "Windows DPI Scaling", "OCR Pipeline", "Technical Documentation"],
        action: { type: "link", url: "https://github.com/kami-koto", label: "Відкрити GitHub профіль ↗" }
      }
    },
    data: {
      de: {
        eyebrow: "CASE STUDY 04 · DATENBANKEN & ARCHIV-AUTOMATION",
        title: "Strukturierte Obsidian-Datenbanken & 300-GB-Audio-Pipeline",
        lead: "Konsistente Datenhaltung über hunderte Markdown-Datensätze, Python-Export-Scripting und verlustfreie Archiv-Verifizierung.",
        kpis: [
          { label: "OBSIDIAN VAULT", value: "5 Datenbanken" },
          { label: "AUDIO-ARCHIV", value: "9'157 FLAC (~300 GB)" },
          { label: "AUTOMATION", value: "Python & Batch" }
        ],
        secGoalTitle: "Ausgangslage & Ziel",
        goal: "Aufbau wartbarer, plattformunabhängiger Datenstrukturen ohne Vendor-Lock-in sowie reproduzierbare Qualitätsprüfung und Synchronisation grosser lokaler Medienbestände auf begrenzte Mobilgeräte (128 GB).",
        secImplTitle: "Technische Umsetzung",
        steps: [
          "Entwurf von 5 strukturierten Obsidian-Datenbanken (_GDatabase, _MDatabase, _RDatabase, _ADatabase, _BDatabase) mit strikten YAML-Frontmatter-Schemas, Dataview-Tabellen und eigenen CSS-Snippets.",
          "Python-Automatisierung (mega_exporter.py), direkt als Ein-Klick-Aktion über das Obsidian-Plugin «Shell Commands» eingebunden.",
          "Kuratierung eines ~300 GB grossen Lossless-FLAC-Archivs (9'157 Tracks / 350+ Alben): manuelle Spektralprüfung auf echte Lossless-Qualität, einheitliche Nummerierung und VGMdb-Tagging via foobar2000 & Mp3tag.",
          "Automatisierte Batch-Konvertierung (FLAC -> Opus) als leichtgewichtiger Spiegel auf Google Drive (5 TB) zur Offline-Synchronisation aufs Smartphone."
        ],
        stack: ["Obsidian", "YAML / Dataview", "Python", "PowerShell", "foobar2000", "Mp3tag", "FLAC / Opus", "Google Drive Sync"]
      },
      en: {
        eyebrow: "CASE STUDY 04 · DATABASES & ARCHIVE AUTOMATION",
        title: "Structured Obsidian Databases & 300 GB Audio Pipeline",
        lead: "Strict metadata governance across hundreds of Markdown records, Python export scripting, and verified lossless archive mirroring.",
        kpis: [
          { label: "OBSIDIAN VAULT", value: "5 Databases" },
          { label: "AUDIO ARCHIVE", value: "9,157 FLAC (~300 GB)" },
          { label: "AUTOMATION", value: "Python & Batch" }
        ],
        secGoalTitle: "Context & Goal",
        goal: "Build maintainable, vendor-independent data structures alongside reproducible integrity verification and mobile storage mirroring for large digital media collections.",
        secImplTitle: "Technical Execution",
        steps: [
          "Designed 5 structured Obsidian databases (_GDatabase, _MDatabase, _RDatabase, _ADatabase, _BDatabase) enforcing strict YAML frontmatter schemas, Dataview queries, and custom CSS snippets.",
          "Integrated Python export automation (mega_exporter.py) triggered directly inside Obsidian via the Shell Commands plugin.",
          "Curated a ~300 GB lossless FLAC archive (9,157 tracks / 350+ albums) with spectral integrity verification, standardized track numbering, and VGMdb tagging in foobar2000 & Mp3tag.",
          "Built a batch transcoding mirror (FLAC -> Opus) synced via Google Drive (5 TB) to keep a full offline mobile library within 128 GB device limits."
        ],
        stack: ["Obsidian", "YAML / Dataview", "Python", "PowerShell", "foobar2000", "Mp3tag", "FLAC / Opus", "Google Drive Sync"]
      },
      uk: {
        eyebrow: "КЕЙС 04 · БАЗИ ДАНИХ ТА АВТОМАТИЗАЦІЯ АРХІВУ",
        title: "Структуровані бази Obsidian та аудіо-пайплайн на 300 ГБ",
        lead: "Жорсткі стандарти метаданих для сотень Markdown-записів, Python-автоматизація експорту та перевірений lossless-архів.",
        kpis: [
          { label: "OBSIDIAN VAULT", value: "5 баз даних" },
          { label: "АУДІО-АРХІВ", value: "9'157 FLAC (~300 ГБ)" },
          { label: "АВТОМАТИЗАЦІЯ", value: "Python і Batch" }
        ],
        secGoalTitle: "Задача та мета",
        goal: "Створити довговічні структури даних без прив'язки до закритих сервісів, а також налагодити перевірку якості та синхронізацію великого медіаархіву на смартфон із обмеженою пам'яттю (128 ГБ).",
        secImplTitle: "Технічна реалізація",
        steps: [
          "Побудова 5 структурованих баз в Obsidian (_GDatabase, _MDatabase, _RDatabase, _ADatabase, _BDatabase) зі строгими YAML-схемами, динамічними таблицями Dataview та власними CSS-сніпетами.",
          "Python-скрипт автоматизації (mega_exporter.py), винесений окремою кнопкою в інтерфейс Obsidian через плагін Shell Commands.",
          "Систематизація ~300 ГБ lossless FLAC-архіву (9'157 треків / 350+ альбомів): перевірка спектрограм на реальний lossless, єдиний стандарт нумерації та тегування по базі VGMdb у foobar2000 і Mp3tag.",
          "Пакетна конвертація дзеркала (FLAC -> Opus) із синхронізацією через Google Drive (5 ТБ) для офлайн-бібліотеки на телефоні."
        ],
        stack: ["Obsidian", "YAML / Dataview", "Python", "PowerShell", "foobar2000", "Mp3tag", "FLAC / Opus", "Google Drive Sync"]
      }
    },
    ai: {
      de: {
        eyebrow: "CASE STUDY 05 · LOKALE KI-INFRASTRUKTUR",
        title: "Lokaler Betrieb & Optimierung von Open-Source-LLMs",
        lead: "Unabhängige GPU-Inferenz mit llama.cpp und Ollama unter voller Kontrolle über Datenschutz, Quantisierung und Kontextfenster.",
        kpis: [
          { label: "RUNTIME", value: "llama.cpp / CUDA" },
          { label: "MODELLFORMAT", value: "GGUF (Q4 - Q8)" },
          { label: "BETRIEB", value: "100 % Lokal" }
        ],
        secGoalTitle: "Ausgangslage & Ziel",
        goal: "Aufbau einer lokalen KI-Umgebung auf eigener NVIDIA-Hardware zur schnellen Auswertung technischer Texte, Strukturierung von Daten und Workflow-Automatisierung ohne Cloud-Abhängigkeit.",
        secImplTitle: "Technische Umsetzung",
        steps: [
          "Installation und Konfiguration von llama.cpp (CUDA-Backend) und Ollama inkl. lokalem OpenAI-kompatiblem API-Endpunkt.",
          "Auswahl passender GGUF-Quantisierungen (Q4_K_M bis Q8_0) passend zum verfügbaren 16-GB-VRAM-Budget und vollem GPU-Layer-Offloading (-ngl 99).",
          "Tuning von Kontextgrösse, KV-Cache-Quantisierung und Flash-Attention für hohen Token-Durchsatz bei stabiler Speicherauslastung.",
          "Strukturiertes Prompt Engineering zur Unterstützung von Fehleranalysen, Übersetzungen und technischer Dokumentation."
        ],
        stack: ["llama.cpp", "CUDA", "Ollama", "GGUF Quantization", "Local API", "Prompt Engineering"]
      },
      en: {
        eyebrow: "CASE STUDY 05 · LOCAL AI INFRASTRUCTURE",
        title: "Local Deployment & Tuning of Open-Source LLMs",
        lead: "Self-hosted GPU inference via llama.cpp and Ollama with full control over privacy, quantization, and context budgets.",
        kpis: [
          { label: "RUNTIME", value: "llama.cpp / CUDA" },
          { label: "FORMAT", value: "GGUF (Q4 - Q8)" },
          { label: "OPERATION", value: "100% Offline" }
        ],
        secGoalTitle: "Context & Goal",
        goal: "Run capable open-source language models locally on dedicated NVIDIA hardware for technical text analysis, data structuring, and automation without cloud lock-in.",
        secImplTitle: "Technical Execution",
        steps: [
          "Deployed and configured llama.cpp (CUDA backend) and Ollama with local OpenAI-compatible HTTP endpoints.",
          "Benchmarked GGUF quantizations (Q4_K_M through Q8_0) to maximize quality within a 16 GB VRAM envelope using full GPU layer offloading (-ngl 99).",
          "Tuned context lengths, KV-cache quantization, and Flash Attention for high tokens/sec under stable memory footprints.",
          "Built repeatable prompt workflows for technical troubleshooting, structured data formatting, and documentation."
        ],
        stack: ["llama.cpp", "CUDA", "Ollama", "GGUF Quantization", "Local API", "Prompt Engineering"]
      },
      uk: {
        eyebrow: "КЕЙС 05 · ЛОКАЛЬНА ШІ-ІНФРАСТРУКТУРА",
        title: "Локальний запуск і тюнінг Open-Source мовних моделей",
        lead: "Автономний GPU-інференс через llama.cpp та Ollama з повним контролем приватності, квантизації та контекстного вікна.",
        kpis: [
          { label: "РАНТАЙМ", value: "llama.cpp / CUDA" },
          { label: "ФОРМАТ", value: "GGUF (Q4 - Q8)" },
          { label: "РЕЖИМ", value: "100% локально" }
        ],
        secGoalTitle: "Задача та мета",
        goal: "Розгорнути локальне ШІ-середовище на власній відеокарті NVIDIA для аналізу технічних текстів, структурування даних і автоматизації задач без залежності від хмари.",
        secImplTitle: "Технічна реалізація",
        steps: [
          "Встановлення та налаштування llama.cpp (CUDA-бекенд) і Ollama з локальним OpenAI-сумісним HTTP API.",
          "Підбір оптимальних GGUF-квантизацій (від Q4_K_M до Q8_0) під бюджет 16 ГБ VRAM із повним вивантаженням шарів на GPU (-ngl 99).",
          "Налаштування довжини контексту, квантизації KV-кешу та Flash-Attention для високої швидкості генерації без переповнення пам'яті.",
          "Структуровані промпт-воркфлоу для технічної діагностики, форматування даних та документації."
        ],
        stack: ["llama.cpp", "CUDA", "Ollama", "GGUF Quantization", "Local API", "Prompt Engineering"]
      }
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
  // Cursor-Tracked Spotlight Hover
  // -------------------------------------------------------
  document.querySelectorAll(".interactive-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // -------------------------------------------------------
  // Hardware Card Screenshot Switcher & Lightbox
  // -------------------------------------------------------
  const hwPreviewImg = document.getElementById("hw-preview-img");
  const hwTabs = Array.from(document.querySelectorAll(".hw-tab"));
  const zoomHwBtn = document.getElementById("btn-zoom-hw");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeLightboxBtn = document.getElementById("btn-close-lightbox");

  function openLightbox(src, caption) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption || "SCREENSHOT";
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  hwTabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.stopPropagation();
      hwTabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (hwPreviewImg) {
        hwPreviewImg.src = tab.dataset.hwSrc;
        hwPreviewImg.classList.toggle("hw-img-fit-cover", tab.dataset.hwFit === "cover");
        hwPreviewImg.classList.toggle("hw-img-fit-contain", tab.dataset.hwFit === "contain");
      }
    });
  });

  if (zoomHwBtn && hwPreviewImg) {
    zoomHwBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const activeTab = document.querySelector(".hw-tab.active");
      openLightbox(hwPreviewImg.src, activeTab ? `RTX 5080 · ${activeTab.textContent}` : "Hardware Telemetry");
    });
  }

  if (hwPreviewImg) {
    hwPreviewImg.addEventListener("click", () => {
      const activeTab = document.querySelector(".hw-tab.active");
      openLightbox(hwPreviewImg.src, activeTab ? `RTX 5080 · ${activeTab.textContent}` : "Hardware Telemetry");
    });
  }

  // -------------------------------------------------------
  // Technical Case-Study Detail Modal (for ALL 5 Projects)
  // -------------------------------------------------------
  const detailModal = document.getElementById("detail-modal");
  const detailEyebrow = document.getElementById("detail-eyebrow");
  const detailBody = document.getElementById("detail-body");
  const closeDetailBtn = document.getElementById("btn-close-detail");

  function closeDetailModal() {
    if (!detailModal) return;
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
  }

  function openProjectDetail(projectKey) {
    const entry = projectDetails[projectKey] && projectDetails[projectKey][currentLang];
    if (!entry || !detailModal || !detailBody) return;

    if (detailEyebrow) detailEyebrow.textContent = entry.eyebrow;

    const kpisHtml = entry.kpis
      .map((k) => `<div class="detail-kpi"><span>${k.label}</span><strong>${k.value}</strong></div>`)
      .join("");

    const stepsHtml = entry.steps.map((s) => `<li>${s}</li>`).join("");
    const stackHtml = entry.stack.map((t) => `<span class="pill">${t}</span>`).join("");

    let galleryHtml = "";
    if (entry.gallery && entry.gallery.length) {
      galleryHtml = `
        <div class="detail-section">
          <h4>SCREENSHOTS (CLICK TO ZOOM)</h4>
          <div class="detail-gallery">
            ${entry.gallery
              .map(
                (g) => `
              <div class="detail-thumb" data-zoom-src="${g.src}" data-zoom-cap="${g.caption}">
                <img src="${g.src}" alt="${g.caption}" />
                <span>${g.caption}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
    }

    let actionHtml = "";
    if (entry.action) {
      if (entry.action.type === "link") {
        actionHtml = `
          <div class="detail-actions">
            <a class="btn btn-primary btn-md" href="${entry.action.url}" target="_blank" rel="noopener noreferrer">${entry.action.label}</a>
          </div>`;
      } else if (entry.action.type === "open3d") {
        actionHtml = `
          <div class="detail-actions">
            <button type="button" class="btn btn-primary btn-md" id="detail-launch-3d">${entry.action.label}</button>
          </div>`;
      }
    }

    detailBody.innerHTML = `
      <div>
        <h3 class="detail-title">${entry.title}</h3>
        <p class="detail-lead" style="margin-top:8px;">${entry.lead}</p>
      </div>
      <div class="detail-kpi-grid">${kpisHtml}</div>
      <div class="detail-section">
        <h4>${entry.secGoalTitle}</h4>
        <p class="detail-lead">${entry.goal}</p>
      </div>
      <div class="detail-section">
        <h4>${entry.secImplTitle}</h4>
        <ul class="detail-list">${stepsHtml}</ul>
      </div>
      ${galleryHtml}
      <div class="detail-section">
        <h4>TOOLS &amp; STACK</h4>
        <div class="pill-row">${stackHtml}</div>
      </div>
      ${actionHtml}
    `;

    detailBody.querySelectorAll(".detail-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        openLightbox(thumb.dataset.zoomSrc, thumb.dataset.zoomCap);
      });
    });

    const launch3dBtn = detailBody.querySelector("#detail-launch-3d");
    if (launch3dBtn) {
      launch3dBtn.addEventListener("click", () => {
        closeDetailModal();
        if (window.__openCadModal) window.__openCadModal();
      });
    }

    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
  }

  document.querySelectorAll("[data-project-detail]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openProjectDetail(btn.dataset.projectDetail);
    });
  });

  if (closeDetailBtn) closeDetailBtn.addEventListener("click", closeDetailModal);
  if (detailModal) {
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) closeDetailModal();
    });
  }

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

    loadNamedModel("streamdeck");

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

    if (closeModalBtn) closeModalBtn.addEventListener("click", () => setModalOpen(false));
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) setModalOpen(false);
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightboxModal && lightboxModal.classList.contains("open")) {
          closeLightbox();
        } else if (detailModal && detailModal.classList.contains("open")) {
          closeDetailModal();
        } else if (isExpanded) {
          setModalOpen(false);
        }
      }
    });

    window.__resizeCadViewer = resize;
    window.__openCadModal = () => setModalOpen(true);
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

  // Initialize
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
