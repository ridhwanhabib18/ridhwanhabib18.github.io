#import "@preview/basic-resume:0.2.9": *

// ---------- Personal details ----------
#let name = "Muhammad Ridhwan Habib Abdillah"
#let location = "Bekasi Regency, West Java, Indonesia"
// Shorter place name for the header only, so the contact line fits on one line (an applicant tracking system can then read the LinkedIn address whole).
#let header-location = "Bekasi, Indonesia"
#let email = "eng.ridhwan18@gmail.com"
// TODO: replace with a dedicated job-search number (international format, WhatsApp enabled)
#let phone = "" // The real number lives only in the private repository and is never published.
#let linkedin = "linkedin.com/in/mridhwanhabib"
#let github = "github.com/ridhwanhabib18"
#let website = "ridhwanhabib18.github.io"

// Build inputs (used by the website build): --input role=<senior|lead|analyst> --input public=true
// public=true leaves out the phone number and the work-authorization line, for a PDF published on the web.
#let public = sys.inputs.at("public", default: "false") == "true"

#show: resume.with(
  author: name,
  location: header-location,
  email: email,
  phone: if public { "" } else { phone },
  linkedin: linkedin,
  github: github,
  personal-site: website,
  accent-color: "#26428b",
  paper: "us-letter",
)

// No hyphenation: a word split at a line end can reach an applicant tracking system as two fragments.
#set text(hyphenate: false)

// ---------- Per-application settings ----------
// Pick one per application: "senior" (recommended), "lead" or "analyst"
#let role = sys.inputs.at("role", default: "senior")

// Optional one-line note on location and work authorization.
// Edit to match your real situation, or set show-work-auth to false and answer it in the application form instead.
#let show-work-auth = not public
#let work-auth = "Based in Indonesia. Open to relocation and remote work; will require visa sponsorship."

#let summaries = (
  senior: "Full Stack .NET Engineer with 4+ years at a global manufacturer, building internal systems with ASP.NET Core, React/TypeScript and SQL Server. Delivered 5 production systems end to end. Cut part review preparation by about 86% and production-line recovery time after program changes by about 90%. Strong in CI/CD, integration testing and system design.",
  lead: "Full Stack .NET Engineer and technical lead of a 2-person team at a global manufacturer. Delivered 5 production systems end to end with ASP.NET Core, React/TypeScript and SQL Server. Set coding standards, run code reviews and mentor a junior developer. Cut part review preparation by about 86% and line recovery time by about 90%.",
  analyst: "Full Stack .NET Engineer with 4+ years at a global manufacturer who turns requirements from production, engineering, purchasing and management into business cases, PRDs and system designs, then delivers them. Delivered 5 production systems end to end. Cut part review preparation by about 86%.",
)

== Summary
#summaries.at(role)
#if show-work-auth [
#work-auth
]

== Experience
#work(
  title: "Full Stack .NET Developer (System Development Staff)",
  company: "PT Indonesia Epson Industry",
  location: "Bekasi, Indonesia",
  dates: dates-helper(start-date: "Dec 2022", end-date: "Present"),
)
#if role == "lead" [
- *Leadership:* lead code reviews, mentor a junior developer and set coding standards for a 2-person team; present proposals to production, engineering, purchasing and management at stage-gate design reviews
]

