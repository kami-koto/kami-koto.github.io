(() => {
  // -------------------------------------------------------
  // Browser Capability Detection: Liquid Glass vs Frosted vs Solid UI
  // -------------------------------------------------------
  const ua = navigator.userAgent || "";
  const isApple = /Macintosh|Mac OS X|iPhone|iPad|iPod/i.test(ua);
  if (isApple) {
    document.documentElement.classList.add("apple-glass");
  }

  const params = new URLSearchParams(window.location.search);
  const forcedUi = params.get("ui");
  const reducedTransparency = window.matchMedia && window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  const supportsBackdrop =
    (window.CSS && CSS.supports("backdrop-filter", "blur(10px)")) ||
    (window.CSS && CSS.supports("-webkit-backdrop-filter", "blur(10px)"));
  const isChromium = Boolean(window.chrome) && !/Firefox/i.test(ua);

  let uiMode = "solid";
  if (forcedUi === "solid" || forcedUi === "frosted" || forcedUi === "liquid") {
    uiMode = forcedUi;
  } else if (!reducedTransparency && supportsBackdrop) {
    uiMode = isChromium ? "liquid" : "frosted";
  }
  document.documentElement.setAttribute("data-ui", uiMode);

  // -------------------------------------------------------
  // UI Translations & Deep Project Case Studies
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
      "home.card1Desc": "Interaktive 3D-Ansicht eigener Fusion-360-Teile, echte Afterburner VF-Kurven (3007 MHz @ 950 mV), flea-tooltip-fork (C++17 & OCR), 300-GB-Archiv und lokale LLMs.",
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
      "viewer.close": "Schliessen",
      "viewer.download": "↓ .GLB",
      "viewer.loading": "Lade 3D...",
      "viewer.noWebglTitle": "3D-Vorschau ohne WebGL nicht verfügbar",
      "viewer.noWebglDesc": "Direkter Download der originalen Fusion-360-Meshes (.GLB):",
      "p1.tag": "3D-CAD · Prototyping · FDM-Druck",
      "p1.title": "Parametrische 3D-Konstruktion (Autodesk Fusion 360)",
      "p1.desc": "Funktionale Bauteile von Grund auf konstruiert (Monitor-Halterung für Elgato Stream Deck MK.2, 142×125×41 mm, sowie passgenaue Maus-Komponenten). Parametrische Historie, FDM-Toleranzen und Slicing für Bambu Lab.",
      "p2.tag": "Open-Source Fork · C++17 · PowerShell & OCR",
      "p2.title": "flea-tooltip-fork (v1.4.0-fork.1)",
      "p2.desc": "Eigenständiger Fork von sammereye/flea-tooltip: Fix des OCR-Start-Crashs, Entfernung der Kyrillisch-Filterung (rus+eng), PowerShell-Patcher mit Backup/Undo, SHA256-Release sowie experimenteller HiDPI-Patch.",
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
      "skills.c4i1": "Deutsch B1.3 (Abendkurs, Hör-/Leseverständnis B2)",
      "skills.c4i2": "Englisch B2.2 Lesen & Hören / B1.1 Sprechen",
      "skills.c4i3": "Ukrainisch (Muttersprache)",
      "skills.c4i4": "Russisch (Muttersprache)",
      "timeline.eyebrow": "AUSBILDUNG & SCHNUPPERTAGE",
      "timeline.title": "Werdegang & Praxiseinblicke",
      "timeline.desc": "Vollständiger Bildungsweg in der Ukraine und der Schweiz sowie dokumentierte ICT-Praxiseinblicke.",
      "t1.date": "10.2026 - aktuell",
      "t1.title": "Intensiv-Abendkurs Deutsch (Niveau B1.2 - B1.3)",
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
      "contact.tapCopy": "Tippen zum Kopieren",
      "contact.btnPrint": "PDF / Drucken",
      "code.copy": "Skript kopieren",
      "code.copied": "Kopiert!",
      "detail.codeTitle": "AUTOMATION SCRIPT · mega_exporter.py",
      "detail.compareTitle": "TELEMETRIE · STOCK VS. CUSTOM",
      "contact.btnTelegram": "Telegram (QR)",
      "tg.eyebrow": "DIREKTKONTAKT · TELEGRAM",
      "tg.title": "Telegram Direktkontakt",
      "tg.hint": "QR-Code mit dem Smartphone scannen oder direkt im Messenger öffnen.",
      "tg.open": "In Telegram öffnen ↗",
      "print.loc": "8127 Forch (Region Zürich) · Schutzstatus S (CH)",
      "print.cadTitle": "3D-CAD-Modelle (Interaktiv auf kami-koto.github.io)",
      "print.cadDeck": "StreamDeck_Mk2.3mf · 142 × 125 × 41 mm · 17'706 Dreiecke",
      "print.cadMouse": "Maus_0.4.3mf · 27.1 × 26.8 × 24.3 mm · 1'598 Dreiecke",
      "pager.toSkills": "Weiter: Kompetenzen",
      "pager.toTimeline": "Weiter: Werdegang",
      "pager.toContact": "Weiter: Kontakt",
      "pager.toHome": "Zurück zur Übersicht",
      "footer.left": "Daniil Anhurets · Region Zürich",
      "footer.right": "Systemtechnik · 3D-CAD · Daten-Workflows",
      "zoom.caption": "OUT OF BOUNDS · ZURÜCK AUF 100%"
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
      "home.card1Desc": "Interactive 3D viewer for custom Fusion 360 parts, real Afterburner VF curves (3007 MHz @ 950 mV), flea-tooltip-fork (C++17 & OCR), 300 GB archive, and local LLMs.",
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
      "viewer.close": "Close",
      "viewer.download": "↓ .GLB",
      "viewer.loading": "Loading 3D...",
      "viewer.noWebglTitle": "3D Preview unavailable without WebGL",
      "viewer.noWebglDesc": "Direct download of the original Fusion 360 meshes (.GLB):",
      "p1.tag": "3D CAD · Prototyping · FDM Printing",
      "p1.title": "Parametric 3D CAD Design (Autodesk Fusion 360)",
      "p1.desc": "Functional parts designed from scratch (monitor mount for Elgato Stream Deck MK.2, 142×125×41 mm, and custom mouse components). Parametric history, FDM tolerances, and Bambu Lab slicing.",
      "p2.tag": "Open-Source Fork · C++17 · PowerShell & OCR",
      "p2.title": "flea-tooltip-fork (v1.4.0-fork.1)",
      "p2.desc": "Independent fork of sammereye/flea-tooltip: fixed OCR helper startup crash, removed Cyrillic stripping and Latin-only whitelist (rus+eng), PowerShell patcher with backup/undo, SHA256 release, and experimental HiDPI patch.",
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
      "skills.c4i1": "German B1.3 (Evening course, B2 listening/reading)",
      "skills.c4i2": "English B2.2 Reading & Listening / B1.1 Speaking",
      "skills.c4i3": "Ukrainian (Native)",
      "skills.c4i4": "Russian (Native)",
      "timeline.eyebrow": "EDUCATION & TRIAL DAYS",
      "timeline.title": "Background & Practical Experience",
      "timeline.desc": "Complete academic background in Ukraine and Switzerland alongside documented ICT trial days.",
      "t1.date": "10.2026 - present",
      "t1.title": "Intensive Evening German Course (Level B1.2 - B1.3)",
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
      "contact.tapCopy": "Click to copy",
      "contact.btnPrint": "Print / PDF",
      "code.copy": "Copy Script",
      "code.copied": "Copied!",
      "detail.codeTitle": "AUTOMATION SCRIPT · mega_exporter.py",
      "detail.compareTitle": "TELEMETRY · STOCK VS. CUSTOM",
      "contact.btnTelegram": "Telegram (QR)",
      "tg.eyebrow": "DIRECT CONTACT · TELEGRAM",
      "tg.title": "Telegram Direct Contact",
      "tg.hint": "Scan the QR code with your phone or open the chat directly.",
      "tg.open": "Open in Telegram ↗",
      "print.loc": "8127 Forch (Zurich Region, CH) · Permit S",
      "print.cadTitle": "3D CAD Models (Interactive at kami-koto.github.io)",
      "print.cadDeck": "StreamDeck_Mk2.3mf · 142 × 125 × 41 mm · 17,706 Triangles",
      "print.cadMouse": "Maus_0.4.3mf · 27.1 × 26.8 × 24.3 mm · 1,598 Triangles",
      "pager.toSkills": "Next: Skills",
      "pager.toTimeline": "Next: Background",
      "pager.toContact": "Next: Contact",
      "pager.toHome": "Back to Overview",
      "footer.left": "Daniil Anhurets · Zurich Region",
      "footer.right": "Systems Tech · 3D CAD · Data Workflows",
      "zoom.caption": "OUT OF BOUNDS · RETURN TO 100%"
    },
    ua: {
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
      "home.card1Desc": "Інтерактивний 3D-перегляд власних деталей із Fusion 360, реальні криві Afterburner (3007 MHz @ 950 mV), flea-tooltip-fork (C++17 та OCR), 300-ГБ архів і локальні LLM.",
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
      "viewer.close": "Закрити",
      "viewer.download": "↓ .GLB",
      "viewer.loading": "Завантаження 3D...",
      "viewer.noWebglTitle": "3D-перегляд недоступний без WebGL",
      "viewer.noWebglDesc": "Пряме завантаження оригінальних моделей із Fusion 360 (.GLB):",
      "p1.tag": "3D-CAD · Прототипування · FDM-друк",
      "p1.title": "Параметричне 3D-моделювання (Autodesk Fusion 360)",
      "p1.desc": "Функціональні деталі спроєктовані з нуля (кріплення на монітор для Elgato Stream Deck MK.2, 142×125×41 мм, та елементи миші). Параметрична історія, допуски під FDM і слайсинг для Bambu Lab.",
      "p2.tag": "Open-Source форк · C++17 · PowerShell і OCR",
      "p2.title": "flea-tooltip-fork (v1.4.0-fork.1)",
      "p2.desc": "Самостійний форк sammereye/flea-tooltip: фікс крашу OCR-хелпера на старті, зняття фільтра кирилиці (rus+eng), PowerShell-патчер із бекапом/Undo, SHA256-реліз та експериментальний HiDPI-патч.",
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
      "skills.c4i1": "Німецька B1.3 (вечірній курс, розуміння на рівні B2)",
      "skills.c4i2": "Англійська B2.2 читання та аудіо / B1.1 розмовна",
      "skills.c4i3": "Українська (рідна)",
      "skills.c4i4": "Російська (рідна)",
      "timeline.eyebrow": "ОСВІТА ТА ПРАКТИЧНІ ДНІ",
      "timeline.title": "Шлях і практичний досвід",
      "timeline.desc": "Повний освітній шлях в Україні та Швейцарії, а також задокументовані практичні ICT-дні.",
      "t1.date": "10.2026 - дотепер",
      "t1.title": "Інтенсивний вечірній курс німецької (рівень B1.2 - B1.3)",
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
      "contact.tapCopy": "Натисни, щоб скопіювати",
      "contact.btnPrint": "Друк / PDF",
      "code.copy": "Копіювати скрипт",
      "code.copied": "Скопійовано!",
      "detail.codeTitle": "СКРИПТ АВТОМАТИЗАЦІЇ · mega_exporter.py",
      "detail.compareTitle": "ТЕЛЕМЕТРІЯ · STOCK VS. CUSTOM",
      "contact.btnTelegram": "Telegram (QR)",
      "tg.eyebrow": "ПРЯМИЙ КОНТАКТ · TELEGRAM",
      "tg.title": "Прямий зв'язок у Telegram",
      "tg.hint": "Відскануй QR-код камерою телефону або відкрий чат напряму.",
      "tg.open": "Відкрити в Telegram ↗",
      "print.loc": "8127 Forch (регіон Цюрих, Швейцарія) · Статус S",
      "print.cadTitle": "3D-CAD моделі (Інтерактивно на kami-koto.github.io)",
      "print.cadDeck": "StreamDeck_Mk2.3mf · 142 × 125 × 41 мм · 17'706 трикутників",
      "print.cadMouse": "Maus_0.4.3mf · 27.1 × 26.8 × 24.3 мм · 1'598 трикутників",
      "pager.toSkills": "Далі: Навички",
      "pager.toTimeline": "Далі: Досвід",
      "pager.toContact": "Далі: Контакт",
      "pager.toHome": "Назад до огляду",
      "footer.left": "Данііл Ангурець · Регіон Цюрих",
      "footer.right": "Системна техніка · 3D-CAD · Дані",
      "zoom.caption": "OUT OF BOUNDS · ПОВЕРНИСЬ НА 100%"
    }
  };

    const MEGA_EXPORTER_CODE = "import os\nimport re\n\n# Source vault path and desktop export target\nBASE_DIR = r\"G:\\Drive\\MY\\Soft\\Obsidian\\Kami-koto\\Data's\"\nEXPORT_DIR = os.path.join(os.path.join(os.environ['USERPROFILE']), 'Desktop')\nDATABASES = [\"_MDatabase\", \"_RDatabase\", \"_ADatabase\", \"_BDatabase\", \"_GDatabase\"]\n\n# Tier sorting priority\nTIER_WEIGHTS = {\n    \"LEGEND's\": 0, \"S\": 1, \"A\": 2, \"B\": 3, \"C\": 4, \"D\": 5, \"E\": 6, \"VR\": 7, \"IDK\": 8\n}\n\ndef export_db(db_name):\n    path = os.path.join(BASE_DIR, db_name)\n    if not os.path.exists(path):\n        return\n\n    items = []\n    for f_name in os.listdir(path):\n        if f_name.endswith(\".md\"):\n            with open(os.path.join(path, f_name), 'r', encoding='utf-8') as f:\n                c = f.read()\n                # Extract YAML frontmatter fields\n                t = re.search(r\"^tier:\\s*(.*)\", c, re.MULTILINE)\n                idx = re.search(r\"^index:\\s*([\\d\\.]+)\", c, re.MULTILINE)\n                if t and idx:\n                    items.append({\n                        \"name\": f_name[:-3],\n                        \"tier\": t.group(1).strip(),\n                        \"index\": float(idx.group(1).strip()),\n                        \"w\": TIER_WEIGHTS.get(t.group(1).strip(), 9)\n                    })\n\n    # Sort by tier weight, then numeric index\n    items.sort(key=lambda x: (x[\"w\"], x[\"index\"]))\n\n    # Export clean numbered list to Desktop\n    output_path = os.path.join(EXPORT_DIR, f\"List{db_name}.txt\")\n    with open(output_path, 'w', encoding='utf-8') as f:\n        for i, item in enumerate(items, 1):\n            f.write(f\"{i}. [{item['tier']}] {item['name']}\\n\")\n\nfor db in DATABASES:\n    export_db(db)";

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
      ua: {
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
        compareHeaders: ["Parameter", "Stock", "Custom Tuning", "Effekt"],
        comparison: [
          { metric: "Leistungsaufnahme (TGP)", stock: "~400 W", custom: "~290 W", delta: "↓ -27%" },
          { metric: "GPU-Spannung (VF-Kurve)", stock: "~1.05 V", custom: "950 mV", delta: "↓ -10%" },
          { metric: "GPU / VRAM-Takt", stock: "Stock Boost", custom: "3007 MHz / +1450", delta: "↑ OC" },
          { metric: "3DMark Steel Nomad (20 Loops)", stock: "Pass ≥ 97.0%", custom: "98.8% Score", delta: "✓ Stabil" }
        ],
        gallery: [
          { src: "assets/shot-hardware-curve.webp", caption: "MSI Afterburner Curve Editor - 3007 MHz @ 950 mV" },
          { src: "assets/shot-hardware-afterburner.webp", caption: "MSI Afterburner Profil - RTX 5080 (+1450 MHz VRAM)" }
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
        compareHeaders: ["Metric", "Stock", "Custom Tuning", "Gain"],
        comparison: [
          { metric: "Board Power (TGP)", stock: "~400 W", custom: "~290 W", delta: "↓ -27%" },
          { metric: "GPU Voltage (VF Curve)", stock: "~1.05 V", custom: "950 mV", delta: "↓ -10%" },
          { metric: "GPU / VRAM Clock", stock: "Stock Boost", custom: "3007 MHz / +1450", delta: "↑ OC" },
          { metric: "3DMark Steel Nomad (20 Loops)", stock: "Pass ≥ 97.0%", custom: "98.8% Score", delta: "✓ Stable" }
        ],
        gallery: [
          { src: "assets/shot-hardware-curve.webp", caption: "MSI Afterburner Curve Editor - 3007 MHz @ 950 mV" },
          { src: "assets/shot-hardware-afterburner.webp", caption: "MSI Afterburner Profile - RTX 5080 (+1450 MHz VRAM)" }
        ]
      },
      ua: {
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
        compareHeaders: ["Параметр", "Stock", "Custom тюнінг", "Ефект"],
        comparison: [
          { metric: "Енергоспоживання (TGP)", stock: "~400 Вт", custom: "~290 Вт", delta: "↓ -27%" },
          { metric: "Напруга GPU (VF-крива)", stock: "~1.05 В", custom: "950 mV", delta: "↓ -10%" },
          { metric: "Частота GPU / VRAM", stock: "Stock Boost", custom: "3007 MHz / +1450", delta: "↑ OC" },
          { metric: "3DMark Steel Nomad (20 циклів)", stock: "Поріг ≥ 97.0%", custom: "98.8% Score", delta: "✓ Стабільно" }
        ],
        gallery: [
          { src: "assets/shot-hardware-curve.webp", caption: "MSI Afterburner Curve Editor - 3007 MHz @ 950 mV" },
          { src: "assets/shot-hardware-afterburner.webp", caption: "Профіль MSI Afterburner - RTX 5080 (+1450 MHz VRAM)" }
        ]
      }
    },
    github: {
      de: {
        eyebrow: "CASE STUDY 03 · OPEN-SOURCE FORK (v1.4.0-fork.1)",
        title: "flea-tooltip-fork - C++17 OCR-Fix & PowerShell-Patch-Pipeline",
        lead: "Wartbarer Open-Source-Fork von sammereye/flea-tooltip: Analyse, Reparatur des kaputten Stock-Builds, RU/EN-Unterstützung und reproduzierbarer Release-Workflow.",
        kpis: [
          { label: "RELEASE", value: "v1.4.0-fork.1 (MIT)" },
          { label: "OCR-ENGINE", value: "C++17 / Tesseract (rus+eng)" },
          { label: "STACK", value: "TS 65% · C++ 21% · PS 14%" }
        ],
        secGoalTitle: "Ausgangslage & Probleme im Stock-Build",
        goal: "Der Original-Build startete nicht zuverlässig (Crash des OCR-Helpers beim Start) und konnte keine kyrillischen Item-Namen erkennen, da Kyrillisch vor dem Lookup gestrippt wurde und Tesseract auf eine reine Latin-Whitelist begrenzt war.",
        secImplTitle: "Technische Umsetzung & Bekannte Grenzen",
        steps: [
          "C++17 OCR-Helper (patches/ocr_cpp.cpp + sauberer .patch-Diff gegen Upstream) neu gebaut mit Visual Studio Build Tools & vcpkg (tesseract + nlohmann-json): Start-Crash behoben, Kyrillisch-Stripping und Latin-only Whitelist entfernt.",
          "Duale OCR-Erkennung (rus+eng) mit Preisabfrage über json.tarkov.dev für russische und englische Clients; optionaler Sprach-Override über resources\\ocr\\ocr_lang.txt.",
          "PowerShell-Automatisierung: flea-install.ps1 wendet exakte Single-Match-Patches auf die kompilierte index.js an (mit app.asar.bak Backup und -Undo); flea-make-package.ps1 erstellt das fertige Windows-x64-ZIP samt veröffentlichtem SHA256-Hash und Diagnosemodus via debug.flag.",
          "Transparent dokumentierte Grenzen: verifiziert auf Windows 11 (RU-Client, 3440×1440 bei 100 % Skalierung); eine HiDPI-Skalierung (z. B. 150 %) liegt als ungetesteter Entwurf im Ordner experimental/hidpi."
        ],
        stack: ["C++17", "Tesseract OCR", "vcpkg / MSVC", "PowerShell", "TypeScript / Electron", "Git / GitHub Releases", "SHA256"],
        gallery: [
          { src: "assets/shot-github.webp", caption: "GitHub Repository · kami-koto/flea-tooltip-fork" },
          { src: "assets/shot-github-release.webp", caption: "Release v1.4.0-fork.1 · Assets & SHA256 Checksum" }
        ],
        action: { type: "link", url: "https://github.com/kami-koto/flea-tooltip-fork", label: "Repository öffnen ↗" },
        secondaryAction: { type: "link", url: "https://github.com/kami-koto/flea-tooltip-fork/releases/tag/v1.4.0-fork.1", label: "Release v1.4.0-fork.1 ↗" }
      },
      en: {
        eyebrow: "CASE STUDY 03 · OPEN-SOURCE FORK (v1.4.0-fork.1)",
        title: "flea-tooltip-fork - C++17 OCR Fix & PowerShell Patch Pipeline",
        lead: "Maintainable open-source fork of sammereye/flea-tooltip: root-cause repair of a broken stock build, RU/EN OCR support, and reproducible release packaging.",
        kpis: [
          { label: "RELEASE", value: "v1.4.0-fork.1 (MIT)" },
          { label: "OCR ENGINE", value: "C++17 / Tesseract (rus+eng)" },
          { label: "STACK", value: "TS 65% · C++ 21% · PS 14%" }
        ],
        secGoalTitle: "Upstream Issues & Root Causes",
        goal: "The stock build crashed on startup inside the native OCR helper and failed on Cyrillic game clients because Cyrillic text was stripped prior to price lookup and Tesseract enforced a Latin-only character whitelist.",
        secImplTitle: "Technical Execution & Known Limits",
        steps: [
          "Patched and rebuilt the C++17 OCR helper (patches/ocr_cpp.cpp + clean upstream diff) via Visual Studio Build Tools and vcpkg (tesseract + nlohmann-json), fixing the startup crash and removing Cyrillic stripping and the Latin-only whitelist.",
          "Enabled combined rus+eng Tesseract OCR with json.tarkov.dev price lookups for both Russian and English item names, plus optional single-language override via resources\\ocr\\ocr_lang.txt.",
          "Built PowerShell tooling: flea-install.ps1 applies verified single-match replacements to index.js with app.asar.bak backup and -Undo rollback; flea-make-package.ps1 packages the Windows x64 release zip with published SHA256 and debug.flag logging.",
          "Explicitly documented limits: verified on Windows 11 (RU client, 3440×1440 at 100% scaling); HiDPI scaling (e.g. 150%) is isolated in experimental/hidpi and marked untested in-game."
        ],
        stack: ["C++17", "Tesseract OCR", "vcpkg / MSVC", "PowerShell", "TypeScript / Electron", "Git / GitHub Releases", "SHA256"],
        gallery: [
          { src: "assets/shot-github.webp", caption: "GitHub Repository · kami-koto/flea-tooltip-fork" },
          { src: "assets/shot-github-release.webp", caption: "Release v1.4.0-fork.1 · Assets & SHA256 Checksum" }
        ],
        action: { type: "link", url: "https://github.com/kami-koto/flea-tooltip-fork", label: "Open Repository ↗" },
        secondaryAction: { type: "link", url: "https://github.com/kami-koto/flea-tooltip-fork/releases/tag/v1.4.0-fork.1", label: "Release v1.4.0-fork.1 ↗" }
      },
      ua: {
        eyebrow: "КЕЙС 03 · OPEN-SOURCE ФОРК (v1.4.0-fork.1)",
        title: "flea-tooltip-fork - C++17 OCR-фікс та PowerShell-патчер",
        lead: "Самостійний open-source форк sammereye/flea-tooltip: ремонт неробочого стокового білда, підтримка RU/EN клієнтів і відтворюваний релізний пайплайн.",
        kpis: [
          { label: "РЕЛІЗ", value: "v1.4.0-fork.1 (MIT)" },
          { label: "OCR-РУШІЙ", value: "C++17 / Tesseract (rus+eng)" },
          { label: "СТЕК", value: "TS 65% · C++ 21% · PS 14%" }
        ],
        secGoalTitle: "Проблеми в оригінальному білді",
        goal: "Стокова збірка падала на старті в нативному OCR-хелпері й не працювала з кирилицею, оскільки кириличні символи вирізалися до пошуку цін, а Tesseract був обмежений Latin-only вайтлистом.",
        secImplTitle: "Технічна реалізація та відомі обмеження",
        steps: [
          "Виправлено та перезібрано C++17 OCR-хелпер (patches/ocr_cpp.cpp + чистий .patch-диф проти апстріму) через Visual Studio Build Tools і vcpkg (tesseract + nlohmann-json): усунуто краш на старті, знято фільтр кирилиці та Latin-only вайтлист.",
          "Реалізовано подвійний OCR (rus+eng) із підтягуванням цін із json.tarkov.dev для обох мов клієнта та можливістю примусового вибору мови через resources\\ocr\\ocr_lang.txt.",
          "Автоматизація на PowerShell: flea-install.ps1 застосовує точні одноразові заміни до index.js із бекапом app.asar.bak і відкатом -Undo; flea-make-package.ps1 збирає релізний архів Windows x64 із публікацією SHA256 та діагностикою через debug.flag.",
          "Чесно задокументовані межі: перевірено на Windows 11 (RU-клієнт, 3440×1440 при 100% масштабі); патч під 150% HiDPI винесено в experimental/hidpi як неперевірений у грі."
        ],
        stack: ["C++17", "Tesseract OCR", "vcpkg / MSVC", "PowerShell", "TypeScript / Electron", "Git / GitHub Releases", "SHA256"],
        gallery: [
          { src: "assets/shot-github.webp", caption: "Репозиторій GitHub · kami-koto/flea-tooltip-fork" },
          { src: "assets/shot-github-release.webp", caption: "Реліз v1.4.0-fork.1 · Assets та SHA256" }
        ],
        action: { type: "link", url: "https://github.com/kami-koto/flea-tooltip-fork", label: "Відкрити репозиторій ↗" },
        secondaryAction: { type: "link", url: "https://github.com/kami-koto/flea-tooltip-fork/releases/tag/v1.4.0-fork.1", label: "Реліз v1.4.0-fork.1 ↗" }
      }
    },
    data: {
      de: {
        eyebrow: "CASE STUDY 04 · DATENBANKEN & ARCHIV-AUTOMATION",
        title: "Strukturierte Obsidian-Datenbanken & 300-GB-Audio-Pipeline",
        lead: "Konsistente Datenhaltung über hunderte Markdown-Datensätze (295+ Einträge allein in Games), Python-Export-Scripting und verlustfreie Archiv-Verifizierung.",
        kpis: [
          { label: "OBSIDIAN VAULT", value: "5 DBs (295+ Games)" },
          { label: "AUDIO-ARCHIV", value: "9'157 FLAC (~300 GB)" },
          { label: "AUTOMATION", value: "mega_exporter.py" }
        ],
        secGoalTitle: "Ausgangslage & Ziel",
        goal: "Aufbau wartbarer, plattformunabhängiger Datenstrukturen ohne Vendor-Lock-in sowie reproduzierbare Qualitätsprüfung und Synchronisation grosser lokaler Medienbestände auf begrenzte Mobilgeräte (128 GB).",
        secImplTitle: "Technische Umsetzung",
        steps: [
          "Entwurf von 5 strukturierten Obsidian-Datenbanken (_GDatabase, _MDatabase, _RDatabase, _ADatabase, _BDatabase) mit strikten YAML-Frontmatter-Schemas, Dataview-Tabellen und eigenen CSS-Snippets.",
          "Python-Automatisierung (mega_exporter.py), direkt als Ein-Klick-Aktion über das Obsidian-Plugin «Shell Commands» eingebunden - parst YAML-Tiers/Indizes und exportiert sortierte Listen direkt auf den Desktop.",
          "Kuratierung eines ~300 GB grossen Lossless-FLAC-Archivs (9'157 Tracks / 350+ Alben): manuelle Spektralprüfung auf echte Lossless-Qualität, einheitliche Nummerierung und VGMdb-Tagging via foobar2000 & Mp3tag.",
          "Automatisierte Batch-Konvertierung (FLAC -> Opus) als leichtgewichtiger Spiegel auf Google Drive (5 TB) zur Offline-Synchronisation aufs Smartphone."
        ],
        stack: ["Obsidian", "YAML / Dataview", "Python", "PowerShell", "foobar2000", "Mp3tag", "FLAC / Opus", "Google Drive Sync"],
        gallery: [
          { src: "assets/shot-obsidian.webp", caption: "Obsidian Dataview · Games Database (295 Einträge, Custom CSS)" }
        ],
        codeFile: "mega_exporter.py",
        codeSnippet: MEGA_EXPORTER_CODE
      },
      en: {
        eyebrow: "CASE STUDY 04 · DATABASES & ARCHIVE AUTOMATION",
        title: "Structured Obsidian Databases & 300 GB Audio Pipeline",
        lead: "Strict metadata governance across hundreds of Markdown records (295+ entries in Games alone), Python export scripting, and verified lossless archive mirroring.",
        kpis: [
          { label: "OBSIDIAN VAULT", value: "5 DBs (295+ Games)" },
          { label: "AUDIO ARCHIVE", value: "9,157 FLAC (~300 GB)" },
          { label: "AUTOMATION", value: "mega_exporter.py" }
        ],
        secGoalTitle: "Context & Goal",
        goal: "Build maintainable, vendor-independent data structures alongside reproducible integrity verification and mobile storage mirroring for large digital media collections.",
        secImplTitle: "Technical Execution",
        steps: [
          "Designed 5 structured Obsidian databases (_GDatabase, _MDatabase, _RDatabase, _ADatabase, _BDatabase) enforcing strict YAML frontmatter schemas, Dataview queries, and custom CSS snippets.",
          "Integrated Python export automation (mega_exporter.py) triggered directly inside Obsidian via the Shell Commands plugin - parses YAML tiers/indices and outputs sorted flat lists to Desktop.",
          "Curated a ~300 GB lossless FLAC archive (9,157 tracks / 350+ albums) with spectral integrity verification, standardized track numbering, and VGMdb tagging in foobar2000 & Mp3tag.",
          "Built a batch transcoding mirror (FLAC -> Opus) synced via Google Drive (5 TB) to keep a full offline mobile library within 128 GB device limits."
        ],
        stack: ["Obsidian", "YAML / Dataview", "Python", "PowerShell", "foobar2000", "Mp3tag", "FLAC / Opus", "Google Drive Sync"],
        gallery: [
          { src: "assets/shot-obsidian.webp", caption: "Obsidian Dataview · Games Database (295 Entries, Custom CSS)" }
        ],
        codeFile: "mega_exporter.py",
        codeSnippet: MEGA_EXPORTER_CODE
      },
      ua: {
        eyebrow: "КЕЙС 04 · БАЗИ ДАНИХ ТА АВТОМАТИЗАЦІЯ АРХІВУ",
        title: "Структуровані бази Obsidian та аудіо-пайплайн на 300 ГБ",
        lead: "Жорсткі стандарти метаданих для сотень Markdown-записів (295+ позицій лише в Games), Python-автоматизація експорту та перевірений lossless-архів.",
        kpis: [
          { label: "OBSIDIAN VAULT", value: "5 баз (295+ ігор)" },
          { label: "АУДІО-АРХІВ", value: "9'157 FLAC (~300 ГБ)" },
          { label: "АВТОМАТИЗАЦІЯ", value: "mega_exporter.py" }
        ],
        secGoalTitle: "Задача та мета",
        goal: "Створити довговічні структури даних без прив'язки до закритих сервісів, а також налагодити перевірку якості та синхронізацію великого медіаархіву на смартфон із обмеженою пам'яттю (128 ГБ).",
        secImplTitle: "Технічна реалізація",
        steps: [
          "Побудова 5 структурованих баз в Obsidian (_GDatabase, _MDatabase, _RDatabase, _ADatabase, _BDatabase) зі строгими YAML-схемами, динамічними таблицями Dataview та власними CSS-сніпетами.",
          "Python-скрипт автоматизації (mega_exporter.py), винесений окремою кнопкою в інтерфейс Obsidian через плагін Shell Commands - парсить YAML-тири/індекси та експортує відсортовані списки на Робочий стіл.",
          "Систематизація ~300 ГБ lossless FLAC-архіву (9'157 треків / 350+ альбомів): перевірка спектрограм на реальний lossless, єдиний стандарт нумерації та тегування по базі VGMdb у foobar2000 і Mp3tag.",
          "Пакетна конвертація дзеркала (FLAC -> Opus) із синхронізацією через Google Drive (5 ТБ) для офлайн-бібліотеки на телефоні."
        ],
        stack: ["Obsidian", "YAML / Dataview", "Python", "PowerShell", "foobar2000", "Mp3tag", "FLAC / Opus", "Google Drive Sync"],
        gallery: [
          { src: "assets/shot-obsidian.webp", caption: "Obsidian Dataview · База Games (295 записів, кастомний CSS)" }
        ],
        codeFile: "mega_exporter.py",
        codeSnippet: MEGA_EXPORTER_CODE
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
      ua: {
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

  function detectInitialLang() {
    let saved = localStorage.getItem("portfolio_lang");
    if (saved === "uk") {
      saved = "ua";
      localStorage.setItem("portfolio_lang", "ua");
    }
    if (saved && i18n[saved]) return saved;
    const langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];
    for (const raw of langs) {
      const code = String(raw || "").toLowerCase();
      if (code.startsWith("uk") || code.startsWith("ru")) return "ua";
      if (code.startsWith("en")) return "en";
      if (code.startsWith("de")) return "de";
    }
    return "de";
  }

  let currentLang = detectInitialLang();

  const savedTheme = localStorage.getItem("portfolio_theme");
  const systemLightMq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  let currentTheme =
    savedTheme === "dark" || savedTheme === "paper"
      ? savedTheme
      : systemLightMq && systemLightMq.matches
        ? "paper"
        : "dark";

  const routes = ["home", "projects", "skills", "background", "contact"];
  const routeAliases = {
    projekte: "projects",
    kompetenzen: "skills",
    werdegang: "background",
    kontakt: "contact"
  };

  function resolveRoute(raw) {
    const clean = String(raw || "").replace(/^#/, "").trim().toLowerCase();
    return routeAliases[clean] || clean;
  }
  let currentIndex = 0;

  const navContainers = [
    document.getElementById("desktop-nav"),
    document.getElementById("mobile-nav")
  ].filter(Boolean);

  const pages = Array.from(document.querySelectorAll(".page"));
  const langSwitchEl = document.getElementById("lang-switch");
  const langIndicator = document.getElementById("lang-indicator");
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  // -------------------------------------------------------
  // Two-Layer 1:1 GPU Cursor Light (Compact + Smooth Idle Cool-Down + Sensor Dead-Zone)
  // -------------------------------------------------------
  function initCursorLightSystem() {
    const backGlow = document.getElementById("cursor-backlight");
    const topGlow = document.getElementById("cursor-topglow");
    if (!backGlow && !topGlow) return;
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;

    const backHalf = 220; // 440px / 2
    const topHalf = 120;  // 240px / 2
    const IDLE_DELAY_MS = 950;
    const WAKE_DEADZONE_PX = 5;

    let px = -999;
    let py = -999;
    let sleepX = -999;
    let sleepY = -999;
    let rafPending = false;
    let isVisible = false;
    let idleTimer = null;

    function flush() {
      rafPending = false;
      if (backGlow) {
        backGlow.style.transform = `translate3d(${(px - backHalf).toFixed(1)}px, ${(py - backHalf).toFixed(1)}px, 0)`;
      }
      if (topGlow) {
        topGlow.style.transform = `translate3d(${(px - topHalf).toFixed(1)}px, ${(py - topHalf).toFixed(1)}px, 0)`;
      }
    }

    function fadeOutGlow() {
      clearTimeout(idleTimer);
      idleTimer = null;
      isVisible = false;
      sleepX = px;
      sleepY = py;
      if (backGlow) backGlow.classList.remove("visible");
      if (topGlow) topGlow.classList.remove("visible");
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        const nx = e.clientX;
        const ny = e.clientY;

        if (!isVisible) {
          if (sleepX !== -999 && Math.hypot(nx - sleepX, ny - sleepY) < WAKE_DEADZONE_PX) {
            return;
          }
          isVisible = true;
          if (backGlow) backGlow.classList.add("visible");
          if (topGlow) topGlow.classList.add("visible");
        }

        px = nx;
        py = ny;
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(flush);
        }

        clearTimeout(idleTimer);
        idleTimer = setTimeout(fadeOutGlow, IDLE_DELAY_MS);
      },
      { passive: true }
    );

    document.documentElement.addEventListener("pointerleave", fadeOutGlow);
    window.addEventListener("blur", fadeOutGlow);
  }

  // -------------------------------------------------------
  // Kirby Renderer Helper (Reusable for Header + Flying Smash Projectile)
  // -------------------------------------------------------
  function drawKirby3D(ctx, size, angle, bobAmp, glowAlpha, dizzy) {
    ctx.clearRect(0, 0, size, size);
    const scale = size / 44;
    ctx.save();
    ctx.scale(scale, scale);

    const cx = 22;
    const bob = Math.sin(angle * 2) * bobAmp;
    const cy = 21.5 + bob;
    const R = 12.2;

    // Subtle built-in shadow/charge aura (no CSS filter on canvas wrapper)
    const auraR = glowAlpha > 0 ? R * (1.45 + glowAlpha * 0.4) : R * 1.15;
    const aura = ctx.createRadialGradient(cx, cy + 2, 2, cx, cy + 2, auraR);
    if (glowAlpha > 0) {
      aura.addColorStop(0, `rgba(255, 110, 165, ${(0.42 * glowAlpha).toFixed(3)})`);
      aura.addColorStop(1, "rgba(255, 110, 165, 0)");
    } else {
      aura.addColorStop(0, "rgba(217, 56, 85, 0.22)");
      aura.addColorStop(1, "rgba(217, 56, 85, 0)");
    }
    ctx.beginPath();
    ctx.arc(cx, cy + 2, auraR, 0, Math.PI * 2);
    ctx.fillStyle = aura;
    ctx.fill();

    function rotY(x, y, z, a) {
      const c = Math.cos(a);
      const s = Math.sin(a);
      return { x: x * c + z * s, y, z: -x * s + z * c };
    }

    function drawOval(ox, oy, rx, ry, rot, fill, stroke) {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
      ctx.restore();
    }

    const armSwing = Math.sin(angle * 2) * (bobAmp > 0 ? 1.35 : 0);
    const parts = [];

    const fL = rotY(-5.4, 10.6, 2.1, angle);
    const fR = rotY(5.4, 10.6, 2.1, angle);
    parts.push({
      z: fL.z,
      draw: () => drawOval(cx + fL.x, cy + fL.y, 5.2, 3.0, -0.14, "#cc294b", "#8a1630")
    });
    parts.push({
      z: fR.z,
      draw: () => drawOval(cx + fR.x, cy + fR.y, 5.2, 3.0, 0.14, "#cc294b", "#8a1630")
    });

    const aL = rotY(-12.2, -0.6 + armSwing, 0.8, angle);
    const aR = rotY(12.2, -0.6 - armSwing, 0.8, angle);
    parts.push({
      z: aL.z,
      draw: () => drawOval(cx + aL.x, cy + aL.y, 4.1, 3.1, -0.35, "#f7a2c6", "#d16c96")
    });
    parts.push({
      z: aR.z,
      draw: () => drawOval(cx + aR.x, cy + aR.y, 4.1, 3.1, 0.35, "#f7a2c6", "#d16c96")
    });

    parts.push({
      z: 0,
      draw: () => {
        const grad = ctx.createRadialGradient(cx - 4.2, cy - 4.8, 1.8, cx, cy, R * 1.15);
        grad.addColorStop(0, glowAlpha > 0.5 ? "#fff0f6" : "#ffe0ee");
        grad.addColorStop(0.45, glowAlpha > 0.5 ? "#ff92be" : "#faa8cb");
        grad.addColorStop(1, glowAlpha > 0.5 ? "#e64e88" : "#d9739d");
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = "rgba(176, 86, 125, 0.45)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
    });

    parts.sort((p1, p2) => p1.z - p2.z);
    parts.forEach((p) => p.draw());

    function projectFace(yaw, pitch) {
      const a = yaw + angle;
      const nz = Math.cos(pitch) * Math.cos(a);
      const nx = Math.cos(pitch) * Math.sin(a);
      const ny = Math.sin(pitch);
      return {
        x: cx + nx * (R - 0.6),
        y: cy + ny * (R - 0.6),
        z: nz
      };
    }

    [-0.64, 0.64].forEach((yaw) => {
      const pt = projectFace(yaw, 0.14);
      if (pt.z > 0.14) {
        drawOval(pt.x, pt.y, 2.35 * Math.max(0.28, pt.z), 1.35, 0, "rgba(235, 94, 146, 0.78)");
      }
    });

    [-0.31, 0.31].forEach((yaw) => {
      const pt = projectFace(yaw, -0.14);
      if (pt.z > 0.16) {
        const wScale = Math.max(0.26, pt.z);
        if (dizzy) {
          // > < dizzy impact eyes
          ctx.save();
          ctx.strokeStyle = "#141628";
          ctx.lineWidth = 1.4;
          ctx.lineCap = "round";
          ctx.beginPath();
          const dir = yaw < 0 ? 1 : -1;
          ctx.moveTo(pt.x - 1.5 * dir * wScale, pt.y - 2.0);
          ctx.lineTo(pt.x + 1.5 * dir * wScale, pt.y);
          ctx.lineTo(pt.x - 1.5 * dir * wScale, pt.y + 2.0);
          ctx.stroke();
          ctx.restore();
        } else {
          drawOval(pt.x, pt.y, 1.55 * wScale, 3.2, 0, "#141628");
          drawOval(pt.x, pt.y + 1.35, 1.05 * wScale, 1.15, 0, "#2f7ef7");
          drawOval(pt.x - 0.15 * wScale, pt.y - 1.3, 0.72 * wScale, 1.05, 0, "#ffffff");
        }
      }
    });

    const mouth = projectFace(0, 0.18);
    if (mouth.z > 0.18) {
      const wScale = Math.max(0.3, mouth.z);
      if (dizzy) {
        drawOval(mouth.x, mouth.y + 0.3, 2.3 * wScale, 2.1, 0, "#9e1d36");
      } else {
        drawOval(mouth.x, mouth.y, 1.55 * wScale, 1.25, 0, "#9e1d36");
        drawOval(mouth.x, mouth.y + 0.45, 0.95 * wScale, 0.55, 0, "#ff92b6");
      }
    }

    ctx.restore();
  }

  // -------------------------------------------------------
  // Easter Egg #2: Kirby 20-Click Super-Spin -> Detach -> UI Panel Smash!
  // -------------------------------------------------------
  let isKirbyRampage = false;
  let cancelKirbyRampageNow = null;

  function initSpinningKirby() {
    const canvas = document.getElementById("kirby-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const size = 44;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.scale(dpr, dpr);

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const brandBtn = canvas.closest(".brand");
    const kirbyWrap = canvas.closest(".kirby-wrap");

    let angle = 0;
    let spinVel = 0.028;
    const baseVel = 0.028;
    let rafId = null;

    // 20-click charge tracker
    const SMASH_CLICKS = 20;
    let chargeCount = 0;
    let lastClickTs = 0;
    let decayTimer = null;

    function resetCharge() {
      chargeCount = 0;
      if (kirbyWrap) {
        kirbyWrap.classList.remove("charging");
        kirbyWrap.style.removeProperty("--k-scale");
        kirbyWrap.style.removeProperty("--k-shake");
      }
    }

    function launchKirbySmash() {
      if (isKirbyRampage) return;
      // Don't smash if a modal is covering the page
      if (document.querySelector(".modal-backdrop.open")) {
        resetCharge();
        return;
      }

      isKirbyRampage = true;
      resetCharge();

      const startRect = canvas.getBoundingClientRect();
      canvas.style.opacity = "0";

      // Create flying projectile Kirby canvas
      const projSize = 84;
      const proj = document.createElement("canvas");
      proj.className = "kirby-projectile";
      proj.width = Math.round(projSize * dpr);
      proj.height = Math.round(projSize * dpr);
      const pCtx = proj.getContext("2d");
      pCtx.scale(dpr, dpr);
      document.body.appendChild(proj);

      // Collect visible UI panels on the active page (no nested duplicates)
      const activePage = document.querySelector(".page.active");
      const rawCandidates = activePage
        ? Array.from(
            activePage.querySelectorAll(
              ".status-badge, .hero-title, .hero-subtitle, .hero-actions .btn, .overview-card, .bottom-cta-bar, .page-header, .project-card, .skill-card, .timeline-item, .dossier-summary, .contact-lead, .meta-box, .contact-actions .btn, .page-pager .btn"
            )
          )
        : [];

      const candidates = rawCandidates.filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        if (r.bottom < -40 || r.top > window.innerHeight + 160) return false;
        // Skip if an ancestor is already in the list
        return !rawCandidates.some((other) => other !== el && other.contains(el));
      });

      // Impact target: center of the visible panel cluster
      let targetX = window.innerWidth * 0.5;
      let targetY = Math.min(window.innerHeight * 0.52, 420);
      if (candidates.length > 0) {
        let sx = 0;
        let sy = 0;
        const sample = candidates.slice(0, Math.min(candidates.length, 6));
        sample.forEach((el) => {
          const r = el.getBoundingClientRect();
          sx += r.left + r.width * 0.5;
          sy += r.top + r.height * 0.5;
        });
        targetX = sx / sample.length;
        targetY = Math.max(150, Math.min(window.innerHeight - 160, sy / sample.length));
      }

      const startX = startRect.left + startRect.width * 0.5;
      const startY = startRect.top + startRect.height * 0.5;
      let kx = startX;
      let ky = startY;
      let kAngle = angle;
      let kTilt = 0;
      let kScale = 44 / projSize;

      const LAUNCH_MS = 340;
      const SCATTER_MS = 3500;
      const launchStart = performance.now();
      let phase = "launch"; // launch -> scatter -> reassemble
      let scatterStart = 0;
      let lastTs = launchStart;
      let animRaf = null;
      let reassembleTimer = null;
      let cleanupTimer = null;

      // Physics bodies for panels & Kirby
      let bodies = [];
      let kvx = 0;
      let kvy = 0;
      let kvr = 0;

      const stageEl = document.querySelector(".stage-wrapper");

      function triggerImpact() {
        phase = "scatter";
        scatterStart = performance.now();

        // Spawn shockwave ring at impact
        const ring = document.createElement("div");
        ring.className = "kirby-impact-ring";
        ring.style.left = `${targetX}px`;
        ring.style.top = `${targetY}px`;
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 620);

        if (stageEl) {
          stageEl.classList.remove("stage-impact-shake");
          void stageEl.offsetWidth;
          stageEl.classList.add("stage-impact-shake");
        }

        // Kirby rebounds & tumbles like Bocchi into the pile
        kvx = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 200);
        kvy = -520 - Math.random() * 180;
        kvr = (Math.random() > 0.5 ? 1 : -1) * 760;

        const vw = window.innerWidth;
        const vh = window.innerHeight;

        bodies = candidates.map((el) => {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          let dx = cx - targetX;
          let dy = cy - targetY;
          const dist = Math.hypot(dx, dy) || 1;
          dx /= dist;
          dy /= dist;

          const force = Math.max(360, 1080 - dist * 0.65);
          const vx = dx * force + (Math.random() - 0.5) * 340;
          const vy = dy * force * 0.65 - (340 + Math.random() * 380);
          const vr = (dx >= 0 ? 1 : -1) * (140 + Math.random() * 300);

          el.style.transition = "none";
          el.style.willChange = "transform";
          el.style.pointerEvents = "none";
          el.style.position = el.style.position || "relative";
          el.style.zIndex = "35";

          return {
            el,
            rect,
            x: 0,
            y: 0,
            vx,
            vy,
            rot: 0,
            vr,
            minX: -rect.left + 8,
            maxX: vw - rect.right - 8,
            maxY: Math.max(40, vh - rect.bottom - 18)
          };
        });
      }

      function beginReassemble() {
        if (phase === "reassemble") return;
        phase = "reassemble";
        if (animRaf) cancelAnimationFrame(animRaf);
        clearTimeout(reassembleTimer);

        // Smoothly pull every scattered panel back into place
        bodies.forEach((b) => {
          b.el.style.transition = "transform 0.85s cubic-bezier(0.22, 1.16, 0.36, 1)";
          b.el.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
        });

        // Fly Kirby smoothly back into the header slot
        const homeRect = canvas.getBoundingClientRect();
        const homeX = homeRect.left + homeRect.width * 0.5;
        const homeY = homeRect.top + homeRect.height * 0.5;
        drawKirby3D(pCtx, projSize, 0, 0, 0, false);

        proj.style.transition = "transform 0.78s cubic-bezier(0.22, 1.12, 0.36, 1), opacity 0.25s ease 0.58s";
        proj.style.transform = `translate3d(${(homeX - projSize * 0.5).toFixed(1)}px, ${(homeY - projSize * 0.5).toFixed(1)}px, 0) rotate(0deg) scale(${(44 / projSize).toFixed(3)})`;
        proj.style.opacity = "0";

        cleanupTimer = setTimeout(() => {
          bodies.forEach((b) => {
            b.el.style.transition = "";
            b.el.style.transform = "";
            b.el.style.willChange = "";
            b.el.style.pointerEvents = "";
            b.el.style.zIndex = "";
          });
          if (stageEl) stageEl.classList.remove("stage-impact-shake");
          proj.remove();
          canvas.style.opacity = "";
          spinVel = baseVel;
          isKirbyRampage = false;
          cancelKirbyRampageNow = null;
        }, 880);
      }

      cancelKirbyRampageNow = beginReassemble;

      function step(now) {
        const dt = Math.min(0.032, Math.max(0.004, (now - lastTs) / 1000));
        lastTs = now;

        if (phase === "launch") {
          const t = Math.min(1, (now - launchStart) / LAUNCH_MS);
          const ease = t * t * (2.2 - 1.2 * t); // accelerating rocket curve
          const arcLift = Math.sin(t * Math.PI) * -90;
          kx = startX + (targetX - startX) * ease;
          ky = startY + (targetY - startY) * ease + arcLift;
          kScale = (44 / projSize) + (1.15 - 44 / projSize) * ease;
          kAngle += 0.68;
          kTilt += 24;

          drawKirby3D(pCtx, projSize, kAngle, 0.6, 1, false);
          proj.style.transform = `translate3d(${(kx - projSize * 0.5).toFixed(1)}px, ${(ky - projSize * 0.5).toFixed(1)}px, 0) rotate(${kTilt.toFixed(1)}deg) scale(${kScale.toFixed(3)})`;

          if (t >= 1) {
            triggerImpact();
          }
          animRaf = requestAnimationFrame(step);
        } else if (phase === "scatter") {
          const gravity = 1750;
          const vw = window.innerWidth;
          const vh = window.innerHeight;

          // Update Kirby projectile physics
          kvy += gravity * dt;
          kx += kvx * dt;
          ky += kvy * dt;
          kTilt += kvr * dt;
          kAngle += 0.28;

          const kRad = 28;
          if (kx < kRad) {
            kx = kRad;
            kvx = Math.abs(kvx) * 0.62;
          } else if (kx > vw - kRad) {
            kx = vw - kRad;
            kvx = -Math.abs(kvx) * 0.62;
          }
          if (ky > vh - kRad - 12) {
            ky = vh - kRad - 12;
            kvy = -Math.abs(kvy) * 0.54;
            kvx *= 0.82;
            kvr *= 0.76;
          }

          drawKirby3D(pCtx, projSize, kAngle, 0, 0.25, true);
          proj.style.transform = `translate3d(${(kx - projSize * 0.5).toFixed(1)}px, ${(ky - projSize * 0.5).toFixed(1)}px, 0) rotate(${kTilt.toFixed(1)}deg) scale(1.02)`;

          // Update scattered UI panel bodies
          for (let i = 0; i < bodies.length; i++) {
            const b = bodies[i];
            b.vy += gravity * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.rot += b.vr * dt;

            if (b.x < b.minX) {
              b.x = b.minX;
              b.vx = Math.abs(b.vx) * 0.45;
              b.vr *= 0.8;
            } else if (b.x > b.maxX) {
              b.x = b.maxX;
              b.vx = -Math.abs(b.vx) * 0.45;
              b.vr *= 0.8;
            }

            if (b.y > b.maxY) {
              b.y = b.maxY;
              b.vy = -Math.abs(b.vy) * 0.42;
              b.vx *= 0.78;
              b.vr *= 0.72;
              if (Math.abs(b.vy) < 35) b.vy = 0;
            }

            b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`;
          }

          if (now - scatterStart >= SCATTER_MS) {
            beginReassemble();
          } else {
            animRaf = requestAnimationFrame(step);
          }
        }
      }

      animRaf = requestAnimationFrame(step);
    }

    if (brandBtn) {
      brandBtn.addEventListener("pointerenter", () => {
        if (!isKirbyRampage) spinVel = Math.max(spinVel, 0.12);
      });

      // Capture-phase click handler so rapid clicking Kirby charges him on ANY page without hijacking route navigation
      brandBtn.addEventListener("click", (e) => {
        if (isKirbyRampage) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        const now = Date.now();
        if (now - lastClickTs > 1350) {
          chargeCount = 0;
        }
        lastClickTs = now;
        chargeCount += 1;

        clearTimeout(decayTimer);
        decayTimer = setTimeout(resetCharge, 1450);

        // Clicking directly on Kirby (or rapid clicking anywhere on brand) stays on the current page so you can smash ANY page!
        const hitKirbyDirectly = Boolean(e.target.closest(".kirby-wrap"));
        if (hitKirbyDirectly || chargeCount >= 2) {
          e.preventDefault();
          e.stopPropagation();
        }

        const progress = Math.min(1, chargeCount / SMASH_CLICKS);
        spinVel = Math.min(0.95, 0.16 + progress * 0.8);

        if (kirbyWrap && chargeCount >= 3) {
          kirbyWrap.classList.add("charging");
          kirbyWrap.style.setProperty("--k-scale", (1.06 + progress * 0.3).toFixed(2));
          kirbyWrap.style.setProperty("--k-shake", (0.8 + progress * 3.2).toFixed(2) + "px");
        }

        if (chargeCount >= SMASH_CLICKS) {
          clearTimeout(decayTimer);
          launchKirbySmash();
        }
      }, true);
    }

    function drawFrame() {
      rafId = null;
      if (!isKirbyRampage) {
        const glowAlpha = chargeCount >= 3 ? Math.min(1, (chargeCount - 2) / (SMASH_CLICKS - 2)) : 0;
        drawKirby3D(ctx, size, angle, reducedMotion ? 0 : 1.15, glowAlpha, false);
      }

      if (!reducedMotion && !document.hidden) {
        angle += spinVel;
        spinVel += (baseVel - spinVel) * 0.04;
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !reducedMotion && rafId === null) {
        rafId = requestAnimationFrame(drawFrame);
      }
    });

    drawFrame();
  }

  // -------------------------------------------------------
  // Dual Nav System (Desktop Top Bar + Independent Mobile Bottom Dock)
  // -------------------------------------------------------
  function updateIndicatorForNav(navEl, activeBtn, animateStretch = false) {
    if (!navEl || !activeBtn) return;
    const indicator = navEl.querySelector(".nav-indicator");
    if (!indicator) return;

    const parentRect = navEl.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (parentRect.width === 0 || btnRect.width === 0) return;

    const targetX = btnRect.left - parentRect.left;
    const targetW = btnRect.width;
    const prevX = parseFloat(indicator.dataset.lastX || "0");

    if (animateStretch && Math.abs(targetX - prevX) > 4) {
      const dist = Math.min(Math.abs(targetX - prevX), 260);
      const stretchX = 1 + (dist / 260) * 0.18;
      const squashY = 1 - (dist / 260) * 0.09;
      indicator.style.width = `${targetW}px`;
      indicator.style.transform = `translateX(${targetX}px) scale(${stretchX.toFixed(3)}, ${squashY.toFixed(3)})`;
      clearTimeout(indicator._settleTimer);
      indicator._settleTimer = setTimeout(() => {
        indicator.style.transform = `translateX(${targetX}px) scale(1, 1)`;
      }, 160);
    } else {
      indicator.style.width = `${targetW}px`;
      indicator.style.transform = `translateX(${targetX}px) scale(1, 1)`;
    }
    indicator.dataset.lastX = String(targetX);
  }

  function syncAllNavIndicators(animateStretch = false) {
    const activeRoute = routes[currentIndex];
    navContainers.forEach((navEl) => {
      const btns = Array.from(navEl.querySelectorAll(".nav-btn"));
      btns.forEach((btn) => {
        const match = btn.dataset.target === activeRoute;
        btn.classList.toggle("active", match);
        if (match) {
          updateIndicatorForNav(navEl, btn, animateStretch);
        }
      });
    });
  }

  function triggerActiveTabFeedback(route) {
    navContainers.forEach((navEl) => {
      const indicator = navEl.querySelector(".nav-indicator");
      const activeBtn = navEl.querySelector(`.nav-btn[data-target="${route}"]`);
      if (!indicator || !activeBtn) return;
      indicator.classList.remove("nudge");
      activeBtn.classList.remove("nudge-pop");
      void indicator.offsetWidth;
      indicator.classList.add("nudge");
      activeBtn.classList.add("nudge-pop");
    });
    if (window.scrollY > 24) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Setup elastic touch/mouse drag-scrubbing on BOTH Desktop and Mobile navs
  navContainers.forEach((navEl) => {
    const indicator = navEl.querySelector(".nav-indicator");
    const btns = Array.from(navEl.querySelectorAll(".nav-btn"));
    if (!indicator) return;

    let isScrubbing = false;
    let startX = 0;
    let hasMoved = false;
    let hoveredBtn = null;

    navEl.addEventListener("pointerdown", (e) => {
      const btn = e.target.closest(".nav-btn");
      if (!btn) return;
      isScrubbing = true;
      hasMoved = false;
      startX = e.clientX;
      hoveredBtn = btn;
    });

    window.addEventListener("pointermove", (e) => {
      if (!isScrubbing) return;
      const dx = e.clientX - startX;
      if (!hasMoved && Math.abs(dx) < 8) return;
      if (!hasMoved) {
        hasMoved = true;
        indicator.classList.add("dragging");
      }

      const barRect = navEl.getBoundingClientRect();
      const pad = 6;
      const indW = indicator.getBoundingClientRect().width || 72;
      const rawX = e.clientX - barRect.left - indW * 0.5;
      const clampedX = Math.max(pad, Math.min(barRect.width - indW - pad, rawX));
      indicator.style.transform = `translateX(${clampedX}px) scale(1.07, 0.94)`;

      const centerPx = e.clientX;
      let closest = hoveredBtn;
      let minDist = Infinity;
      btns.forEach((b) => {
        const r = b.getBoundingClientRect();
        const d = Math.abs(centerPx - (r.left + r.width * 0.5));
        if (d < minDist) {
          minDist = d;
          closest = b;
        }
      });
      hoveredBtn = closest;
      btns.forEach((b) => b.classList.toggle("active", b === hoveredBtn));
    });

    function cancelScrub() {
      if (!isScrubbing) return;
      isScrubbing = false;
      hasMoved = false;
      indicator.classList.remove("dragging");
      syncAllNavIndicators(false);
    }

    window.addEventListener("pointercancel", cancelScrub);

    window.addEventListener("pointerup", () => {
      if (!isScrubbing) return;
      isScrubbing = false;
      indicator.classList.remove("dragging");
      if (hasMoved && hoveredBtn) {
        const targetRoute = hoveredBtn.dataset.target;
        if (targetRoute === routes[currentIndex]) {
          syncAllNavIndicators(false);
          triggerActiveTabFeedback(targetRoute);
        } else {
          navigateTo(targetRoute);
        }
      }
      hasMoved = false;
    });
  });

  // -------------------------------------------------------
  // Theme & Language Switching
  // -------------------------------------------------------
  const metaThemeColor = document.getElementById("meta-theme-color");
  const tgQrImg = document.getElementById("tg-qr-img");

  function applyTheme(theme, persist = false) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    if (persist) {
      localStorage.setItem("portfolio_theme", theme);
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", theme === "paper" ? "#ebe4d1" : "#0f0d0b");
    }
    if (tgQrImg) {
      tgQrImg.src = theme === "paper" ? "assets/telegram-qr-paper.webp" : "assets/telegram-qr-dark.webp";
    }
    updateThemeLabel();
    if (window.__updateCadTheme) window.__updateCadTheme(theme);
  }

  if (systemLightMq && systemLightMq.addEventListener) {
    systemLightMq.addEventListener("change", (e) => {
      if (!localStorage.getItem("portfolio_theme")) {
        applyTheme(e.matches ? "paper" : "dark", false);
      }
    });
  }

  function updateThemeLabel() {
    if (!themeLabel) return;
    const dict = i18n[currentLang];
    themeLabel.textContent = currentTheme === "dark" ? dict["theme.toPaper"] : dict["theme.toDark"];
  }

  function applyLanguage(lang, persist = false) {
    if (!i18n[lang]) return;
    currentLang = lang;
    if (persist) {
      localStorage.setItem("portfolio_lang", lang);
    }
    document.documentElement.lang = lang === "de" ? "de-CH" : lang === "ua" ? "uk" : lang;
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
      syncAllNavIndicators(false);
      updateLangIndicator(true);
    });
  }

  function updateLangIndicator(animateStretch = false) {
    if (!langSwitchEl || !langIndicator) return;
    const activeBtn = langButtons.find((b) => b.dataset.lang === currentLang);
    if (!activeBtn) return;

    const parentRect = langSwitchEl.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (parentRect.width === 0 || btnRect.width === 0) return;

    const targetX = btnRect.left - parentRect.left;
    const targetW = btnRect.width;
    const prevX = parseFloat(langIndicator.dataset.lastX || String(targetX));

    if (animateStretch && Math.abs(targetX - prevX) > 3) {
      const dist = Math.min(Math.abs(targetX - prevX), 120);
      const stretchX = 1 + (dist / 120) * 0.22;
      const squashY = 1 - (dist / 120) * 0.1;
      langIndicator.style.width = `${targetW}px`;
      langIndicator.style.transform = `translateX(${targetX}px) scale(${stretchX.toFixed(3)}, ${squashY.toFixed(3)})`;
      clearTimeout(langIndicator._settleTimer);
      langIndicator._settleTimer = setTimeout(() => {
        langIndicator.style.transform = `translateX(${targetX}px) scale(1, 1)`;
      }, 150);
    } else {
      langIndicator.style.width = `${targetW}px`;
      langIndicator.style.transform = `translateX(${targetX}px) scale(1, 1)`;
    }
    langIndicator.dataset.lastX = String(targetX);
  }

  function triggerLangNudge(btn) {
    if (!langIndicator || !btn) return;
    langIndicator.classList.remove("nudge");
    btn.classList.remove("nudge-pop");
    void langIndicator.offsetWidth;
    langIndicator.classList.add("nudge");
    btn.classList.add("nudge-pop");
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang === currentLang) {
        triggerLangNudge(btn);
      } else {
        applyLanguage(btn.dataset.lang, true);
      }
    });
  });

  // Elastic drag-scrubbing on language pill (matching desktop/mobile nav bar)
  if (langSwitchEl && langIndicator) {
    let isLangScrubbing = false;
    let langStartX = 0;
    let langMoved = false;
    let langHovered = null;

    langSwitchEl.addEventListener("pointerdown", (e) => {
      const btn = e.target.closest(".lang-btn");
      if (!btn) return;
      isLangScrubbing = true;
      langMoved = false;
      langStartX = e.clientX;
      langHovered = btn;
    });

    window.addEventListener("pointermove", (e) => {
      if (!isLangScrubbing) return;
      if (!langMoved && Math.abs(e.clientX - langStartX) < 6) return;
      if (!langMoved) {
        langMoved = true;
        langIndicator.classList.add("dragging");
      }

      const barRect = langSwitchEl.getBoundingClientRect();
      const pad = 4;
      const indW = langIndicator.getBoundingClientRect().width || 38;
      const rawX = e.clientX - barRect.left - indW * 0.5;
      const clampedX = Math.max(pad, Math.min(barRect.width - indW - pad, rawX));
      langIndicator.style.transform = `translateX(${clampedX}px) scale(1.1, 0.92)`;

      let closest = langHovered;
      let minDist = Infinity;
      langButtons.forEach((b) => {
        const r = b.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width * 0.5));
        if (d < minDist) {
          minDist = d;
          closest = b;
        }
      });
      langHovered = closest;
      langButtons.forEach((b) => b.classList.toggle("active", b === langHovered));
    });

    function finishLangScrub(commit) {
      if (!isLangScrubbing) return;
      isLangScrubbing = false;
      langIndicator.classList.remove("dragging");
      if (commit && langMoved && langHovered) {
        if (langHovered.dataset.lang === currentLang) {
          updateLangIndicator(false);
          triggerLangNudge(langHovered);
        } else {
          applyLanguage(langHovered.dataset.lang, true);
        }
      } else if (langMoved) {
        langButtons.forEach((b) => b.classList.toggle("active", b.dataset.lang === currentLang));
        updateLangIndicator(false);
      }
      langMoved = false;
    }

    window.addEventListener("pointercancel", () => finishLangScrub(false));
    window.addEventListener("pointerup", () => finishLangScrub(true));
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "paper" : "dark", true);
    });
  }

  // -------------------------------------------------------
  // Directional Horizontal Page Navigation (Zero Jitter on Active Tab)
  // -------------------------------------------------------
  function navigateTo(route, updateHash = true) {
    const nextIndex = routes.indexOf(route);
    if (nextIndex === -1) return;

    if (isKirbyRampage && cancelKirbyRampageNow) {
      cancelKirbyRampageNow();
    }

    if (nextIndex === currentIndex && pages[currentIndex].classList.contains("active")) {
      triggerActiveTabFeedback(route);
      return;
    }

    const direction = nextIndex > currentIndex ? "enter-from-right" : "enter-from-left";
    currentIndex = nextIndex;

    syncAllNavIndicators(true);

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

    if (window.__syncCadRenderState) {
      window.__syncCadRenderState();
    }

    if (route === "projects") {
      if (window.__ensureCadLoaded) window.__ensureCadLoaded();
      if (window.__resizeCadViewer) requestAnimationFrame(() => window.__resizeCadViewer());
    }

    if (window.__refreshZoomKirby) window.__refreshZoomKirby();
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
    syncAllNavIndicators(false);
    updateLangIndicator(false);
  });

  window.addEventListener("hashchange", () => {
    const raw = window.location.hash.replace("#", "").toLowerCase();
    const resolved = resolveRoute(raw);
    if (routes.includes(resolved)) {
      navigateTo(resolved, resolved !== raw);
    }
  });

  // -------------------------------------------------------
  // Easter Egg #1: Block-Bound Self-Healing Glass Micro-Crack (10 Rapid Clicks)
  // -------------------------------------------------------
  function initGlassCrackEasterEgg() {
    const taps = [];
    const THRESHOLD = 10;
    const WINDOW_MS = 3000;
    const RADIUS_PX = 50;
    let cooldownUntil = 0;
    let crackCounter = 0;

    function spawnCrack(clientX, clientY, pageX, pageY, targetEl) {
      const ns = "http://www.w3.org/2000/svg";
      const blockHost = targetEl && targetEl.closest(".interactive-card, .surface-panel, .glass-pill");
      const svg = document.createElementNS(ns, "svg");
      const uniqueId = `crack-fade-${++crackCounter}`;

      let cx, cy, maxReach;

      if (blockHost) {
        const rect = blockHost.getBoundingClientRect();
        const w = Math.max(40, rect.width);
        const h = Math.max(40, rect.height);
        cx = Math.max(4, Math.min(w - 4, clientX - rect.left));
        cy = Math.max(4, Math.min(h - 4, clientY - rect.top));
        maxReach = Math.min(260, Math.max(95, Math.hypot(w, h) * 0.42));

        svg.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
        svg.classList.add("glass-crack-block");
        if (getComputedStyle(blockHost).position === "static") {
          blockHost.style.position = "relative";
        }
        blockHost.appendChild(svg);
      } else {
        cx = 130;
        cy = 130;
        maxReach = 115;
        svg.setAttribute("viewBox", "0 0 260 260");
        svg.classList.add("glass-crack-page");
        svg.style.left = `${pageX}px`;
        svg.style.top = `${pageY}px`;
        document.body.appendChild(svg);
      }

      // Soft radial fade mask so cracks taper out naturally instead of clipping abruptly in mid-air
      const defs = document.createElementNS(ns, "defs");
      const grad = document.createElementNS(ns, "radialGradient");
      grad.setAttribute("id", uniqueId);
      grad.setAttribute("gradientUnits", "userSpaceOnUse");
      grad.setAttribute("cx", cx.toFixed(1));
      grad.setAttribute("cy", cy.toFixed(1));
      grad.setAttribute("r", maxReach.toFixed(1));

      const s1 = document.createElementNS(ns, "stop");
      s1.setAttribute("offset", "0%");
      s1.setAttribute("stop-color", "white");
      s1.setAttribute("stop-opacity", "1");

      const s2 = document.createElementNS(ns, "stop");
      s2.setAttribute("offset", "72%");
      s2.setAttribute("stop-color", "white");
      s2.setAttribute("stop-opacity", "0.85");

      const s3 = document.createElementNS(ns, "stop");
      s3.setAttribute("offset", "100%");
      s3.setAttribute("stop-color", "white");
      s3.setAttribute("stop-opacity", "0");

      grad.appendChild(s1);
      grad.appendChild(s2);
      grad.appendChild(s3);

      const mask = document.createElementNS(ns, "mask");
      mask.setAttribute("id", `${uniqueId}-mask`);
      const maskRect = document.createElementNS(ns, "rect");
      maskRect.setAttribute("x", "0");
      maskRect.setAttribute("y", "0");
      maskRect.setAttribute("width", "100%");
      maskRect.setAttribute("height", "100%");
      maskRect.setAttribute("fill", `url(#${uniqueId})`);
      mask.appendChild(maskRect);

      defs.appendChild(grad);
      defs.appendChild(mask);
      svg.appendChild(defs);

      const group = document.createElementNS(ns, "g");
      group.setAttribute("mask", `url(#${uniqueId}-mask)`);
      svg.appendChild(group);

      const impact = document.createElementNS(ns, "circle");
      impact.setAttribute("cx", cx.toFixed(1));
      impact.setAttribute("cy", cy.toFixed(1));
      impact.setAttribute("r", "2.6");
      impact.style.transformOrigin = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
      impact.classList.add("crack-impact");
      group.appendChild(impact);

      const rays = 6 + Math.floor(Math.random() * 4);
      const allPaths = [];

      for (let i = 0; i < rays; i++) {
        const baseAngle = (Math.PI * 2 * i) / rays + (Math.random() - 0.5) * 0.45;
        const segments = 3 + Math.floor(Math.random() * 3);
        const targetRayLen = maxReach * (0.58 + Math.random() * 0.48);
        const segBase = targetRayLen / segments;

        let px = cx;
        let py = cy;
        let d = `M ${px.toFixed(1)} ${py.toFixed(1)}`;

        for (let s = 0; s < segments; s++) {
          const stepLen = segBase * (0.78 + Math.random() * 0.45);
          const jitterAngle = baseAngle + (Math.random() - 0.5) * 0.36;
          const nx = px + Math.cos(jitterAngle) * stepLen;
          const ny = py + Math.sin(jitterAngle) * stepLen;
          d += ` L ${nx.toFixed(1)} ${ny.toFixed(1)}`;

          if (s >= 1 && Math.random() > 0.38) {
            const brAngle = jitterAngle + (Math.random() > 0.5 ? 0.62 : -0.62);
            const brLen = segBase * (0.55 + Math.random() * 0.65);
            const bx = nx + Math.cos(brAngle) * brLen;
            const by = ny + Math.sin(brAngle) * brLen;
            const br = document.createElementNS(ns, "path");
            br.setAttribute("d", `M ${nx.toFixed(1)} ${ny.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)}`);
            br.setAttribute("stroke-width", "0.8");
            br.setAttribute("opacity", "0.72");
            group.appendChild(br);
            allPaths.push(br);
          }

          px = nx;
          py = ny;
        }

        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", d);
        path.setAttribute("stroke-width", (1.05 + Math.random() * 0.55).toFixed(2));
        group.appendChild(path);
        allPaths.push(path);
      }

      allPaths.forEach((p) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
        p.dataset.len = `${len}`;
      });

      requestAnimationFrame(() => {
        allPaths.forEach((p) => {
          p.style.transition = "stroke-dashoffset 0.14s ease-out, opacity 0.14s ease";
          p.style.strokeDashoffset = "0";
        });
      });

      if (blockHost && !isKirbyRampage) {
        blockHost.classList.remove("crack-jolt");
        void blockHost.offsetWidth;
        blockHost.classList.add("crack-jolt");
      }

      setTimeout(() => {
        svg.classList.add("healing");
        allPaths.forEach((p) => {
          p.style.transition = "stroke-dashoffset 0.95s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.95s ease";
          p.style.strokeDashoffset = p.dataset.len;
          p.style.opacity = "0";
        });
        setTimeout(() => svg.remove(), 1000);
      }, 2150);
    }

    document.addEventListener("pointerdown", (e) => {
      if (isKirbyRampage) return;
      if (e.target.closest("#cad-dropzone") || e.target.closest(".brand")) return;
      const now = Date.now();
      if (now < cooldownUntil) return;

      taps.push({ x: e.clientX, y: e.clientY, t: now });
      while (taps.length && now - taps[0].t > WINDOW_MS) {
        taps.shift();
      }

      const nearby = taps.filter((pt) => Math.hypot(pt.x - e.clientX, pt.y - e.clientY) <= RADIUS_PX);
      if (nearby.length >= THRESHOLD) {
        taps.length = 0;
        cooldownUntil = now + 3200;
        spawnCrack(e.clientX, e.clientY, e.pageX, e.pageY, e.target);
      }
    });
  }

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

  function syncModalBodyLock() {
    const anyOpen = Boolean(document.querySelector(".modal-backdrop.open"));
    document.body.classList.toggle("modal-open", anyOpen);
  }

  // Browser History integration so Mobile/Desktop Back closes modals cleanly
  let modalHistoryDepth = 0;
  let suppressPopCount = 0;
  let closeCadModalExternal = null;

  function pushModalHistory(modalId) {
    modalHistoryDepth += 1;
    try {
      history.pushState(
        { portfolioModal: modalId, depth: modalHistoryDepth },
        "",
        window.location.hash || `#${routes[currentIndex]}`
      );
    } catch {}
  }

  function popModalHistory() {
    if (modalHistoryDepth <= 0) return;
    modalHistoryDepth -= 1;
    suppressPopCount += 1;
    try {
      history.back();
    } catch {
      suppressPopCount = Math.max(0, suppressPopCount - 1);
    }
  }

  window.addEventListener("popstate", () => {
    if (suppressPopCount > 0) {
      suppressPopCount -= 1;
      return;
    }
    if (modalHistoryDepth <= 0) return;
    modalHistoryDepth -= 1;

    // Close the topmost open modal without popping history again
    if (tgModal && tgModal.classList.contains("open")) {
      closeTgModal(true);
    } else if (lightboxModal && lightboxModal.classList.contains("open")) {
      closeLightbox(true);
    } else if (detailModal && detailModal.classList.contains("open")) {
      closeDetailModal(true);
    } else if (closeCadModalExternal) {
      closeCadModalExternal(true);
    }
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function openLightbox(src, caption) {
    if (!lightboxModal || !lightboxImg) return;
    const wasOpen = lightboxModal.classList.contains("open");
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption || "SCREENSHOT";
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    syncModalBodyLock();
    if (!wasOpen) pushModalHistory("lightbox");
  }

  function closeLightbox(skipHistory = false) {
    if (!lightboxModal || !lightboxModal.classList.contains("open")) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    syncModalBodyLock();
    if (!skipHistory) popModalHistory();
  }

  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", () => closeLightbox(false));
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox(false);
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

  // GitHub Fork Card Switcher & Lightbox
  const ghPreviewImg = document.getElementById("gh-preview-img");
  const ghTabs = Array.from(document.querySelectorAll(".gh-tab"));
  const zoomGhBtn = document.getElementById("btn-zoom-gh");

  ghTabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.stopPropagation();
      ghTabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (ghPreviewImg) {
        ghPreviewImg.src = tab.dataset.ghSrc;
      }
    });
  });

  function openGhLightbox() {
    if (!ghPreviewImg) return;
    const activeTab = document.querySelector(".gh-tab.active");
    openLightbox(ghPreviewImg.src, activeTab ? activeTab.dataset.ghCap : "kami-koto/flea-tooltip-fork");
  }

  if (zoomGhBtn) {
    zoomGhBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openGhLightbox();
    });
  }
  if (ghPreviewImg) {
    ghPreviewImg.addEventListener("click", openGhLightbox);
  }

  // Obsidian Card Lightbox
  const obsPreviewImg = document.getElementById("obs-preview-img");
  const zoomObsBtn = document.getElementById("btn-zoom-obs");

  function openObsLightbox() {
    if (!obsPreviewImg) return;
    openLightbox(obsPreviewImg.src, "Obsidian Dataview · Games Database (295 Entries)");
  }

  if (zoomObsBtn) {
    zoomObsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openObsLightbox();
    });
  }
  if (obsPreviewImg) {
    obsPreviewImg.addEventListener("click", openObsLightbox);
  }

  // -------------------------------------------------------
  // Technical Case-Study Detail Modal (for ALL 5 Projects)
  // -------------------------------------------------------
  const detailModal = document.getElementById("detail-modal");
  const detailEyebrow = document.getElementById("detail-eyebrow");
  const detailBody = document.getElementById("detail-body");
  const closeDetailBtn = document.getElementById("btn-close-detail");

  function closeDetailModal(skipHistory = false) {
    if (!detailModal || !detailModal.classList.contains("open")) return;
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
    syncModalBodyLock();
    if (!skipHistory) popModalHistory();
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

    const dict = i18n[currentLang];
    let compareHtml = "";
    if (entry.comparison && entry.comparison.length) {
      const hdrs = entry.compareHeaders || ["Metric", "Stock", "Custom", "Gain"];
      compareHtml = `
        <div class="detail-section">
          <h4>${dict["detail.compareTitle"]}</h4>
          <div class="detail-compare-wrap">
            <table class="detail-compare-table">
              <thead>
                <tr>
                  <th>${hdrs[0]}</th>
                  <th>${hdrs[1]}</th>
                  <th>${hdrs[2]}</th>
                  <th style="text-align:right;">${hdrs[3]}</th>
                </tr>
              </thead>
              <tbody>
                ${entry.comparison
                  .map(
                    (row) => `
                  <tr>
                    <td class="cmp-metric">${row.metric}</td>
                    <td class="cmp-stock">${row.stock}</td>
                    <td class="cmp-custom">${row.custom}</td>
                    <td class="cmp-delta"><span class="delta-badge">${row.delta}</span></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    }

    let codeHtml = "";
    if (entry.codeSnippet) {
      codeHtml = `
        <div class="detail-section">
          <h4>${dict["detail.codeTitle"]}</h4>
          <div class="detail-code-wrap">
            <div class="detail-code-head">
              <span class="detail-code-file">${escapeHtml(entry.codeFile || "script.py")}</span>
              <button type="button" class="detail-code-copy" id="detail-copy-code">${dict["code.copy"]}</button>
            </div>
            <pre class="detail-code-pre"><code>${escapeHtml(entry.codeSnippet)}</code></pre>
          </div>
        </div>`;
    }

    let actionBtns = "";
    if (entry.action) {
      if (entry.action.type === "link") {
        actionBtns += `<a class="btn btn-primary btn-md" href="${entry.action.url}" target="_blank" rel="noopener noreferrer">${entry.action.label}</a>`;
      } else if (entry.action.type === "open3d") {
        actionBtns += `<button type="button" class="btn btn-primary btn-md" id="detail-launch-3d">${entry.action.label}</button>`;
      }
    }
    if (entry.secondaryAction && entry.secondaryAction.type === "link") {
      actionBtns += `<a class="btn btn-secondary btn-md glass-btn" href="${entry.secondaryAction.url}" target="_blank" rel="noopener noreferrer">${entry.secondaryAction.label}</a>`;
    }
    const actionHtml = actionBtns ? `<div class="detail-actions">${actionBtns}</div>` : "";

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
      ${compareHtml}
      ${galleryHtml}
      ${codeHtml}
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

    const copyCodeBtn = detailBody.querySelector("#detail-copy-code");
    if (copyCodeBtn && entry.codeSnippet) {
      copyCodeBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(entry.codeSnippet);
          copyCodeBtn.textContent = i18n[currentLang]["code.copied"];
          setTimeout(() => {
            copyCodeBtn.textContent = i18n[currentLang]["code.copy"];
          }, 1800);
        } catch {}
      });
    }

    const launch3dBtn = detailBody.querySelector("#detail-launch-3d");
    if (launch3dBtn) {
      launch3dBtn.addEventListener("click", () => {
        // Reuse current modal history entry when transitioning directly from Detail -> 3D Inspector
        closeDetailModal(true);
        if (window.__openCadModal) window.__openCadModal(true);
      });
    }

    const wasOpen = detailModal.classList.contains("open");
    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
    syncModalBodyLock();
    if (!wasOpen) pushModalHistory("detail");
  }

  document.querySelectorAll("[data-project-detail]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openProjectDetail(btn.dataset.projectDetail);
    });
  });

  if (closeDetailBtn) closeDetailBtn.addEventListener("click", () => closeDetailModal(false));
  if (detailModal) {
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) closeDetailModal(false);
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
  // One-Click Email Copy (Isolated Button + Direct Meta-Box Tap)
  // -------------------------------------------------------
  async function copyEmailFeedback(email, targetLabel, badgeEl) {
    const dict = i18n[currentLang];
    try {
      await navigator.clipboard.writeText(email);
      if (targetLabel) {
        targetLabel.textContent = dict["contact.copied"];
        setTimeout(() => {
          targetLabel.textContent = i18n[currentLang]["contact.btnCopy"];
        }, 2000);
      }
      if (badgeEl) {
        badgeEl.textContent = dict["contact.copied"];
        badgeEl.classList.add("copied");
        setTimeout(() => {
          badgeEl.textContent = i18n[currentLang]["contact.tapCopy"];
          badgeEl.classList.remove("copied");
        }, 2000);
      }
    } catch {
      if (targetLabel) targetLabel.textContent = email;
    }
  }

  const copyBtn = document.getElementById("btn-copy-email");
  const metaCopyBox = document.getElementById("meta-copy-email");
  const metaCopyBadge = document.getElementById("meta-copy-badge");

  if (copyBtn) {
    copyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      copyEmailFeedback(copyBtn.dataset.email, copyBtn.querySelector("span"), metaCopyBadge);
    });
  }

  if (metaCopyBox) {
    metaCopyBox.addEventListener("click", (e) => {
      e.stopPropagation();
      copyEmailFeedback(metaCopyBox.dataset.email, copyBtn ? copyBtn.querySelector("span") : null, metaCopyBadge);
    });
    metaCopyBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        copyEmailFeedback(metaCopyBox.dataset.email, copyBtn ? copyBtn.querySelector("span") : null, metaCopyBadge);
      }
    });
  }

  const printPdfBtn = document.getElementById("btn-print-pdf");
  if (printPdfBtn) {
    printPdfBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      window.print();
    });
  }

  // Telegram QR Modal
  const tgModal = document.getElementById("telegram-modal");
  const openTgBtn = document.getElementById("btn-open-tg");
  const footerTgBtn = document.getElementById("footer-tg-btn");
  const closeTgBtn = document.getElementById("btn-close-tg");

  function openTgModal() {
    if (!tgModal) return;
    const wasOpen = tgModal.classList.contains("open");
    if (tgQrImg) {
      tgQrImg.src = currentTheme === "paper" ? "assets/telegram-qr-paper.webp" : "assets/telegram-qr-dark.webp";
    }
    tgModal.classList.add("open");
    tgModal.setAttribute("aria-hidden", "false");
    syncModalBodyLock();
    if (!wasOpen) pushModalHistory("telegram");
  }

  function closeTgModal(skipHistory = false) {
    if (!tgModal || !tgModal.classList.contains("open")) return;
    tgModal.classList.remove("open");
    tgModal.setAttribute("aria-hidden", "true");
    syncModalBodyLock();
    if (!skipHistory) popModalHistory();
  }

  if (openTgBtn) openTgBtn.addEventListener("click", (e) => { e.stopPropagation(); openTgModal(); });
  if (footerTgBtn) footerTgBtn.addEventListener("click", (e) => { e.stopPropagation(); openTgModal(); });
  if (closeTgBtn) closeTgBtn.addEventListener("click", () => closeTgModal(false));
  if (tgModal) {
    tgModal.addEventListener("click", (e) => {
      if (e.target === tgModal) closeTgModal(false);
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isKirbyRampage && cancelKirbyRampageNow) {
        cancelKirbyRampageNow();
      } else if (tgModal && tgModal.classList.contains("open")) {
        closeTgModal(false);
      } else if (lightboxModal && lightboxModal.classList.contains("open")) {
        closeLightbox(false);
      } else if (detailModal && detailModal.classList.contains("open")) {
        closeDetailModal(false);
      } else if (closeCadModalExternal) {
        closeCadModalExternal(false);
      }
    }
  });

  // -------------------------------------------------------
  // Interactive 3D CAD Viewer (Real Models + Direct Download + Smart GPU Pause)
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
    const downloadBtn = document.getElementById("btn-download-glb");
    const dimsChip = document.getElementById("viewer-dims");
    const viewerLoader = document.getElementById("viewer-loader");
    const webglFallback = document.getElementById("cad-webgl-fallback");
    const viewerHint = document.getElementById("viewer-hint");
    const modelTabs = Array.from(document.querySelectorAll(".model-tab"));

    if (!canvas || !viewerFrame) return;

    function activateWebglFallback() {
      if (viewerLoader) viewerLoader.classList.add("hidden");
      canvas.style.display = "none";
      if (dimsChip) dimsChip.style.display = "none";
      if (viewerHint) viewerHint.style.display = "none";
      if (wireframeBtn) wireframeBtn.style.display = "none";
      if (resetBtn) resetBtn.style.display = "none";
      if (expandBtn) expandBtn.style.display = "none";
      if (webglFallback) webglFallback.hidden = false;
      viewerFrame.style.cursor = "default";
    }

    if (typeof THREE === "undefined") {
      activateWebglFallback();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
    } catch {
      activateWebglFallback();
      return;
    }

    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      activateWebglFallback();
    });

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

    const modelMeta = {
      streamdeck: {
        url: "assets/streamdeck.glb",
        fileName: "StreamDeck_Mk2.glb",
        dims: "142 × 125 × 41 mm · 17'706 tris"
      },
      maus: {
        url: "assets/maus.glb",
        fileName: "Maus_0.4.glb",
        dims: "27.1 × 26.8 × 24.3 mm · 1'598 tris"
      }
    };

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

    let activeCadMaterial = null;
    function applyMaterialToGroup(group, theme) {
      const nextMat = createThemeMaterial(theme);
      group.traverse((child) => {
        if (child.isMesh) {
          child.material = nextMat;
        }
      });
      if (activeCadMaterial && activeCadMaterial !== nextMat) {
        activeCadMaterial.dispose();
      }
      activeCadMaterial = nextMat;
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
      renderer.render(scene, camera);
    }

    function loadNamedModel(key) {
      const meta = modelMeta[key];
      if (!meta) return;
      currentModelKey = key;
      modelTabs.forEach((t) => t.classList.toggle("active", t.dataset.model === key));

      if (downloadBtn) {
        downloadBtn.href = meta.url;
        downloadBtn.setAttribute("download", meta.fileName);
      }
      if (dimsChip) {
        dimsChip.textContent = meta.dims;
      }

      if (modelCache[key]) {
        if (viewerLoader) viewerLoader.classList.add("hidden");
        mountObject(modelCache[key]);
        return;
      }

      if (!gltfLoader) {
        if (viewerLoader) viewerLoader.classList.add("hidden");
        return;
      }
      if (viewerLoader) viewerLoader.classList.remove("hidden");
      gltfLoader.load(
        meta.url,
        (gltf) => {
          modelCache[key] = gltf.scene;
          if (currentModelKey === key) {
            mountObject(gltf.scene);
            if (viewerLoader) viewerLoader.classList.add("hidden");
          }
        },
        undefined,
        () => {
          if (viewerLoader) viewerLoader.classList.add("hidden");
        }
      );
    }

    modelTabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.stopPropagation();
        loadNamedModel(tab.dataset.model);
      });
    });

    if (downloadBtn) {
      downloadBtn.addEventListener("click", (e) => e.stopPropagation());
    }

    let cadHasLoaded = false;
    function ensureCadLoaded() {
      if (cadHasLoaded) return;
      cadHasLoaded = true;
      loadNamedModel(currentModelKey);
    }
    window.__ensureCadLoaded = ensureCadLoaded;

    const projElInit = document.getElementById("page-projects");
    if (projElInit && projElInit.classList.contains("active")) {
      ensureCadLoaded();
    }

    function loadGlbFile(file) {
      if (!file || !gltfLoader) return;
      const url = URL.createObjectURL(file);
      gltfLoader.load(url, (gltf) => {
        modelTabs.forEach((t) => t.classList.remove("active"));
        if (dimsChip) dimsChip.textContent = file.name;
        mountObject(gltf.scene);
        URL.revokeObjectURL(url);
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
    const activePointers = new Map();
    let prevPinchDist = 0;

    function clampCameraZoom() {
      const len = camera.position.length();
      if (len < 2.1) camera.position.setLength(2.1);
      if (len > 8.8) camera.position.setLength(8.8);
    }

    viewerFrame.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".viewer-hud-bottom") || e.target.closest(".viewer-hud-top")) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      autoRotate = false;
      if (activePointers.size === 1) {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
      } else if (activePointers.size === 2) {
        isDragging = false;
        const pts = Array.from(activePointers.values());
        prevPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (prevPinchDist > 0 && dist > 0) {
          const factor = prevPinchDist / dist;
          camera.position.multiplyScalar(Math.max(0.88, Math.min(1.12, factor)));
          clampCameraZoom();
        }
        prevPinchDist = dist;
        return;
      }

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rootGroup.rotation.y += dx * 0.01;
      rootGroup.rotation.x = Math.max(-1.2, Math.min(1.2, rootGroup.rotation.x + dy * 0.01));
    });

    function releaseCadPointer(e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);
      if (activePointers.size === 1) {
        const remaining = Array.from(activePointers.values())[0];
        prevX = remaining.x;
        prevY = remaining.y;
        isDragging = true;
        prevPinchDist = 0;
      } else if (activePointers.size === 0) {
        isDragging = false;
        prevPinchDist = 0;
      }
    }

    window.addEventListener("pointerup", releaseCadPointer);
    window.addEventListener("pointercancel", releaseCadPointer);

    viewerFrame.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 1.08 : 0.92;
        camera.position.multiplyScalar(factor);
        clampCameraZoom();
      },
      { passive: false }
    );

    function resetCadCamera() {
      rootGroup.rotation.set(0, 0, 0);
      camera.position.copy(defaultCamPos);
      camera.lookAt(0, 0, 0);
      autoRotate = true;
      renderer.render(scene, camera);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        resetCadCamera();
      });
    }

    // Double-click / double-tap on canvas resets camera cleanly
    viewerFrame.addEventListener("dblclick", (e) => {
      if (e.target.closest(".viewer-hud-bottom") || e.target.closest(".viewer-hud-top")) return;
      resetCadCamera();
    });

    let lastCadTapTs = 0;
    let lastCadTapX = 0;
    let lastCadTapY = 0;
    viewerFrame.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      if (e.target.closest(".viewer-hud-bottom") || e.target.closest(".viewer-hud-top")) return;
      if (activePointers.size > 1) return;
      const now = Date.now();
      if (now - lastCadTapTs < 300 && Math.hypot(e.clientX - lastCadTapX, e.clientY - lastCadTapY) < 36) {
        resetCadCamera();
        lastCadTapTs = 0;
      } else {
        lastCadTapTs = now;
        lastCadTapX = e.clientX;
        lastCadTapY = e.clientY;
      }
    });

    function resize() {
      const rect = viewerFrame.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
      renderer.render(scene, camera);
    }

    let isExpanded = false;
    let closeReparentTimer = null;

    function setModalOpen(open, skipHistory = false) {
      if (!modal || !modalSlot || !cardParent) return;
      if (open === isExpanded) return;
      clearTimeout(closeReparentTimer);
      isExpanded = open;

      if (open) {
        ensureCadLoaded();
        modalSlot.appendChild(viewerFrame);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        syncModalBodyLock();
        if (!skipHistory) pushModalHistory("cad");
        if (expandBtn) expandBtn.style.display = "none";
        syncRenderState();
        requestAnimationFrame(resize);
      } else {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        syncModalBodyLock();
        if (!skipHistory) popModalHistory();
        closeReparentTimer = setTimeout(() => {
          cardParent.insertBefore(viewerFrame, cardParent.firstChild);
          if (expandBtn) expandBtn.style.display = "";
          requestAnimationFrame(resize);
          syncRenderState();
        }, 240);
      }
    }

    closeCadModalExternal = (skipHistory) => {
      if (isExpanded) setModalOpen(false, skipHistory);
    };

    if (expandBtn) {
      expandBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setModalOpen(true, false);
      });
    }

    if (closeModalBtn) closeModalBtn.addEventListener("click", () => setModalOpen(false, false));
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) setModalOpen(false, false);
      });
    }



    let cadRafId = null;

    function shouldRenderCad() {
      if (document.hidden) return false;
      const projPage = document.getElementById("page-projects");
      return isExpanded || (projPage && projPage.classList.contains("active"));
    }

    function animate() {
      cadRafId = null;
      if (!shouldRenderCad()) return;
      if (autoRotate && !isDragging) {
        rootGroup.rotation.y += 0.0045;
      }
      renderer.render(scene, camera);
      cadRafId = requestAnimationFrame(animate);
    }

    function syncRenderState() {
      if (shouldRenderCad() && cadRafId === null) {
        cadRafId = requestAnimationFrame(animate);
      }
    }

    document.addEventListener("visibilitychange", syncRenderState);

    window.__resizeCadViewer = resize;
    window.__openCadModal = (reuseHistory = false) => setModalOpen(true, reuseHistory);
    window.__syncCadRenderState = syncRenderState;
    window.__updateCadTheme = (theme) => {
      rebuildGrid(theme);
      applyMaterialToGroup(rootGroup, theme);
      renderer.render(scene, camera);
    };

    window.addEventListener("resize", resize);
    resize();
    syncRenderState();
  }


  // -------------------------------------------------------
  // Touch Swipe Navigation (Mobile) & Alt+Arrow Navigation (Desktop)
  // -------------------------------------------------------
  function initSwipeAndKeyboardNav() {
    // Desktop: Alt + Left / Right arrows switch pages
    window.addEventListener("keydown", (e) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (isKirbyRampage || document.querySelector(".modal-backdrop.open")) return;
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const delta = e.key === "ArrowRight" ? 1 : -1;
      const nextIdx = currentIndex + delta;
      if (nextIdx >= 0 && nextIdx < routes.length) {
        e.preventDefault();
        navigateTo(routes[nextIdx]);
      }
    });

    // Mobile/Touch: clean horizontal swipe between sections (strictly ignores 3D viewer, dock, modals)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartT = 0;
    let swipeBlocked = true;

    window.addEventListener(
      "touchstart",
      (e) => {
        if (
          e.touches.length !== 1 ||
          isKirbyRampage ||
          document.querySelector(".modal-backdrop.open") ||
          e.target.closest("#cad-dropzone, .mobile-dock, .desktop-nav, .detail-code-pre, .filter-bar")
        ) {
          swipeBlocked = true;
          return;
        }
        swipeBlocked = false;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartT = Date.now();
      },
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      (e) => {
        if (swipeBlocked || e.changedTouches.length !== 1) return;
        swipeBlocked = true;
        const dt = Date.now() - touchStartT;
        if (dt > 520) return;

        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) < 68 || Math.abs(dy) > Math.abs(dx) * 0.62) return;

        const delta = dx < 0 ? 1 : -1;
        const nextIdx = currentIndex + delta;
        if (nextIdx >= 0 && nextIdx < routes.length) {
          navigateTo(routes[nextIdx]);
        }
      },
      { passive: true }
    );
  }


  // -------------------------------------------------------
  // Easter Egg #3: Giant Floating Kirby in the Void on Max Browser Zoom-Out
  // -------------------------------------------------------
  function initZoomOutKirbyEasterEgg() {
    const wrap = document.getElementById("zoom-kirby-easter");
    const canvas = document.getElementById("giant-kirby-canvas");
    const caption = document.getElementById("zoom-kirby-caption");
    const mainEl = document.querySelector(".stage-wrapper");
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const CANVAS_RES = 512;
    canvas.width = CANVAS_RES;
    canvas.height = CANVAS_RES;

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isActive = false;
    let rafId = null;
    let angle = 0;
    let driftPhase = 0;

    // Gentle floating background stars orbiting Giant Kirby
    const stars = [
      { ang: 0.4, rad: 0.43, r: 4.5, spd: 0.008 },
      { ang: 2.1, rad: 0.46, r: 3.2, spd: -0.006 },
      { ang: 3.9, rad: 0.41, r: 5.0, spd: 0.005 },
      { ang: 5.2, rad: 0.45, r: 3.6, spd: -0.009 }
    ];

    function evaluateZoomOut() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;

      // Detects 25%-33% zoom-out across 1080p / 1440p / 3440x1440 / MacBook Retina without false triggers on native 4K 100%
      const extremeZoom =
        (vw >= 3800 && vh >= 2150) ||
        (dpr > 0 && dpr <= 0.45 && vh >= 1650);

      if (!extremeZoom) {
        if (isActive) {
          isActive = false;
          wrap.classList.remove("visible");
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        }
        return;
      }

      // Place Giant Kirby cleanly in the open void below the shrunken portfolio content
      const contentBottom = mainEl ? Math.max(0, mainEl.getBoundingClientRect().bottom) : 0;
      const voidTop = Math.min(vh * 0.42, contentBottom + 90);
      const voidH = vh - voidTop - 120;

      if (voidH < 420) {
        if (isActive) {
          isActive = false;
          wrap.classList.remove("visible");
        }
        return;
      }

      const cssSize = Math.round(Math.max(480, Math.min(vw * 0.42, voidH * 0.78)));
      canvas.style.width = `${cssSize}px`;
      canvas.style.height = `${cssSize}px`;
      wrap.style.top = `${Math.round(voidTop + voidH * 0.5)}px`;
      if (caption) {
        caption.style.fontSize = `${Math.round(Math.max(28, Math.min(82, cssSize * 0.042)))}px`;
      }

      if (!isActive) {
        isActive = true;
        wrap.classList.add("visible");
        if (rafId === null && !document.hidden) {
          rafId = requestAnimationFrame(renderGiantKirby);
        }
      }
    }

    function drawFourPointStar(cx, cy, outerR, alpha) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      const innerR = outerR * 0.36;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = currentTheme === "paper"
        ? `rgba(140, 109, 89, ${alpha.toFixed(2)})`
        : `rgba(245, 224, 202, ${alpha.toFixed(2)})`;
      ctx.fill();
      ctx.restore();
    }

    function renderGiantKirby() {
      rafId = null;
      if (!isActive || document.hidden) return;

      drawKirby3D(ctx, CANVAS_RES, angle, reducedMotion ? 0 : 1.4, 0.14, false);

      // Orbiting minimal stars around Giant Kirby
      const half = CANVAS_RES * 0.5;
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const a = st.ang + driftPhase * st.spd * 12;
        const sx = half + Math.cos(a) * (CANVAS_RES * st.rad);
        const sy = half + Math.sin(a) * (CANVAS_RES * st.rad * 0.72);
        const twinkle = 0.42 + 0.4 * Math.sin(driftPhase * 2.4 + i * 1.7);
        drawFourPointStar(sx, sy, st.r * 2.1, twinkle);
      }

      if (!reducedMotion) {
        angle += 0.014;
        driftPhase += 0.02;
        const floatY = Math.sin(driftPhase * 0.9) * 18;
        const tiltDeg = Math.sin(driftPhase * 0.55) * 4.5;
        canvas.style.transform = `translate3d(0, ${floatY.toFixed(1)}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`;
        rafId = requestAnimationFrame(renderGiantKirby);
      }
    }

    window.addEventListener("resize", evaluateZoomOut);
    window.addEventListener("scroll", () => { if (isActive) evaluateZoomOut(); }, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", evaluateZoomOut);
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isActive && rafId === null) {
        rafId = requestAnimationFrame(renderGiantKirby);
      }
    });

    // Re-evaluate after page navigation (content height changes)
    window.addEventListener("hashchange", () => setTimeout(evaluateZoomOut, 120));
    window.__refreshZoomKirby = () => setTimeout(evaluateZoomOut, 80);

    evaluateZoomOut();
  }

  // Initialize everything
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  initCursorLightSystem();
  initSpinningKirby();
  initCadViewer();
  initGlassCrackEasterEgg();
  initSwipeAndKeyboardNav();
  initZoomOutKirbyEasterEgg();

  const rawInitialHash = window.location.hash.replace("#", "").toLowerCase();
  const initialHash = resolveRoute(rawInitialHash);
  if (routes.includes(initialHash) && initialHash !== "home") {
    navigateTo(initialHash, initialHash !== rawInitialHash);
  } else {
    requestAnimationFrame(() => {
      syncAllNavIndicators(false);
      updateLangIndicator(false);
    });
  }

  // Re-align sliding pills once Google Fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      syncAllNavIndicators(false);
      updateLangIndicator(false);
    });
  }
})();
