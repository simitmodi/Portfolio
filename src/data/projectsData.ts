import type { FoundationRepo, Project } from '@/types';

export const projectsData: Project[] = [
  {
    id: 'timelogger',
    slug: 'timelogger',
    title: 'TimeLogger',
    subtitle: 'Java Desktop Study Tracker, Analytics Engine & GATE-Style Scientific Calculator',
    shortDescription:
      'A Java Swing desktop application built for structured exam preparation, combining crash-safe study tracking, productivity analytics, an embedded BigDecimal scientific calculator, OpenRouter AI coaching, and a local HTTP dashboard.',
    fullDescription:
      'TimeLogger is my flagship desktop software engineering project, built around my own GATE competitive examination preparation. Built with Java 25 and Maven, it combines a custom-styled Swing UI, flat-file session persistence with active-state crash recovery, subject/chapter/lecture auto-numbering, an embedded BigDecimal postfix scientific calculator backed by JUnit 5 reference tests, an optional local HttpServer web mode, system tray integration, Win32/WinForms helper binaries, and asynchronous OpenRouter AI coaching.',
    category: 'Desktop Applications',
    secondaryCategories: ['Artificial Intelligence', 'Utilities'],
    classification: 'Flagship',
    featured: true,
    featuredOrder: 1,
    technologies: ['Java 25', 'Java Swing', 'Maven', 'BigDecimal Engine', 'OpenRouter API'],
    languages: ['Java', 'JavaScript', 'HTML', 'CSS', 'C#', 'PowerShell'],
    frameworks: ['Java Swing', 'JUnit 5', 'JDK HttpServer'],
    platforms: ['Windows Desktop', 'Embedded Local Web UI'],
    repositoryUrl: 'https://github.com/simitmodi/TimeLogger',
    screenshots: [
      {
        alt: 'TimeLogger desktop study timer and analytics workspace overview',
        caption:
          'Main Swing workspace featuring the chronograph dial, subject/chapter/lecture selector, and Light/Dark/High-Contrast themes.',
        fallbackTitle: 'TimeLogger — Swing Desktop Workspace',
        fallbackMeta: 'Java 25 · Chronograph Dial · Lecture Auto-Numbering · System Tray',
      },
      {
        alt: 'TimeLogger embedded postfix scientific calculator and analytics bento dashboard',
        caption:
          'Postfix BigDecimal scientific calculator frame alongside the 9-week study heatmap and XP ledger.',
        fallbackTitle: 'GATE-Style Scientific Calculator & Analytics',
        fallbackMeta: 'BigDecimal DECIMAL128 · JUnit 5 Suite · 9-Week Heatmap · XP Engine',
      },
    ],
    motivation:
      'While preparing for GATE, generic web timers introduced browser distractions, lacked chapter/lecture-level tracking, and made me switch away from my study environment to practice with a postfix scientific calculator. I built TimeLogger to keep session tracking, analytics, reminders, and calculation mechanics in a single local-first desktop tool.',
    problemStatement:
      'Standard Pomodoro timers rarely preserve partially completed sessions across unexpected shutdowns, lack granular syllabus hierarchy (Subject -> Chapter -> Lecture #), and do not enforce the postfix button mechanics used in computer-based engineering exams.',
    architecture: {
      summary:
        'Layered local-first desktop architecture separating Swing presentation panels, storage persistence, calculation engine, native Windows helpers, and an optional embedded JDK HttpServer.',
      diagramType: 'timelogger',
      components: [
        'AppFrame & Custom Swing Panels (ChronographDialPanel, HeatmapPanel, PieChartPanel, RemindersPanel)',
        'StorageService (UTF-8 flat-file persistence: subjects.txt, sessions.log, active_session.state, reminders.json)',
        'CalculatorEngine & CalculatorParser (BigDecimal DECIMAL128 postfix evaluation + JUnit 5 suite)',
        'WebServer (Embedded com.sun.net.httpserver exposing /api/* + static HTML/JS dashboard)',
        'Native Windows Helpers (SystemTray, WindowsNotifier.cs, MediaController.cs)',
        'OpenRouter Client (java.net.http.HttpClient asynchronous study coaching)',
      ],
      dataFlowSteps: [
        'User starts a Study or Question session -> ActiveSessionState writes heartbeat checkpoints to active_session.state.',
        'On unexpected close or restart, StorageService detects active_session.state and restores timer state, subject, and notes.',
        'Completed sessions append structured records to sessions.log and recalculate XP (+1 XP/min active, -0.25 XP/min paused) and 9-week heatmap bins.',
        'Optional WebServer mode serves the same StorageService state over localhost REST endpoints while keeping desktop/web views synchronized.',
      ],
    },
    workflow: [
      'Select or add a subject, chapter, and lecture number (auto-populated and incremented from the latest chapter history).',
      'Run the chronograph timer with pause tracking, minimize-to-tray background operation, and Win32 media-key / notification hooks.',
      'Open the embedded 820x540 postfix scientific calculator (mouse-only mode while active) for exam-style practice.',
      'Review daily/weekly/custom-range analytics, 9-week activity heatmap, XP ledger, or request asynchronous AI coaching insights.',
    ],
    features: [
      'Crash-safe active session recovery restoring timer duration, subject, and full activity notes',
      'Automatic chapter and lecture number tracking (starts at Lecture 1 for new chapters and increments existing chapters)',
      'Hybrid-precision BigDecimal (DECIMAL128) postfix scientific calculator with typed domain/overflow error handling and JUnit 5 reference tests',
      'Embedded JDK HttpServer local web dashboard mode (/api/status, /api/sessions, /api/ai/chat) for switching between desktop and browser views',
      'Minimize-to-tray lifecycle with quick Pause/Resume/Stop tray actions plus C# WinForms balloon alerts and media key controller',
      'Light, Dark, and High-Contrast theme engine with custom Swing painting and CSV/data export service',
    ],
    engineeringChallenges: [
      {
        title: 'Postfix Calculator Precision & Error Semantics',
        detail:
          'Floating-point IEEE 754 doubles introduce rounding artifacts and leak NaN/Infinity. Built a dedicated CalculatorEngine using BigDecimal (DECIMAL128) for exact arithmetic and integer factorials (0!–170!), paired with a typed CalculatorError state machine verified by CalculatorReferenceTests.',
      },
      {
        title: 'Session Recovery Without Database Overhead',
        detail:
          'Implemented checkpointed active_session.state persistence in StorageService so timer state, pause counters, and full description fields survive crashes or accidental termination without requiring an embedded SQL engine.',
      },
      {
        title: 'Desktop-to-OS Integration from JVM',
        detail:
          'Added lightweight C# helpers (WindowsNotifier.cs using System.Windows.Forms.NotifyIcon and MediaController.cs via user32.dll P/Invoke) alongside Java SystemTray so alerts and media controls behave naturally on Windows.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Zero-external-runtime flat-file storage + JDK HttpServer instead of Electron or embedded SQL',
        rationale:
          'Keeps the shaded JAR fast to launch, transparent to back up (plain UTF-8 files), and free of heavy runtime dependencies.',
      },
      {
        decision: 'Decoupled com.timelogger.calculator package with JUnit 5 tests',
        rationale:
          'Separating CalculatorEngine, CalculatorParser, CalculatorFormatter, and CalculatorState from Swing listeners makes postfix behavior testable headlessly.',
      },
    ],
    securityConsiderations: [
      'OpenRouter API key is stored locally by the user and never bundled in source control or static resources.',
      'Embedded WebServer enforces path-traversal rejection ("..") when serving static /web assets.',
      'Calculator dialog blocks keyboard capture only while active to mimic mouse-driven exam constraints without affecting OS shortcuts once closed.',
    ],
    performanceConsiderations: [
      'Lightweight flat-file UTF-8 persistence avoids JVM ORM/database startup latency.',
      'Embedded JDK HttpServer handles concurrent /api/* requests via Executors.newCachedThreadPool() while OpenRouter AI calls run asynchronously off the Swing UI thread.',
    ],
    limitations: [
      'Built and tuned primarily for Windows desktop environments (tray helpers use Windows .NET/Win32 hooks).',
      'Embedded calculator follows the documented reference specification in the repository and is not an official TCS iON / GATE binary.',
      'Data persistence uses local plain-text/JSON files, suitable for single-user desktop storage rather than multi-device sync.',
    ],
    learnings: [
      'Designing clean separation between domain engines (calculator, storage) and Swing EDT UI rendering.',
      'Writing deterministic unit test matrices for stateful postfix parsers and numerical formatting edge cases.',
      'Managing desktop lifecycle edge cases across system tray, background threads, and state recovery.',
    ],
    futureImprovements: [
      'Optional encrypted backup or local-network sync of study logs with TransFiles-style LAN pairing.',
      'Support for Linux libnotify and macOS native notification bridges.',
    ],
    role: 'Sole Creator & Developer',
    team: 'Individual Project',
    year: 2026,
    status: 'Active Development',
    lastUpdated: '2026-12-12',
  },
  {
    id: 'stride',
    slug: 'stride',
    title: 'Stride',
    subtitle: 'Role-Based Banking Appointment Scheduling & Document Guidance Platform',
    shortDescription:
      'A banking appointment platform that helps customers schedule branch visits and verify required documents before arriving, featuring separate customer and bank staff dashboards, role-based access rules, and AI assistance.',
    fullDescription:
      'Stride evolved from an earlier static HTML portal (Bank-Link Integrated Services) into a full TypeScript, Next.js 15, and Firebase web application. As Project Lead and Product Architect, I worked alongside teammates Hardi Patel and Ankit Nandoliya to build dual customer/bank workflows, Firestore role-based security rules, appointment approval queues, and a Genkit-powered document checklist assistant. Stride won 2nd Prize across the entire institute at SAL Institute of Technology and Engineering Research.',
    category: 'Backend Engineering',
    secondaryCategories: ['Artificial Intelligence', 'Cybersecurity', 'Web Applications'],
    classification: 'Featured',
    featured: true,
    featuredOrder: 2,
    technologies: ['TypeScript', 'Next.js 15', 'Firebase Auth', 'Firestore RBAC', 'Google Genkit'],
    languages: ['TypeScript', 'HTML', 'CSS', 'JavaScript'],
    frameworks: ['Next.js 15', 'React 18', 'Tailwind CSS', 'Radix UI / shadcn/ui', 'Genkit'],
    platforms: ['Web Application', 'PWA / Web Push'],
    repositoryUrl: 'https://github.com/simitmodi/Stride',
    relatedRepoUrl: 'https://github.com/simitmodi/Bank-Link-Integrated-Services',
    relatedRepoLabel: 'View Original Static Prototype (Bank-Link Integrated Services)',
    screenshots: [
      {
        alt: 'Stride customer and bank staff appointment scheduling architecture',
        caption:
          'Role-separated customer booking flow, document readiness checklists, and bank staff queue management.',
        fallbackTitle: 'Stride — Dual-Role Banking Workflow',
        fallbackMeta: '2nd Prize (Institute Level) · Customer & Bank Dashboards · Firestore RBAC',
      },
    ],
    motivation:
      'Branch visits for routine tasks like KYC updates, loan inquiries, or account modifications frequently fail on the first attempt because customers arrive without exact paperwork or during peak queues. Bank-Link Integrated Services began as static HTML checklists; Stride rebuilt the idea with real authentication, live slot management, and role separation.',
    problemStatement:
      'Customers lack clear pre-visit document verification and transparent branch slot availability, while bank staff lack a lightweight digital queue to approve, reschedule, and manage daily appointment capacity.',
    architecture: {
      summary:
        'Next.js App Router frontend backed by Firebase Authentication, Firestore role-enforced collections (users, appointments), and a grounded Genkit AI assistant route.',
      diagramType: 'stride',
      components: [
        'Customer Portal (Slot booking, appointment management, document checklists)',
        'Bank Staff Dashboard (Availability management, approval/decline queues, activity timeline)',
        'Firebase Auth & Firestore Security Rules (isBankEmployee() & userId ownership guards)',
        'Genkit AI Chat Route (/api/chat grounded strictly on document-checklist-data)',
      ],
      dataFlowSteps: [
        'Users authenticate via Firebase Auth and receive a role profile in Firestore (/users/{uid}).',
        'Customers inspect available branch slots, review service-specific document checklists, and create appointments scoped to their userId.',
        'Firestore rules validate ownership on create/update/delete while granting bank staff scoped read/status-update permissions.',
        'The Stride Assistant (/api/chat) answers checklist and scheduling questions using live appointment context and structured checklist data.',
      ],
    },
    workflow: [
      'Authenticate as either a Customer or Bank Staff account via role-aware login flows.',
      'Customers query available branch slots, consult the document checklist or AI assistant, and book an appointment.',
      'Bank employees monitor incoming queues, manage slot availability, and approve or update appointment statuses.',
    ],
    features: [
      'Separate Customer and Bank Staff dashboards with role-based routing and Firestore security rules',
      'Interactive branch appointment booking, rescheduling, and cancellation workflows',
      'Service-specific document checklists grounded into the Genkit assistant to prevent hallucinated requirements',
      'Evolution from static multi-page HTML (Bank-Link-Integrated-Services) into a stateful TypeScript architecture',
    ],
    engineeringChallenges: [
      {
        title: 'Transitioning from Static HTML to Stateful Role-Based Workflows',
        detail:
          'Re-architected 17 static HTML pages into normalized Firestore collections with real-time slot queries and strict client/rule boundaries between customer and bank accounts.',
      },
      {
        title: 'Preventing AI Hallucinations on Official Document Lists',
        detail:
          'Constrained src/ai/chat.ts to inject the exact checklistData catalog into the system prompt so the assistant cites only verified requirements and actionable dashboard links.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Enforce role and ownership checks inside firestore.rules alongside UI guards',
        rationale:
          'UI route checks alone can be bypassed; rule-level isBankEmployee() and request.auth.uid == resource.data.userId checks protect customer records at the database boundary.',
      },
      {
        decision: 'Remove unused experimental widgets during stabilization (April 2026 refactor)',
        rationale:
          'Streamlined the codebase before presentation to reduce bundle size and eliminate dead API paths.',
      },
    ],
    securityConsiderations: [
      'Firestore rules restrict user profile reads to the owner or verified bank employees.',
      'Appointment creation enforces userId == request.auth.uid to prevent impersonated bookings.',
      'No commercial banking APIs or live financial credentials are stored; designed strictly as an academic/prototype platform.',
    ],
    limitations: [
      'Academic/prototype project — not integrated with commercial core banking systems or real branch queues.',
      'Previously linked custom domain (gostride.online) was unreachable during audit, so live demo link is withheld.',
    ],
    learnings: [
      'Leading a 3-person student team (Simit Modi, Hardi Patel, Ankit Nandoliya) across architecture, UI, and Firebase rules.',
      'Designing least-privilege Firestore security rules for multi-role applications.',
    ],
    futureImprovements: [
      'Atomic Firestore transactions for high-concurrency slot locking.',
      'Automated branch queue SMS/email confirmation templates.',
    ],
    role: 'Project Lead & Product Architect (with Hardi Patel & Ankit Nandoliya)',
    team: '3-Member Team (SAL Institute)',
    year: 2026,
    status: 'Prototype',
    lastUpdated: '2026-04-25',
    recognition: '2nd Prize (Institute Level) — SAL Institute of Technology and Engineering Research',
  },
  {
    id: 'transfiles',
    slug: 'transfiles',
    title: 'TransFiles',
    subtitle: 'Local Wi-Fi PC File Explorer & HTTP 206 Media Server with Legacy iOS Support',
    shortDescription:
      'A Python FastAPI local-network file explorer and media server enabling phones, smart TVs, and a 3rd-gen iPad (iOS 9.3.5) to browse Windows drives, stream video/audio, and preview PDFs over Wi-Fi.',
    fullDescription:
      'TransFiles turns a Windows PC into a private local-network file and media server without cloud uploads or mobile app installs. Built with Python and FastAPI, it exposes full drive browsing via psutil, salted SHA-256 PIN authentication, HTTP 206 byte-range media streaming, inline PDF previews, QR pairing, and protected Windows system directory guards — paired with a zero-dependency ES5 JavaScript + XMLHttpRequest frontend engineered specifically to run reliably on legacy Safari (iPad 3rd Gen, iOS 9.3.5) as well as modern devices.',
    category: 'Systems & Networking',
    secondaryCategories: ['Backend Engineering', 'Cybersecurity', 'Utilities'],
    classification: 'Featured',
    featured: true,
    featuredOrder: 3,
    technologies: ['Python', 'FastAPI', 'HTTP 206 Streaming', 'ES5 / XHR', 'SHA-256 PIN Auth'],
    languages: ['Python', 'JavaScript (ES5)', 'HTML', 'CSS', 'Batch', 'VBScript'],
    frameworks: ['FastAPI', 'Uvicorn', 'psutil', 'Pydantic'],
    platforms: ['Windows Host', 'iOS 9.3.5 (iPad 3)', 'Modern iOS/Android', 'Smart TVs'],
    repositoryUrl: 'https://github.com/simitmodi/TransFiles',
    screenshots: [
      {
        alt: 'TransFiles local-network file explorer and HTTP 206 media server architecture',
        caption:
          'FastAPI LAN server with drive usage stats, PIN-authenticated file operations, and ES5 client compatibility.',
        fallbackTitle: 'TransFiles — LAN File & Media Server',
        fallbackMeta: 'FastAPI · HTTP 206 Range Seeking · ES5 XMLHttpRequest · iPad 3 (iOS 9.3.5)',
      },
    ],
    motivation:
      'Transferring files or watching local videos on older hardware like a 3rd-generation iPad (stuck on iOS 9.3.5) is painful because modern cloud apps no longer install and modern ES6+ web apps crash older Safari JS engines.',
    problemStatement:
      'Modern web frameworks emit syntax (const/let, arrow functions, fetch, CSS grid/variables) that throws fatal parse errors on iOS 9.3.5 WebKit, while naive file servers stall when scrubbing large MP4/MKV files without HTTP Range support.',
    architecture: {
      summary:
        'Single-process FastAPI + Uvicorn server running detached on Windows, serving an ES5 static web client over local Wi-Fi with token-protected drive/file/stream APIs.',
      diagramType: 'transfiles',
      components: [
        'FastAPI & Uvicorn Server (server.py + pythonw.exe stdout/stderr safety)',
        'Salted SHA-256 PIN Auth & Session Manager (users.json + ACTIVE_SESSIONS)',
        'Drive & Filesystem Layer (psutil disk partitions + protected_system_paths guard)',
        'HTTP 206 Byte-Range Media Streamer & Inline PDF Endpoint',
        'Zero-Build ES5 Frontend (static/app.js via XMLHttpRequest + vendor-prefixed CSS)',
      ],
      dataFlowSteps: [
        'Server binds to the host LAN IP and generates an mDNS/IP connection URL + QR code.',
        'Client authenticates with username + PIN -> server verifies salted SHA-256 hash and issues a session token.',
        'Directory requests pass through os.path.abspath and is_path_protected() before enumerating files.',
        'Video/audio/PDF requests parse HTTP Range headers and stream chunked bytes with 206 Partial Content.',
      ],
    },
    workflow: [
      'Launch TransFiles via start.bat or detached run_in_background.vbs on the Windows PC.',
      'Connect any phone, tablet, smart TV, or legacy iPad on the same Wi-Fi network via IP, mDNS, or QR code.',
      'Sign in with a PIN, browse drives, upload from mobile gallery, stream media with instant seeking, or view PDFs in a new tab.',
    ],
    features: [
      'Full Windows partition discovery (psutil) with capacity/usage telemetry',
      'Salted SHA-256 multi-user PIN accounts (users.json) plus configurable upload/delete permissions',
      'Protected system path guards blocking access/modification under C:\\Windows, Program Files, ProgramData, and $Recycle.Bin',
      'HTTP 206 Partial Content streaming for instant video/audio scrubbing and iOS 9.3.5 inline PDF new-tab previews',
      'Pure ES5 IIFE + XMLHttpRequest client tested against iOS 9.3.5 Safari alongside modern mobile and TV browsers',
      'Detached VBScript background execution (launch_silent.vbs / run_in_background.vbs) with pythonw.exe crash guards',
    ],
    engineeringChallenges: [
      {
        title: 'Supporting iOS 9.3.5 Safari (iPad 3rd Gen)',
        detail:
          'Rewrote all client logic in strict ES5 using var, function expressions, XMLHttpRequest, and token query/header fallbacks, avoiding fetch, Promises, or ES6 syntax that fails silently on 2016-era WebKit.',
      },
      {
        title: 'Preventing Background Server Crashes under pythonw.exe',
        detail:
          'Running Uvicorn headless under pythonw.exe sets sys.stdout and sys.stderr to None, crashing standard logging calls. Redirected None streams to os.devnull at startup in server.py.',
      },
      {
        title: 'Protecting Windows OS Directories While Serving Local Drives',
        detail:
          'Implemented normalized path checking (is_path_protected) against root drives and Windows system paths to prevent destructive operations on OS directories.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Serve a zero-build ES5 frontend directly from FastAPI StaticFiles',
        rationale:
          'Eliminates Node.js/bundler overhead on the host PC and guarantees predictable parsing across legacy iOS 9, Android, and Smart TV browsers.',
      },
      {
        decision: 'Salted SHA-256 PIN verification in server.py',
        rationale:
          'Replaces plaintext PIN comparisons for multi-user LAN sessions while staying fast and dependency-free.',
      },
    ],
    securityConsiderations: [
      'Designed strictly for trusted private home Wi-Fi networks; traffic runs over local HTTP without TLS unless wrapped behind a local reverse proxy.',
      'Uses salted SHA-256 PIN hashes and in-memory ACTIVE_SESSIONS tokens; default PIN fallback ("1234") should always be changed before use.',
      'Enforces protected_system_paths checks to shield critical Windows directories, though CORS allow_origins=["*"] reflects local-LAN utility assumptions.',
    ],
    performanceConsiderations: [
      'HTTP 206 byte-range chunked streaming lets large video and audio files scrub immediately over Wi-Fi without loading entire files into RAM.',
      'Zero-build ES5 static frontend keeps initial payload tiny and avoids runtime polyfill overhead on legacy ARM iPads.',
    ],
    limitations: [
      'Unencrypted HTTP over LAN — unsuitable for untrusted public Wi-Fi networks.',
      'In-memory ACTIVE_SESSIONS reset when the server restarts.',
      'Tailored for Windows drive letters and VBScript/Batch helpers.',
    ],
    learnings: [
      'Real-world browser backward compatibility engineering (ES5, XMLHttpRequest, iOS 9 PDF MIME/disposition quirks).',
      'Implementing HTTP 206 byte-range streaming headers properly for HTML5 <video>/<audio> seeking.',
      'Windows process lifecycle quirks when running Python servers detached in the background.',
    ],
    futureImprovements: [
      'Optional self-signed/local-CA HTTPS mode for untrusted shared networks.',
      'Session TTL expiration and rate-limiting on /api/auth/login.',
    ],
    role: 'Sole Creator & Developer',
    team: 'Individual Project',
    year: 2026,
    status: 'Completed',
    lastUpdated: '2026-11-30',
  },
  {
    id: 'ingress',
    slug: 'ingress',
    title: 'InGress',
    subtitle: 'QR-Based Event Registration, Bulk Pass Generation & Entry Validation System',
    shortDescription:
      'An event management and QR gatekeeping platform built for the ISTE Student Chapter (SAL Institute), supporting Excel participant imports, bulk QR ZIP generation (~612 passes distributed), and mobile check-in validation.',
    fullDescription:
      'InGress (ISTE-SAL/InGress) was engineered to replace spreadsheet-and-paper attendance desks at ISTE technical events. Built with Next.js 16, React 19, TypeScript, and Firebase Auth/Firestore, it lets organizers import participant rosters from Excel (.xlsx), generate unique QR passes packaged as downloadable ZIP bundles, monitor live turnout counts, and equip gatekeepers with a camera-based mobile QR scanner enforcing duplicate-entry prevention at the Firestore rule layer.',
    category: 'Backend Engineering',
    secondaryCategories: ['Cybersecurity', 'Automation', 'Web Applications'],
    classification: 'Featured',
    featured: true,
    featuredOrder: 4,
    technologies: ['Next.js 16', 'TypeScript', 'Firebase RBAC', 'html5-qrcode', 'XLSX / JSZip'],
    languages: ['TypeScript', 'CSS'],
    frameworks: ['Next.js 16', 'React 19', 'Tailwind CSS 4', 'Firebase'],
    platforms: ['Web Admin Console', 'Mobile Camera Scanner'],
    repositoryUrl: 'https://github.com/ISTE-SAL/InGress',
    screenshots: [
      {
        alt: 'InGress QR event administration and gatekeeper scanner architecture',
        caption:
          'Bulk Excel import, ZIP QR pass generation, and mobile Html5Qrcode check-in validation.',
        fallbackTitle: 'InGress — ISTE QR Entry System',
        fallbackMeta: 'ISTE-SAL · ~612 Passes Distributed · Firestore Atomic Check-In Rules',
      },
    ],
    motivation:
      'Organizing workshops and campus tech-fests with hundreds of participants created long entry queues and manual check-in errors when cross-referencing spreadsheets at event doors.',
    problemStatement:
      'Event teams needed a fast, zero-hardware check-in workflow that could ingest registration spreadsheets, issue unique verifiable QR passes, prevent duplicate pass reuse, and isolate scanner permissions from full admin controls.',
    architecture: {
      summary:
        'Next.js 16 protected route groups paired with Firebase Auth role claims, Firestore events/participants subcollections, client-side XLSX/QR/ZIP generation, and mobile camera scanning.',
      diagramType: 'ingress',
      components: [
        'Admin Event Command Center (/admin, /admin/events/[id], /admin/users/new)',
        'Bulk Pipeline (xlsx import -> qrcode pass generation -> jszip / file-saver export)',
        'Mobile Gatekeeper Scanner (/scan using Html5Qrcode Direct API + persistent event selector)',
        'Firestore RBAC Rules (admin, admin_scanner, scanner role separation & single-use checkIn guard)',
      ],
      dataFlowSteps: [
        'Admin imports participant .xlsx sheet -> participant documents are written under /events/{eventId}/participants/{id}.',
        'System generates unique QR pass PNGs per participant ID and bundles them as a ZIP download.',
        'At the venue, a scanner selects the live event and scans passes via Html5Qrcode.',
        'Firestore rules verify role and ensure checkedIn transitions strictly from false -> true (only updating checkedIn and checkedInAt).',
      ],
    },
    workflow: [
      'Create an event in the Admin console and toggle its status to Live.',
      'Import participant registrations from Excel and export the generated QR pass ZIP archive.',
      'Gatekeepers log in with scanner credentials, select the event, and scan passes at entry with instant green/red validation.',
      'Export final attendance logs with check-in timestamps post-event.',
    ],
    features: [
      'Bulk Excel (.xlsx) participant import and timestamped attendance export',
      'One-click unique QR pass generation and ZIP archive download (~612 participant passes distributed across ISTE events)',
      'Dedicated mobile gatekeeper scanner (/scan) refactored to use the direct Html5Qrcode API for faster frame detection',
      'Role-based access separating full Administrators from Gatekeeper Scanners',
      'Firestore security rule enforcement ensuring scanners can only transition checkedIn: false -> true once',
    ],
    engineeringChallenges: [
      {
        title: 'Improving Mobile Camera Scanner Reliability Under Venue Conditions',
        detail:
          'Refactored the scanner from wrapper components to the Html5Qrcode Direct API with persistent event selection so gatekeepers do not lose state between scans.',
      },
      {
        title: 'Preventing Scanner Privilege Escalation & Double Check-Ins',
        detail:
          'Enforced granular field-level Firestore rules (affectedKeys().hasOnly(["checkedIn", "checkedInAt"]) and resource.data.checkedIn == false) so scanner accounts cannot tamper with rosters or undo check-ins.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Client-side QR + ZIP generation (qrcode + jszip) for pass bundles',
        rationale:
          'Avoids heavy server storage/bandwidth costs while generating hundreds of participant passes directly in the admin browser.',
      },
      {
        decision: 'Separate /scan protected route with persistent event dropdown',
        rationale:
          'Keeps gatekeeper UX focused on single-handed mobile scanning during peak entry waves.',
      },
    ],
    securityConsiderations: [
      'Strict Firestore rule checks restrict participant creation/deletion to admin/admin_scanner roles.',
      'Single-use check-in constraint prevents duplicate pass entry at the database layer.',
      'No personal participant data or QR tokens are exposed publicly in this portfolio.',
    ],
    limitations: [
      'Requires active internet connectivity at the venue to validate against live Firestore state.',
      'Approximately 612 passes were distributed for ISTE operations; distributed pass counts reflect issued passes rather than confirmed physical attendance.',
    ],
    learnings: [
      'Deploying and maintaining software under real campus event time constraints.',
      'Writing field-diff Firestore security rules to enforce business state transitions.',
    ],
    futureImprovements: [
      'Offline-resilient IndexedDB pass cache with background check-in reconciliation.',
      'Built-in transactional email dispatch queue with retry tracking.',
    ],
    role: 'Developer & ISTE PR Head',
    team: 'ISTE-SAL Organization',
    year: 2026,
    status: 'Completed',
    lastUpdated: '2026-08-26',
  },
  {
    id: 'complaint-platform',
    slug: 'complaint-platform',
    title: 'Secure Anonymous Complaint Platform',
    subtitle: 'Privacy-First Anonymous Reporting & 4-Role RBAC Case Management System',
    shortDescription:
      'A privacy-conscious web platform built for institutional Sexual Harassment Committees, enabling anonymous complaint submission, multi-file evidence uploads, access-code case tracking, and role-based oversight.',
    fullDescription:
      'Developed under the Sexual-Harresment-Committee organization (ComplaintWebSite), this application prioritizes complainant anonymity and structured case governance. Built with Next.js 16, TypeScript, Firebase Auth/Firestore + Admin SDK, and Supabase Object Storage, it lets complainants file reports with campus/location tagging and up to 10MB of cumulative audio/video/image evidence without creating an account, then track status via a generated Complaint ID and access code while committee members, action takers, and admins collaborate under role-scoped dashboards.',
    category: 'Cybersecurity',
    secondaryCategories: ['Backend Engineering', 'Web Applications'],
    classification: 'Featured',
    featured: true,
    featuredOrder: 5,
    technologies: ['Next.js 16', 'Firebase Admin SDK', 'Firestore RBAC', 'Supabase Storage', 'bcryptjs'],
    languages: ['TypeScript', 'CSS'],
    frameworks: ['Next.js 16', 'React 19', 'Tailwind CSS 4', 'shadcn/ui', '@tanstack/react-table'],
    platforms: ['Web Application'],
    repositoryUrl: 'https://github.com/Sexual-Harresment-Committee/ComplaintWebSite',
    screenshots: [
      {
        alt: 'Secure Anonymous Complaint Platform privacy and 4-role RBAC architecture',
        caption:
          'Anonymous intake (/file-complaint), access-code status tracker (/track/[id]), and committee/action-taker dashboards.',
        fallbackTitle: 'Secure Anonymous Complaint Platform',
        fallbackMeta: 'No-Login Intake · 4-Role RBAC · Supabase 10MB Evidence · jsPDF Export',
      },
    ],
    motivation:
      'Traditional complaint channels often discourage reporting because complainants fear identity exposure or lose visibility once a form is submitted. Building a system with anonymous intake and transparent, code-based status tracking directly applies privacy-by-design principles.',
    problemStatement:
      'Institutions need a way to accept sensitive, multi-media incident reports without collecting complainant login credentials, while routing cases strictly to authorized committee oversight and action-taker roles.',
    architecture: {
      summary:
        'Next.js App Router + Server Route Handlers (/api/admin/users) combining unauthenticated write-once complaint intake, Supabase evidence storage, and 4-role Firestore RBAC dashboards.',
      diagramType: 'complaint-platform',
      components: [
        'Public Anonymous Intake (/file-complaint with Campus/Area selector & cumulative 10MB evidence upload)',
        'Status Tracking Portal (/track/[id] with Complaint ID + access code verification)',
        'Role-Scoped Dashboards (/dashboard/committee read-only, /dashboard/action-taker triage, /admin/dashboard)',
        'Firebase Auth + Admin SDK & Firestore Rules + Supabase Storage Bucket',
      ],
      dataFlowSteps: [
        'Complainant submits incident details without logging in; media files (<=10MB) upload to Supabase Object Storage.',
        'Firestore create rule validates status == "Submitted" and blocks client injection of internalNotes or assignedTo.',
        'System issues a unique Complaint ID + access code (nanoid/hash) for anonymous status tracking.',
        'Action takers update public/internal case records and export official PDF/XLSX summaries via jsPDF and xlsx.',
      ],
    },
    workflow: [
      'Complainant selects campus location, enters incident description, optionally attaches cumulative evidence files, and receives a Complaint ID + access code.',
      'Complainant checks progress anonymously at /track/[id].',
      'Committee members exercise read-only oversight while Action Takers investigate, update status, and export official records.',
    ],
    features: [
      'Zero-login anonymous complaint submission with campus dropdown + specific area selection',
      'Cumulative multi-file evidence uploader (images, video, audio capped at 10MB total) backed by Supabase Storage',
      '4-role RBAC model separating Admin, Committee Member (read-only oversight), Action Taker, and Developer views',
      'Anonymous case tracking via unique Complaint ID and access code',
      'Official PDF and spreadsheet export (jsPDF, jspdf-autotable, xlsx) for committee documentation',
    ],
    engineeringChallenges: [
      {
        title: 'Balancing Anonymous Intake with Anti-Tampering Rules',
        detail:
          'Allowing unauthenticated users to file and track cases creates potential abuse vectors. Enforced create-time field restrictions in firestore.rules so public submissions cannot forge internalNotes, assignedTo, or status.',
      },
      {
        title: 'Cumulative Multi-File Upload UX & Validation',
        detail:
          'Implemented client-side cumulative file tracking and a strict 10MB total ceiling so users can incrementally add or remove evidence files without overflowing storage limits.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Separate Firebase Admin SDK route (/api/admin/users) from client Firestore calls',
        rationale:
          'Keeps privileged user provisioning server-side (and marked firebase-admin in serverExternalPackages for Turbopack stability).',
      },
      {
        decision: 'Offload binary evidence media to Supabase Storage rather than Firestore',
        rationale:
          'Firestore documents have strict 1MB limits; object storage handles audio/video evidence cleanly.',
      },
    ],
    securityConsiderations: [
      'Firestore create rules block unauthorized internal field injection on initial complaint submission.',
      'Audit note from repository inspection: firestore.rules documents an intentional development-stage rule on /users/{userId} (marked "Temporary open for debugging") and notes that direct document ID get() access requires server-mediated tracking before full production hardening.',
      'No real complaint records, identities, or credentials are exposed anywhere in this portfolio.',
    ],
    limitations: [
      'Requires locking down the temporary /users write rule and moving anonymous /track/[id] verification behind a server-side lookup endpoint before institutional production rollout.',
      'Client-side right-click disabling acts only as a basic deterrence layer, not a cryptographic control.',
    ],
    learnings: [
      'Threat modeling the tension between anonymous accessibility and database authorization boundaries.',
      'Combining Firebase Auth/Firestore with Supabase Storage and server-side Admin SDK routes.',
    ],
    futureImprovements: [
      'Move /track/[id] access-code verification to a server-side Route Handler with rate limiting.',
      'Lock down /users/{userId} Firestore write permissions strictly to authenticated admin claims.',
    ],
    role: 'Contributor & Core Developer',
    team: 'Sexual-Harresment-Committee Organization',
    year: 2026,
    status: 'Prototype',
    lastUpdated: '2026-01-17',
  },
  {
    id: 'campuscloud',
    slug: 'campuscloud',
    title: 'CampusCloud',
    subtitle: 'Local Azure Portal Sandbox & GTU Academic AI Assistant Prototype',
    shortDescription:
      'A local Node.js, Express, and SQLite prototype simulating an Azure Portal workspace for Gujarat Technological University (GTU) academic records, featuring range queries, SSE log streaming, and OpenRouter AI endpoints.',
    fullDescription:
      'Developed following my 70-hour CloudThat Microsoft Azure skill-based summer training, CampusCloud explores cloud architecture concepts locally without requiring an active Azure subscription. It simulates Entra ID directory users, Blob Storage uploads, Azure Monitor live Server-Sent Events (SSE) logs, and SQLite queries over 10,000 seeded GTU student/course records, paired with OpenRouter AI chat, sentiment analysis, and vision endpoints with deterministic local fallbacks.',
    category: 'Artificial Intelligence',
    secondaryCategories: ['Backend Engineering', 'Academic Projects'],
    classification: 'Featured',
    featured: true,
    featuredOrder: 6,
    technologies: ['Node.js', 'Express', 'SQLite3', 'OpenRouter API', 'SSE Logs'],
    languages: ['JavaScript', 'HTML', 'CSS', 'SQL'],
    frameworks: ['Express.js', 'SQLite3', 'Multer'],
    platforms: ['Local Node.js Sandbox'],
    repositoryUrl: 'https://github.com/simitmodi/CampusCloud',
    screenshots: [
      {
        alt: 'CampusCloud local Azure Portal sandbox and OpenRouter AI endpoints architecture',
        caption:
          'Simulated Azure resource workspace querying 10k seeded GTU records with SSE telemetry and OpenRouter AI.',
        fallbackTitle: 'CampusCloud — Local Cloud & AI Sandbox',
        fallbackMeta: 'Node.js + Express · SQLite (10k GTU rows) · SSE Stream · OpenRouter',
      },
    ],
    motivation:
      'After studying Azure fundamentals (AZ-900 / AZ-104 topics) during my CloudThat summer training, I wanted a hands-on environment to practice resource modeling, RBAC flows, live log streaming, and AI API integration locally without incurring cloud billing.',
    problemStatement:
      'Students learning cloud platforms often lack free, self-contained sandboxes where SQL querying, blob uploads, directory auth, monitoring streams, and AI services can be inspected end-to-end on localhost.',
    architecture: {
      summary:
        'Single Express server (server.js) backed by SQLite3, local disk Multer uploads, in-memory SSE log broadcasting, and OpenRouter HTTP API wrappers with heuristic fallback logic.',
      diagramType: 'campuscloud',
      components: [
        'Simulated Azure Portal UI (public/index.html)',
        'SQLite3 Academic Store (Campuses, Students, Courses, Enrollments, Users — 10k seeded rows)',
        'Azure Monitor Log Stream (/api/logs/stream via Server-Sent Events + server.log)',
        'OpenRouter AI Playground (/api/ai/chat, /api/ai/language/sentiment, /api/ai/vision/analyze)',
      ],
      dataFlowSteps: [
        'seed.js populates SQLite with GTU colleges, 12-digit enrollment records, CPI metrics, and subject codes.',
        'Every HTTP, SQL, auth, and blob action emits structured JSON logs pushed over SSE to the UI console.',
        'AI routes enforce a strict GTU-scope system prompt before calling OpenRouter models, falling back locally when no API key is configured.',
      ],
    },
    workflow: [
      'Run node seed.js to populate 10,000 synthetic GTU academic records.',
      'Start the Express server and inspect simulated Entra ID users, Blob Storage uploads, and live SSE logs.',
      'Run SQL range queries or test OpenRouter chat, NLP sentiment, and image analysis endpoints.',
    ],
    features: [
      'Locally simulated Azure Portal workflow (Entra ID mock auth, Blob Storage uploads, Monitor SSE log stream)',
      'SQLite database seeded with 10,000 synthetic GTU student, course, and campus records supporting range queries',
      'OpenRouter integration across chat, sentiment JSON extraction, and vision tagging with offline heuristic fallbacks',
      'Scope-restricted system prompt keeping the AI assistant focused on GTU academic and sandbox tasks',
    ],
    engineeringChallenges: [
      {
        title: 'Providing Realistic Cloud Telemetry & AI Responses Offline',
        detail:
          'Combined real-time Server-Sent Events (/api/logs/stream) with deterministic heuristic fallbacks on the AI routes so the sandbox remains inspectable even without an external OpenRouter key.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'SQLite + Express local simulation instead of live Azure provisioning',
        rationale:
          'Allows full architectural experimentation with relational academic datasets, SSE streams, and RBAC concepts at zero cloud cost.',
      },
    ],
    securityConsiderations: [
      'Strictly a local educational prototype: /api/db/query executes raw SQL directly against the local sandbox SQLite file and mock passwords are plain-text seeded entries, so it must never be exposed publicly without parameterization and hashing.',
      'No real student PII or live university databases are used; all 10,000 records are synthetically generated.',
    ],
    limitations: [
      'Local prototype only — does NOT represent a live Azure deployment, active Azure subscription, or official GTU integration.',
      'Uses mock Entra ID credentials and unparameterized developer-sandbox SQL endpoints intended solely for localhost.',
    ],
    learnings: [
      'Implementing Server-Sent Events (SSE) for real-time server log streaming.',
      'Prompt scoping and graceful fallback handling around external LLM/vision APIs.',
    ],
    futureImprovements: [
      'Replace raw SQL sandbox endpoint with parameterized query builders and hashed directory credentials.',
      'Add SQLite FTS5 or vector indexing for retrieval-augmented academic queries.',
    ],
    role: 'Sole Creator & Developer',
    team: 'Individual Prototype',
    year: 2026,
    status: 'Prototype',
    lastUpdated: '2026-09-03',
  },
  {
    id: 'imageextractor',
    slug: 'imageextractor',
    title: 'ImageExtractor',
    subtitle: 'Python Flask URL Image Downloader, Quality Analyzer & Format Converter',
    shortDescription:
      'A Python Flask utility that fetches images from URLs, analyzes brightness, contrast, Laplacian sharpness, and regional noise with Pillow and OpenCV, applies automated enhancements, and exports PNG, JPEG, WEBP, or BMP.',
    fullDescription:
      'Inspecting the actual source code in main.py reveals that ImageExtractor is a Flask web utility (AIImageEnhancer) rather than the CLI directory scraper described in its outdated README. It downloads remote images via requests with content-type validation, computes brightness/contrast via Pillow ImageStat and sharpness/noise via OpenCV Laplacian variance and regional standard deviation, applies safe fallback-protected enhancements, and converts outputs across PNG, JPEG, WEBP, and BMP.',
    category: 'Automation',
    secondaryCategories: ['Artificial Intelligence', 'Utilities'],
    classification: 'Additional',
    featured: false,
    technologies: ['Python', 'Flask', 'OpenCV', 'Pillow', 'NumPy'],
    languages: ['Python', 'HTML', 'CSS'],
    frameworks: ['Flask', 'Pillow (PIL)', 'OpenCV (cv2)', 'NumPy', 'Requests'],
    platforms: ['Python Web Utility'],
    repositoryUrl: 'https://github.com/simitmodi/ImageExtractor',
    screenshots: [
      {
        alt: 'ImageExtractor Flask image analysis and conversion pipeline',
        caption:
          'URL extraction, OpenCV Laplacian sharpness & noise scoring, Pillow enhancement, and multi-format download.',
        fallbackTitle: 'ImageExtractor — Flask CV & Conversion Utility',
        fallbackMeta: 'Flask · Pillow ImageStat · OpenCV Laplacian · PNG/JPEG/WEBP/BMP',
      },
    ],
    motivation:
      'Built to quickly pull remote reference images, inspect basic quality metrics, normalize dark or soft shots, and export clean web-ready formats like WEBP or PNG in one step.',
    problemStatement:
      'Quickly downloading, assessing, and re-encoding remote images across formats often fails when naive scripts encounter NaN ImageStat results, non-image MIME headers, or color-mode incompatibilities (e.g., RGBA to JPEG).',
    architecture: {
      summary:
        'Single-file Flask app (main.py) encapsulating URL fetching, Pillow/OpenCV metric analysis, enhancement filters, format conversion, and base64 preview responses.',
      diagramType: 'image-enhancer',
      components: [
        'Flask Endpoints (/, POST /convert, GET /download/<filename>, GET /health)',
        'URL Extractor (requests with MIME content-type validation & HTTP error mapping)',
        'Quality Analyzer (Pillow ImageStat + OpenCV Laplacian variance & regional std-dev noise)',
        'Enhancer & Converter (ImageEnhance/ImageFilter + PNG/JPEG/WEBP/BMP export)',
      ],
      dataFlowSteps: [
        'User submits an image URL, target format, and quality slider to POST /convert.',
        'extract_image_from_url() validates the HTTP response content-type starts with image/.',
        'analyze_image_quality() computes clamped brightness, contrast, sharpness_score, and noise_level with safe fallbacks.',
        'auto_enhance_image() and convert_image_format() return a base64 preview plus downloadable temporary file.',
      ],
    },
    workflow: [
      'Enter a direct image URL and choose output format (PNG, JPEG, WEBP, BMP) and quality.',
      'Backend validates MIME type, runs Pillow/OpenCV analysis, applies enhancements, and displays metrics alongside a preview.',
      'Download the converted file from /download/<filename>.',
    ],
    features: [
      'Direct URL image download with HTTP status and MIME content-type validation',
      'OpenCV Laplacian variance sharpness scoring and regional noise estimation',
      'NaN-safe Pillow brightness/contrast analysis with fallback defaults',
      'Format conversion across PNG, JPEG, WEBP, and BMP with tunable quality',
    ],
    engineeringChallenges: [
      {
        title: 'Hardening Image Statistics Against NaN & Mode Errors',
        detail:
          'Wrapped ImageStat and OpenCV grayscale/Laplacian passes in defensive clamping and exception fallbacks so grayscale, transparent, or unusual images still convert cleanly.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Use deterministic Pillow + OpenCV heuristics instead of heavy neural upscalers',
        rationale:
          'Keeps inference instant on CPU-only environments without GPU dependencies.',
      },
    ],
    securityConsiderations: [
      'Note on input validation: main.py currently fetches user-supplied URLs via requests without private-IP/SSRF blocking and joins filenames in /download/<filename>, so it is intended for trusted local use rather than untrusted multi-tenant hosting.',
      'Note on documentation accuracy: the repository README describes a CLI batch script that does not exist in main.py; this case study documents only what main.py actually implements.',
    ],
    limitations: [
      'Supports direct image URLs only (does not scrape HTML pages or process local directories as suggested by the stale README).',
      'Heuristic Pillow/OpenCV enhancement rather than deep-learning super-resolution.',
    ],
    learnings: [
      'Combining Pillow and OpenCV safely across mixed color spaces and image bit depths.',
      'Validating external HTTP content types and handling large preview thumbnails.',
    ],
    futureImprovements: [
      'Add SSRF URL validation and os.path.basename sanitization on /download/<filename>.',
      'Add optional CLI batch folder mode to align with the original concept.',
    ],
    role: 'Sole Creator & Developer',
    team: 'Individual Project',
    year: 2025,
    status: 'Completed',
    lastUpdated: '2025-08-31',
  },
  {
    id: 'pds-project',
    slug: 'pds-project',
    title: 'Python Data Science Explorer (PDS_Project)',
    subtitle: 'Synthetic Dataset Generation, Cleaning, EDA & Visualization Pipeline',
    shortDescription:
      'A Python CLI data science application for generating 10,000-row synthetic employee and student datasets, performing missing-value cleaning and exploratory analysis, and generating statistical plots.',
    fullDescription:
      'PDS_Project is an interactive Python terminal application built for practicing end-to-end tabular data workflows. It includes two dedicated synthetic dataset generators (Employee_data_generator.py and Student_data_generator.py) that produce 10,000-row CSV datasets with realistic distributions and intentional missing values, paired with main.py (TerminalDataScienceApp) to load CSV/Excel files, inspect schemas, clean nulls/duplicates, run summary statistics, and generate Matplotlib/Seaborn charts.',
    category: 'Data Science',
    secondaryCategories: ['Academic Projects', 'Automation'],
    classification: 'Additional',
    featured: false,
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    languages: ['Python'],
    frameworks: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    platforms: ['Python CLI'],
    repositoryUrl: 'https://github.com/simitmodi/PDS_Project',
    screenshots: [
      {
        alt: 'PDS_Project synthetic dataset and EDA terminal workflow',
        caption:
          '10,000-row synthetic Employee/Student CSV generators feeding interactive cleaning, EDA, and Matplotlib/Seaborn plots.',
        fallbackTitle: 'PDS_Project — Python EDA Pipeline',
        fallbackMeta: 'Pandas · NumPy · Matplotlib · Seaborn · 10k Synthetic Rows',
      },
    ],
    motivation:
      'Practicing data cleaning and exploratory analysis requires messy, multi-column datasets without risking real personal or institutional records.',
    problemStatement:
      'Clean toy datasets hide real-world issues like mixed categorical/numeric nulls and duplicates, whereas real HR or student records cannot be freely shared.',
    architecture: {
      summary:
        'Three-script modular CLI pipeline separating synthetic data generation (Employee & Student CSVs) from interactive Pandas/Matplotlib data exploration in TerminalDataScienceApp.',
      diagramType: 'pds-pipeline',
      components: [
        'Employee_data_generator.py & Student_data_generator.py (10,000-row synthetic CSV generators)',
        'Data Loader (CSV & Excel ingestion with shape/empty-file error handling)',
        'Cleaning Module (dropna, numeric mean / categorical mode imputation, duplicate removal)',
        'EDA & Visualization Engine (df.info, numeric describe, Matplotlib & Seaborn charts)',
      ],
      dataFlowSteps: [
        'Generator scripts synthesize realistic 50+ column employee and student CSVs with controlled null values.',
        'TerminalDataScienceApp loads CSV/XLSX into a Pandas DataFrame.',
        'User runs EDA diagnostics, applies row-drop or mean/mode imputation, and generates distribution/correlation plots.',
      ],
    },
    workflow: [
      'Generate or select Employee.csv / Student.csv.',
      'Load dataset via terminal menu or CLI path argument.',
      'Run EDA summary, clean missing values and duplicates, and export/view statistical visualizations.',
    ],
    features: [
      'Synthetic 10,000-row Employee and Student dataset generators with intentional missingness',
      'Interactive terminal workflow for loading CSV/Excel files and inspecting DataFrame schemas',
      'Automated missing-value imputation (numeric mean, categorical mode) and deduplication',
      'Exploratory statistics and Matplotlib/Seaborn visualizations',
    ],
    engineeringChallenges: [
      {
        title: 'Handling Mixed-Type Null Imputation Safely',
        detail:
          'Implemented separate categorical mode checks (handling empty modes) and numeric mean imputation so cleaning loops do not crash on skewed or sparse columns.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Use reproducible synthetic data generators instead of scraped public records',
        rationale:
          'Guarantees zero privacy risk while providing 50+ realistic columns for EDA practice.',
      },
    ],
    securityConsiderations: [
      'All Employee.csv and Student.csv datasets are 100% synthetically generated and contain zero real corporate or student records.',
    ],
    limitations: [
      'Interactive terminal interface without a web GUI or automated ML model training step.',
    ],
    learnings: [
      'Structuring repeatable Pandas preprocessing and EDA workflows.',
      'Designing synthetic tabular datasets with realistic feature correlations and missingness.',
    ],
    futureImprovements: [
      'Add automated EDA HTML/Markdown report generation and scikit-learn baseline modeling.',
    ],
    role: 'Sole Creator & Developer',
    team: 'Academic / Personal Project',
    year: 2025,
    status: 'Completed',
    lastUpdated: '2025-10-09',
  },
  {
    id: 'gearguard',
    slug: 'gearguard',
    title: 'GearGuard',
    subtitle: 'Computerized Maintenance Management System (CMMS) & Scheduling Dashboard',
    shortDescription:
      'A maintenance management platform for tracking industrial equipment, submitting work requests, dragging tickets across a Kanban workflow, and scheduling preventive maintenance on a weekly calendar.',
    fullDescription:
      'GearGuard is a Next.js 16, React 19, TypeScript, and Firebase application built to manage equipment registries, maintenance teams, and preventive schedules. It provides REST API route handlers for equipment, technicians, requests, and reports, a drag-and-drop Kanban board (@hello-pangea/dnd), a weekly maintenance calendar, and Recharts operational reporting.',
    category: 'Web Applications',
    secondaryCategories: ['Backend Engineering'],
    classification: 'Additional',
    featured: false,
    technologies: ['Next.js 16', 'TypeScript', 'Firebase', 'Kanban DnD', 'Recharts'],
    languages: ['TypeScript', 'CSS'],
    frameworks: ['Next.js 16', 'React 19', 'Tailwind CSS 4', '@hello-pangea/dnd', 'Recharts'],
    platforms: ['Web Application'],
    repositoryUrl: 'https://github.com/simitmodi/GearGuard',
    liveUrl: 'https://gear-guard-three.vercel.app',
    screenshots: [
      {
        alt: 'GearGuard equipment and maintenance Kanban architecture',
        caption: 'Equipment registry, API routes, Kanban request board, and weekly preventive schedule.',
        fallbackTitle: 'GearGuard — Maintenance Management System',
        fallbackMeta: 'Next.js 16 · Firebase · Drag-and-Drop Kanban · Preventive Calendar',
      },
    ],
    motivation:
      'Built to explore structured asset lifecycles, technician dispatch queues, and calendar-driven preventive maintenance workflows.',
    problemStatement:
      'Equipment teams struggle when repair requests, asset serial histories, and preventive maintenance windows live in disconnected spreadsheets.',
    architecture: {
      summary:
        'Next.js App Router dashboard + /api/* endpoints backed by Firebase Auth and Firestore.',
      diagramType: 'generic',
      components: [
        'Dashboard Views (Equipment, Kanban, Requests, Weekly Calendar, Teams)',
        'Next.js Route Handlers (/api/equipment, /api/requests, /api/technicians, /api/reports)',
        'Firebase Auth & Firestore Persistence',
      ],
      dataFlowSteps: [
        'Authenticated managers/technicians access protected dashboard routes.',
        'Work requests transition across New -> In Progress -> Repaired -> Scrap stages.',
        'Weekly calendar displays scheduled preventive maintenance blocks.',
      ],
    },
    workflow: [
      'Register equipment assets and technician teams.',
      'Log corrective or preventive maintenance requests and track progress on the Kanban board or calendar.',
    ],
    features: [
      'Centralized equipment asset registry and maintenance history',
      'Drag-and-drop Kanban board for work order lifecycle stages',
      'Weekly preventive maintenance calendar view and Recharts reports',
      'REST route handlers for equipment, requests, technicians, and reports',
    ],
    engineeringChallenges: [
      {
        title: 'Synchronizing Kanban Drag State with Backend APIs',
        detail:
          'Coordinated @hello-pangea/dnd state transitions with request status updates and backend flow verification scripts.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Separate Route Handlers under /app/api/* for domain entities',
        rationale:
          'Provides clear REST boundaries for equipment, requests, technicians, and verification scripts.',
      },
    ],
    securityConsiderations: [
      'Uses Firebase authentication with firestore.rules requiring authenticated access.',
    ],
    limitations: [
      'Prototype CMMS without ERP/IoT sensor integrations.',
    ],
    learnings: [
      'Building multi-view operational dashboards with Next.js 16 and React 19.',
    ],
    futureImprovements: [
      'Granular technician-vs-manager role checks inside firestore.rules.',
    ],
    role: 'Developer',
    team: 'Project Build',
    year: 2025,
    status: 'Completed',
    lastUpdated: '2025-12-27',
  },
  {
    id: 'antrix',
    slug: 'antrix',
    title: 'Antrix',
    subtitle: 'PHP & MySQL Astronomy Events, Space Missions & Community Portal',
    shortDescription:
      'A server-rendered PHP and MySQL astronomy portal for tracking launches, eclipses, and meteor showers, featuring user submissions, admin approval workflows, space news, and a JSON events API.',
    fullDescription:
      'Antrix is a full-stack PHP and MySQL web application designed around space exploration and celestial events. Backed by a normalized relational schema (users, events, news, gallery), it includes user registration/login, community event submissions gated by admin approval, an administrative management console, and a JSON endpoint (/api/events.php).',
    category: 'Backend Engineering',
    secondaryCategories: ['Web Applications', 'Academic Projects'],
    classification: 'Additional',
    featured: false,
    technologies: ['PHP', 'MySQL', 'JavaScript', 'CSS3', 'REST JSON API'],
    languages: ['PHP', 'SQL', 'JavaScript', 'CSS', 'Python'],
    frameworks: ['Core PHP', 'MySQL'],
    platforms: ['LAMP / PHP Web Server'],
    repositoryUrl: 'https://github.com/simitmodi/Antrix',
    screenshots: [
      {
        alt: 'Antrix PHP and MySQL astronomy portal structure',
        caption: 'Relational MySQL schema, moderated celestial event calendar, and admin dashboard.',
        fallbackTitle: 'Antrix — Astronomy & Mission Portal',
        fallbackMeta: 'PHP · MySQL (schema.sql) · Admin Event Moderation · JSON API',
      },
    ],
    motivation:
      'Built to combine an interest in aerospace and spaceflight with server-side PHP and relational MySQL database design.',
    problemStatement:
      'Community-submitted event calendars require moderation queues, foreign-key relationships, and clean filtering across event categories.',
    architecture: {
      summary:
        'Multi-page PHP application connected to MySQL (antrix_db) with role-gated /admin/* moderation scripts and /api/events.php.',
      diagramType: 'generic',
      components: [
        'Public Views (index.php, events.php, event-detail.php, news.php, gallery.php)',
        'Community Submission & Auth (register.php, login.php, submit-event.php)',
        'Admin Console (admin/dashboard.php, manage-events.php, manage-users.php)',
        'MySQL Relational Schema (users, events, news, gallery)',
      ],
      dataFlowSteps: [
        'Users register/login and submit celestial events stored with is_approved = 0.',
        'Admins review and approve events via admin/manage-events.php before public listing.',
      ],
    },
    workflow: [
      'Initialize antrix_db using schema.sql and setup_admin.php.',
      'Browse upcoming missions/celestial events or submit new entries for admin moderation.',
    ],
    features: [
      'Relational MySQL database with foreign keys and moderated approval flags',
      'Admin dashboard for event approval and user management',
      'Categorized celestial events (launches, eclipses, meteor showers, ISS passes) + JSON API',
    ],
    engineeringChallenges: [
      {
        title: 'Template Contrast & Relational Event Moderation',
        detail:
          'Iterated directly on page templates to fix low-contrast text issues and enforce approval moderation between submitted and published events.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Explicit MySQL schema with ENUM event types and foreign key ON DELETE SET NULL',
        rationale:
          'Preserves submitted events even if a contributor account is removed.',
      },
    ],
    securityConsiderations: [
      'Separates user and admin roles in the MySQL users table and moderation pages.',
    ],
    limitations: [
      'Requires local/hosted PHP + MySQL stack; not deployed on serverless static hosting.',
    ],
    learnings: [
      'Designing normalized MySQL schemas and moderation workflows in server-rendered PHP.',
    ],
    futureImprovements: [
      'Integrate live launch telemetry APIs alongside curated database entries.',
    ],
    role: 'Developer',
    team: 'Academic / Personal Build',
    year: 2026,
    status: 'Completed',
    lastUpdated: '2026-05-03',
  },
  {
    id: 'todolist',
    slug: 'todolist',
    title: 'ToDoList (Java CLI)',
    subtitle: 'Object-Oriented Terminal Task Manager with File Persistence',
    shortDescription:
      'A lightweight terminal-based task manager written in core Java, demonstrating OOP encapsulation, priority enums, menu-driven CLI interaction, and flat-file persistence across sessions.',
    fullDescription:
      'ToDoList is a foundational core Java console application structured into Main, Task (with Priority enum), ToDoList, and FileHandler classes. It demonstrates clean OOP separation of responsibilities, exception-safe console input handling, and saving/loading tasks to tasks.txt so state persists across terminal sessions.',
    category: 'Desktop Applications',
    secondaryCategories: ['Utilities', 'Academic Projects'],
    classification: 'Additional',
    featured: false,
    technologies: ['Java', 'OOP', 'CLI', 'File I/O'],
    languages: ['Java'],
    frameworks: ['Java Standard Library'],
    platforms: ['Cross-Platform Terminal (JVM)'],
    repositoryUrl: 'https://github.com/simitmodi/ToDoList',
    screenshots: [
      {
        alt: 'ToDoList Java CLI modular class structure',
        caption: 'Core Java OOP design: Main -> ToDoList -> Task -> FileHandler.',
        fallbackTitle: 'ToDoList — Core Java CLI',
        fallbackMeta: 'Java OOP · Priority Enums · tasks.txt FileHandler Persistence',
      },
    ],
    motivation:
      'Built early in my Java engineering journey to apply object-oriented design and persistent file I/O to a practical daily terminal tool.',
    problemStatement:
      'Practicing clean OOP modeling and file persistence beyond single-file classroom scripts.',
    architecture: {
      summary: '4-class modular Java CLI application separating CLI loop, task model, collection manager, and file handler.',
      diagramType: 'generic',
      components: ['Main.java', 'ToDoList.java', 'Task.java (with Priority enum)', 'FileHandler.java (tasks.txt)'],
      dataFlowSteps: [
        'Startup loads serialized tasks from tasks.txt via FileHandler.',
        'User performs add/complete/delete operations through Main menu.',
        'Changes persist back to tasks.txt.',
      ],
    },
    workflow: [
      'Compile with javac *.java and launch java Main.',
      'Manage tasks and priorities through numbered terminal prompts.',
    ],
    features: [
      'Task creation with priority levels and completion status',
      'Persistent file storage in tasks.txt across restarts',
      'Clean OOP separation across Task, ToDoList, and FileHandler',
    ],
    engineeringChallenges: [
      {
        title: 'Defensive Terminal Input & File Parsing',
        detail:
          'Handled malformed lines and scanner newline edge cases so saved task files reload cleanly.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Pure JDK Standard Library without external dependencies',
        rationale:
          'Compiles and runs anywhere with javac/java without build tools.',
      },
    ],
    securityConsiderations: [
      'Operates locally on a single user tasks.txt file with no network exposure.',
    ],
    limitations: [
      'Terminal-only UI; superseded in capability by TimeLogger.',
    ],
    learnings: [
      'Core Java OOP encapsulation, enums, and file persistence patterns.',
    ],
    futureImprovements: [
      'Superseded by TimeLogger reminders and desktop workflows.',
    ],
    role: 'Sole Creator & Developer',
    team: 'Individual Project',
    year: 2025,
    status: 'Completed',
    lastUpdated: '2026-01-07',
  },
  {
    id: 'bank-link-integrated-services',
    slug: 'bank-link-integrated-services',
    title: 'Bank-Link Integrated Services',
    subtitle: 'Original Static HTML5 Prototype Stage of Stride',
    shortDescription:
      'The original static multi-page HTML prototype that introduced banking document checklists and appointment booking forms before being re-architected into Stride.',
    fullDescription:
      'Bank-Link Integrated Services represents the first iteration of my banking workflow project (April–August 2025). Built as 17 static HTML pages covering account opening, address/name changes, loan document lists, appointment forms, and FAQs, it validated the domain problem and directly informed the TypeScript, Next.js, and Firebase architecture of Stride.',
    category: 'Web Applications',
    secondaryCategories: ['Academic Projects'],
    classification: 'Archived',
    featured: false,
    technologies: ['HTML5', 'CSS', 'Information Architecture'],
    languages: ['HTML'],
    frameworks: ['Static HTML'],
    platforms: ['Web Browser'],
    repositoryUrl: 'https://github.com/simitmodi/Bank-Link-Integrated-Services',
    relatedRepoUrl: 'https://github.com/simitmodi/Stride',
    relatedRepoLabel: 'View Evolved Platform (Stride)',
    screenshots: [
      {
        alt: 'Bank-Link Integrated Services static HTML prototype',
        caption: 'First-generation static checklists and appointment pages that evolved into Stride.',
        fallbackTitle: 'Bank-Link Integrated Services (Archived Stage)',
        fallbackMeta: 'Original Prototype · Evolved into Stride',
      },
    ],
    motivation:
      'Created to organize confusing bank paperwork requirements into simple, accessible checklists before learning full-stack authentication and database design.',
    problemStatement:
      'Static pages could display checklists, but lacked user accounts, live branch slot state, and bank-staff queue management.',
    architecture: {
      summary: 'Multi-page static HTML portal without backend persistence — later replaced by Stride.',
      diagramType: 'generic',
      components: ['Checklist HTML Pages', 'Static Appointment Form', 'Auth Mock Pages'],
      dataFlowSteps: ['Static HTML navigation across service-specific checklist pages.'],
    },
    workflow: ['Open home.html and navigate through static checklists and appointment mockups.'],
    features: [
      'Structured checklists for bank accounts, loans, address updates, and name changes',
      'Foundation for Stride document checklist data',
    ],
    engineeringChallenges: [
      {
        title: 'Recognizing Static Architecture Limits',
        detail:
          'Static forms could not verify slots or enforce staff/customer roles, motivating the complete rebuild as Stride.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Retained as an archived stage while rebuilding cleanly in a new repo (Stride)',
        rationale:
          'Preserves project evolution history without mixing static legacy HTML into Next.js.',
      },
    ],
    securityConsiderations: [
      'Front-end only prototype with no real authentication or data persistence.',
    ],
    limitations: [
      'Static HTML only; legacy Vercel alias returns 404. Superseded by Stride.',
    ],
    learnings: [
      'Understanding when static prototypes must give way to authenticated backend workflows.',
    ],
    futureImprovements: ['Completed via evolution into Stride.'],
    role: 'Creator',
    team: 'Early Prototype',
    year: 2025,
    status: 'Archived',
    lastUpdated: '2025-08-06',
  },
  {
    id: 'portfolio',
    slug: 'portfolio',
    title: 'Engineering Portfolio (simitmodi.dev)',
    subtitle: 'Next.js 15 & Firebase Personal Engineering Platform',
    shortDescription:
      'My personal engineering portfolio built with Next.js 15 App Router, TypeScript, Tailwind CSS, Firebase Auth/Firestore, Lexical rich-text publishing, and cached GitHub API integration.',
    fullDescription:
      'This portfolio website combines static/server-rendered project case studies, discipline-grouped skill discovery, server-cached GitHub repository telemetry, live Asia/Kolkata time & Ahmedabad weather widgets, and a Firebase-backed admin console for writing and managing blog posts and contact inbox submissions.',
    category: 'Web Applications',
    secondaryCategories: ['Backend Engineering'],
    classification: 'Additional',
    featured: false,
    technologies: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Lexical'],
    languages: ['TypeScript', 'CSS'],
    frameworks: ['Next.js 15', 'React 18', 'Tailwind CSS 3', 'shadcn/ui', 'Lexical'],
    platforms: ['Web Application', 'Firebase App Hosting'],
    repositoryUrl: 'https://github.com/simitmodi/Portfolio',
    liveUrl: 'https://www.simitmodi.dev',
    screenshots: [
      {
        alt: 'simitmodi.dev Next.js 15 engineering portfolio architecture',
        caption: 'App Router pages, typed project catalogue, GitHub API cache, and Firebase admin routes.',
        fallbackTitle: 'simitmodi.dev — Portfolio Architecture',
        fallbackMeta: 'Next.js 15 · TypeScript · Firebase Auth/Firestore · WCAG 2.2 AA',
      },
    ],
    motivation:
      'Built to present my desktop, AI automation, and cybersecurity engineering work clearly while preserving a lightweight Firebase CMS for articles and contact messages.',
    problemStatement:
      'Early versions hid key engineering work behind a 2-project slice and lacked dedicated case study and blog permalink routes.',
    architecture: {
      summary: 'Next.js 15 App Router with Server Components, centralized TypeScript data modules, server-cached GitHub REST integration, and Firebase client Auth/Firestore for CMS/contact routes.',
      diagramType: 'generic',
      components: [
        'Public Portfolio & Case Study Routes (/, /projects, /projects/[slug], /blog, /blog/[slug])',
        'Server-Side GitHub Fetcher (12h ISR cache + graceful fallback)',
        'Protected Firebase CMS (/login, /admin, /admin/posts, /inbox)',
      ],
      dataFlowSteps: [
        'Public routes render typed project/experience data with cached GitHub activity.',
        'Contact submissions write to Firestore /contacts and appear in the authenticated /inbox view.',
      ],
    },
    workflow: ['Browse case studies and discipline filters publicly, or sign in via /login to publish articles.'],
    features: [
      'Typed project catalogue with dynamic /projects/[slug] case studies and SVG architecture diagrams',
      'Shareable URL filtering on /projects and dedicated /blog/[slug] reader',
      'Protected Firebase admin dashboard, Lexical editor, and contact inbox',
    ],
    engineeringChallenges: [
      {
        title: 'Eliminating Hydration Mismatches & Layout Overlaps',
        detail:
          'Isolated client-only clock/weather rendering and pre-hydration theme class resolution to remove React error #418 and fixed-widget collisions.',
      },
    ],
    technicalDecisions: [
      {
        decision: 'Keep Next.js 15 + Firebase Auth/Firestore without migrating CMS backends',
        rationale:
          'Preserves existing production data, blog posts, and contact submissions seamlessly.',
      },
    ],
    securityConsiderations: [
      'Admin/login/inbox routes excluded via robots.txt and gated by Firebase Auth.',
      'Blog HTML content sanitized before rendering; contact form includes Zod validation and honeypot spam protection.',
    ],
    limitations: [
      'GitHub unauthenticated API calls are subject to 60 req/hr without a server-side GITHUB_TOKEN.',
    ],
    learnings: [
      'Structuring maintainable content-driven Next.js App Router applications.',
    ],
    futureImprovements: [
      'Add server-side RSS feed and verified PDF résumé hosting.',
    ],
    role: 'Sole Creator & Developer',
    team: 'Individual Project',
    year: 2026,
    status: 'Active Development',
    lastUpdated: '2026-12-12',
  },
];