- *Parts Engineering Management System:* replaced the paper part review inspection sheet with an online approval workflow (ASP.NET MVC 5, Dapper, 200+ SQL Server stored procedures, Hangfire, Telerik). Cut part review preparation by about 86%, removed manual part master and index creation, eliminated paper and ink, and delivered measured annual cost savings
- *Production File Distribution & Monitoring System:* replaced flash-disk distribution of line program files with central management, automatic install and real-time file-match monitoring (ASP.NET Core, React, SignalR, WinForms client), rolled out to multiple factories. Cut line recovery after a program change by about 90% (hours to minutes) and removed manual installs by 2 people
- *Process Inspection Data System:* automated inspection data collection from line PCs (WinForms/ClickOnce) with live production progress dashboards (SignalR, Quartz.NET). Cut engineering time on manual inspection data handling by about 86%
- *Production Planning & Scheduling System:* replaced manual Excel planning with automated hourly planning, simulation and approval workflow on .NET 10, EF Core, React and a clustered Quartz.NET service. Target: about 48% less planner workload
- *Paperless Invoice Approval System:* digitized supplier invoice handling with AWS S3 and Textract OCR and Keycloak SSO (ASP.NET Core 8, React/TypeScript). Target: large reduction in manual invoice handling effort
- *Supporting contributions (3 further projects):* developed SQL Server stored procedures for the part approval certification workflow (certification preparation about 96% faster); implemented real-time WebSocket communication with SignalR for operator work-cycle time monitoring; and reviewed code for a printer function-test data summary system on the production line
- *Engineering practice:* built GitHub Actions CI/CD (PR tests, GitVersion, IIS deploy with backup and EF migration), API and database integration tests, and reverse-engineered PRDs, ERDs and ADRs for existing systems

#if role != "lead" [
- *Leadership:* lead code reviews, mentor a junior developer and set coding standards for a 2-person team; present proposals to production, engineering, purchasing and management at stage-gate design reviews
]

// TODO: delete this block if the page overflows
#work(
  title: "Embedded Systems Engineer Intern",
  company: "PT Xirka Silicon Technology",
  location: "Bandung, Indonesia",
  dates: dates-helper(start-date: "Jan 2021", end-date: "Feb 2021"),
)
- Implemented and tested RS-232 and RS-485 communication modules on embedded boards using Arduino, C and C++

#work(
  title: "Robotics Engineer",
  company: "Gadjah Mada Robotics Team (GMRT)",
  location: "Yogyakarta, Indonesia",
  dates: dates-helper(start-date: "Oct 2019", end-date: "Feb 2022"),
)
- Designed the electronics of competition robots: schematic diagrams, PCB layout and hardware assembly
- Developed firmware in C++ on Arduino and STM32 boards and implemented PID control
- Worked with OpenCV for computer vision and ROS for robot software
- Took part twice in Kontes Robot Indonesia (KRI), the national robotics contest

== Personal Projects

- *SchoMans, School Management System (2026):* system architect, system designer and author (assisted by Claude) of an end-to-end school platform for 6 roles: real-time QR attendance (SignalR), grading, assignments, admissions, announcements, approval workflows, PDF report cards and AI features with human review (.NET 10, Clean Architecture, SQL Server, Keycloak, Hangfire, React 19, TypeScript). Unit, integration and Playwright end-to-end tests with test evidence for each phase; demo and documentation at #link("https://ridhwanhabib18.github.io/work/schomans/")[ridhwanhabib18.github.io/work/schomans]
- *Coffee Roasto, Coffee Roaster Monitoring and Control (2026):* author of the Windows app and Arduino firmware of my undergraduate thesis system, rewritten on .NET 10: monitors a drum coffee roaster and roasts automatically with a PID controller that follows an Excel reference profile (WPF, MVVM, ScottPlot, Arduino C++). 32 unit tests plus a firmware simulation whose 12 scenarios match traces of the original firmware; demo and documentation at #link("https://ridhwanhabib18.github.io/work/coffee-roasto/")[ridhwanhabib18.github.io/work/coffee-roasto]
- *LineWise, Manufacturing Operations and Quality Management System (2026):* system architect, system designer and author (assisted by Claude) of a plant platform for 7 roles: production and work orders, checklist inspections, defects, two-step approvals, KPI dashboards and an audit trail (Angular, Angular Material, RxJS, .NET 10, Clean Architecture, PostgreSQL, Keycloak, Docker). p95 under 500 ms on 100,000 output rows, 94.5% line coverage of Domain and Application, and a production Docker Compose package with a 20-check smoke test; demo and documentation at #link("https://ridhwanhabib18.github.io/work/linewise/")[ridhwanhabib18.github.io/work/linewise]
- *OrderMans, Order Management System for Cafés (2026):* system architect, system designer and author (assisted by Claude) of an order platform for 5 roles: offline-first point of sale, kitchen display and QR ordering (SignalR), QRIS payments (Midtrans sandbox), stock, reports and per-outlet roles (.NET 10, PostgreSQL, Keycloak, Hangfire, React 19 PWA). 589 API integration tests; documentation at #link("https://ridhwanhabib18.github.io/work/ordermans/")[ridhwanhabib18.github.io/work/ordermans]
- *FactoMans, Factory Machine Monitoring (2026):* system architect, system designer and author (assisted by Claude) of an IoT platform for 5 roles: MQTT ingestion from ESP32 or simulated machines, live status, OEE, alarms, downtime, tickets and shift reports (.NET 10, Clean Architecture, PostgreSQL with TimescaleDB, Mosquitto, SignalR, React 19). Load test of 200 machines at 100 messages per second (p95 243 ms); documentation at #link("https://ridhwanhabib18.github.io/work/factomans/")[ridhwanhabib18.github.io/work/factomans]

== Education

#edu(
  institution: "Universitas Gadjah Mada",
  location: "Yogyakarta, Indonesia",
  dates: dates-helper(start-date: "Aug 2018", end-date: "Oct 2022"),
  degree: "Bachelor of Engineering in Electrical Engineering, GPA 3.47 / 4.00"
)

== Skills

- *Programming & Backend:* C\#, Python, ASP.NET Core (MVC, Web API, Minimal API), ASP.NET MVC 5, .NET Framework, .NET 10, Entity Framework Core, Dapper, T-SQL, SQL Server, PostgreSQL, TimescaleDB, Npgsql, FluentValidation, OpenAPI, QuestPDF, ClosedXML, PdfPig, MailKit, Serilog, Seq
- *Frontend:* React, Angular, Angular Material, RxJS, TypeScript, JavaScript, Vite, React Router, TanStack Query, Zustand, Tailwind CSS, shadcn/ui, Recharts, PWA, Dexie (IndexedDB), react-i18next, oidc-client-ts, Axios, orval, Razor, HTML, CSS, Bootstrap, jQuery, AJAX
- *Cloud & Integration:* AWS (S3, EC2, RDS, ECS, Lambda, Bedrock, Textract), Keycloak (OIDC/JWT, PKCE), MinIO, SeaweedFS, Cloudflare R2, MQTT, Mosquitto, Midtrans, SignalR, Quartz.NET, Hangfire, Claude API, Ollama
- *Architecture & Delivery:* System design, N-layered Architecture, Clean Architecture, Vertical Slice Architecture, REST APIs, SDLC, Agile, Waterfall, Requirements Gathering, Business Case and ROI, PRDs, ADRs, UAT
- *DevOps & Quality:* Git, GitHub Actions (CI/CD), GitVersion, IIS, Docker, Docker Compose, Caddy, Linux, OpenTelemetry, Prometheus, Grafana, xUnit, Testcontainers, Vitest, Playwright, integration testing, code review
- *Desktop, Reporting & Automation:* WinForms, ClickOnce, WPF (MVVM, WPF-UI, CommunityToolkit.Mvvm), ScottPlot, ExcelDataReader, Telerik Reporting, SQL Server Reporting Services, Robotic Process Automation (RPA)
- *Additional Technologies:* Vue.js, PHP, Laravel, Arduino, ESP32, C/C++, embedded firmware, PID control, electronic design, schematic and PCB design, STM32, OpenCV, ROS, serial communication (USB, RS-232, RS-485), MAX6675

== Certifications

- AWS Certified Cloud Practitioner (CLF-C02), #link("https://www.credly.com/badges/bc1ed2db-21b9-462e-b08a-b3e727911062")[verify]
- AWS Certified AI Practitioner (AIF-C01), #link("https://www.credly.com/badges/995a969c-1ada-49e5-84de-53b483dca02f")[verify]