export const featuredProjects: Project[] = projectsData
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export const foundationRepos: FoundationRepo[] = [
  {
    id: 'leet-code-solutions',
    name: 'leet_code_solutions',
    repositoryUrl: 'https://github.com/simitmodi/leet_code_solutions',
    language: 'Java',
    focus: 'Data Structures & Algorithms',
    summary:
      'Structured Java solutions to array, searching, matrix, and algorithmic interview problems organized by topic and difficulty.',
    lastUpdated: '2026-02-20',
  },
  {
    id: 'advance-java',
    name: 'AdvanceJava',
    repositoryUrl: 'https://github.com/simitmodi/AdvanceJava',
    language: 'Java (Maven)',
    focus: 'Socket Networking & Concurrency',
    summary:
      'Maven Java coursework implementing TCP/UDP client-server chat programs (chatClientTCP, chatserverudp) and socket-based data utilities.',
    lastUpdated: '2026-02-11',
  },
  {
    id: 'learning-python',
    name: 'LearningPython',
    repositoryUrl: 'https://github.com/simitmodi/LearningPython',
    language: 'Python',
    focus: 'Scripting & File Conversion',
    summary:
      'Python fundamentals alongside data-format conversion scripts (csvTojson.py, xlsxTocsv.py) and synthetic data experiments.',
    lastUpdated: '2026-04-25',
  },
  {
    id: 'learning-java',
    name: 'LearningJava',
    repositoryUrl: 'https://github.com/simitmodi/LearningJava',
    language: 'Java',
    focus: 'Core Java Fundamentals',
    summary:
      '50+ core Java exercises covering control flow, bitwise operators, recursion, arrays, and foundational problem solving.',
    lastUpdated: '2026-01-03',
  },
  {
    id: 'college-practicals',
    name: 'CollegePracticals',
    repositoryUrl: 'https://github.com/simitmodi/CollegePracticals',
    language: 'Java',
    focus: 'Object-Oriented Programming',
    summary:
      'GTU Computer Engineering lab implementations covering inheritance, dynamic polymorphism, validation, and string processing.',
    lastUpdated: '2025-04-06',
  },
  {
    id: 'gtu-asked-questions',
    name: 'GTUAskedQuestions',
    repositoryUrl: 'https://github.com/simitmodi/GTUAskedQuestions',
    language: 'Java',
    focus: 'University Exam Implementations',
    summary:
      'Java implementations of recurring GTU exam problems including file serialization, exception handling, and multithreaded/collection exercises.',
    lastUpdated: '2025-05-22',
  },
];

export const githubProfileRepo = {
  name: 'simitmodi',
  url: 'https://github.com/simitmodi/simitmodi',
  profileUrl: 'https://github.com/simitmodi',
  description:
    'GitHub profile configuration repository linking personal bio, social handles, and public repositories.',
};

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}
