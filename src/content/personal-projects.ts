import type { DiagramDef, L10n, Tag } from './types';

/**
 * Personal projects: built outside an employer, with code that stays private (the pages show the design, the pictures and the decisions). They are not case studies of the resume, so they do not go
 * through the resume guards (resume bullets, Actual/Target metrics); everything stated here must come from the project's own
 * README and documentation, and no link to a private repository may appear. A test checks the links, the images and that no employer material
 * or credentials appear. Each project has a card on the Projects page and its own page at /work/<slug>.
 */
export interface PersonalProject {
  slug: string;
  title: L10n;
  summary: L10n;
  /** Where the project stands: finished (all planned phases built and tested) or still being built. */
  state: 'done' | 'in-progress';
  /** A short note on the state, taken from the project's README (for example that it is not deployed yet). */
  status: L10n;
  role: L10n;
  year: string;
  /** A screenshot for the card on the Projects page, one of the project's own pictures in public/projects/<slug>/. */
  cover: { file: string; width: number; height: number; alt: L10n };
  tags: Tag[];
  /** The few technologies shown on the card. */
  cardStack: string[];
  overview: L10n<string[]>;
  roles: { name: L10n; needs: L10n }[];
  features: { id: string; title: L10n; note: L10n }[];
  aiFeatures: { id: string; title: L10n }[];
  architecture: {
    intro: L10n;
    diagrams: { title: L10n; def: DiagramDef }[];
    layers: { name: string; does: L10n; dependsOn: L10n }[];
  };
  qualityGoals: { goal: L10n; target: L10n; response: L10n }[];
  design: { title: L10n; body: L10n<string[]> }[];
  dataModules: string[];
  decisions: { id: string; title: L10n; summary: L10n; href?: string }[];
  /** The whole stack named in the project's documentation (PRD section 6), by layer. */
  stackGroups: { group: L10n; items: string[] }[];
  highlights: L10n<string[]>;
  docs: { label: L10n; href: string }[];
  phases: { n: number; scope: L10n; done: boolean; note?: L10n }[];
  /** Images copied from the project's repository into public/projects/<slug>/ (fictional demo data only). */
  gallery: { kind: 'flow' | 'shot'; file: string; width: number; height: number; caption: L10n }[];
  links: { label: L10n; href: string }[];
}


const DEMO_BY = 'Muhammad Ridhwan Habib Abdillah';

const containers: DiagramDef = {
  nodes: [
    { id: 'browser', label: 'Browser: React SPA (PWA)', col: 0, row: 1, kind: 'client' },
    { id: 'proxy', label: 'Caddy reverse proxy (HTTPS)', col: 1, row: 1, kind: 'service' },
    { id: 'web', label: 'web: React build (static)', col: 2, row: 0, kind: 'service' },
    { id: 'api', label: 'api: ASP.NET Core .NET 10', col: 2, row: 1, kind: 'service' },
    { id: 'kc', label: 'Keycloak (OIDC + PKCE)', col: 2, row: 2, kind: 'service' },
    { id: 'sql', label: 'SQL Server 2022 Express', col: 3, row: 1, kind: 'data' },
    { id: 'r2', label: 'Cloudflare R2 (S3 files)', col: 3, row: 0, kind: 'external' },
    { id: 'claude', label: 'Claude API', col: 3, row: 2, kind: 'external' },
    { id: 'mail', label: 'Email (SMTP)', col: 3, row: 3, kind: 'external' },
  ],
  edges: [
    { from: 'browser', to: 'proxy' },
    { from: 'proxy', to: 'web' },
    { from: 'proxy', to: 'api' },
    { from: 'proxy', to: 'kc' },
    { from: 'api', to: 'sql' },
    { from: 'api', to: 'kc', label: 'keys, user sync' },
    { from: 'api', to: 'r2' },
    { from: 'api', to: 'claude' },
    { from: 'api', to: 'mail' },
  ],
};

const layers: DiagramDef = {
  nodes: [
    { id: 'api', label: 'Api', col: 0, row: 1, kind: 'client' },
    { id: 'infra', label: 'Infrastructure', col: 2, row: 0, kind: 'external' },
    { id: 'app', label: 'Application', col: 2, row: 2, kind: 'service' },
    { id: 'domain', label: 'Domain', col: 3, row: 2, kind: 'data' },
  ],
  edges: [
    { from: 'api', to: 'infra', label: 'DI wiring' },
    { from: 'api', to: 'app', label: 'injects handlers' },
    { from: 'infra', to: 'app', label: 'implements interfaces' },
    { from: 'app', to: 'domain' },
  ],
};

export const personalProjects: PersonalProject[] = [
  {
    slug: 'schomans',
    title: { en: 'SchoMans: School Management System', id: 'SchoMans: Sistem Manajemen Sekolah' },
    summary: {
      en: 'Attendance, grading, assignments, admissions, announcements, administrative approvals and AI assistance in one platform for teachers, students, parents and school staff.',
      id: 'Absensi, penilaian, tugas, penerimaan siswa baru, pengumuman, persetujuan administrasi, dan bantuan AI dalam satu platform untuk guru, siswa, orang tua, dan staf sekolah.',
    },
    state: 'done',
    status: {
      en: 'All eight phases are built and tested. The deployment files are ready; a hosted demo is not deployed yet.',
      id: 'Kedelapan fase sudah dibangun dan diuji. Berkas deployment sudah siap; demo yang di-host belum di-deploy.',
    },
    role: { en: 'System Architect, System Design and Author, assisted by Claude', id: 'System Architect, System Design, dan Penulis, dibantu Claude' },
    year: '2026',
    cover: { file: 'screenshots/teacher/attendance-desktop.png', width: 1440, height: 900, alt: { en: 'SchoMans attendance for a teacher', id: 'Absensi guru di SchoMans' } },
    tags: ['aspnet', 'react', 'realtime', 'data'],
    cardStack: ['.NET 10', 'ASP.NET Core Web API', 'SQL Server 2022', 'Keycloak', 'SignalR', 'React 19', 'TypeScript'],
    overview: {
      en: [
        'School processes are often still manual and scattered across paper, spreadsheets and chat groups, so information arrives late and attendance, grades and approvals are hard to compile.',
        'SchoMans brings them into one platform for six roles (principal, teacher, student, parent, admin staff and applicant), plus a public site for guests. It is designed for a single school of up to 1,500 students and 100 teachers, run by one developer on one server, with boundaries clean enough to split later.',
      ],
      id: [
        'Proses sekolah sering masih manual dan tersebar di kertas, spreadsheet, dan grup obrolan, sehingga informasi terlambat dan absensi, nilai, serta persetujuan sulit direkap.',
        'SchoMans menyatukannya dalam satu platform untuk enam peran (kepala sekolah, guru, siswa, orang tua, staf administrasi, dan calon siswa), ditambah situs publik untuk tamu. Dirancang untuk satu sekolah hingga 1.500 siswa dan 100 guru, dijalankan satu developer di satu server, dengan batas yang cukup bersih untuk dipisah nanti.',
      ],
    },
    roles: [
      { name: { en: 'Principal', id: 'Kepala sekolah' }, needs: { en: 'Approvals, school-wide attendance and grade monitoring', id: 'Persetujuan, pemantauan absensi dan nilai seluruh sekolah' } },
      { name: { en: 'Teacher', id: 'Guru' }, needs: { en: 'Enter grades, give assignments, class attendance, request leave', id: 'Mengisi nilai, memberi tugas, absensi kelas, mengajukan izin' } },
      { name: { en: 'Student', id: 'Siswa' }, needs: { en: 'View and submit assignments, scan the attendance QR, view grades', id: 'Melihat dan mengumpulkan tugas, memindai QR absensi, melihat nilai' } },
      { name: { en: 'Parent', id: 'Orang tua' }, needs: { en: "Follow their child's grades, attendance and announcements", id: 'Mengikuti nilai, absensi, dan pengumuman anak' } },
      { name: { en: 'Admin staff', id: 'Staf administrasi' }, needs: { en: 'Manage master data, admissions, letters and user accounts', id: 'Mengelola data induk, penerimaan siswa, surat, dan akun pengguna' } },
      { name: { en: 'Applicant', id: 'Calon siswa' }, needs: { en: 'Fill in the admission form, upload documents, track the selection status', id: 'Mengisi formulir penerimaan, mengunggah dokumen, melacak status seleksi' } },
      { name: { en: 'Guest', id: 'Tamu' }, needs: { en: 'Read news and admission information, use the chatbot, start registration', id: 'Membaca berita dan info penerimaan, memakai chatbot, memulai pendaftaran' } },
    ],
    features: [
      { id: 'F-01', title: { en: 'Master data', id: 'Data induk' }, note: { en: 'Students, teachers, classrooms, subjects and academic years, with Excel import.', id: 'Siswa, guru, kelas, mata pelajaran, dan tahun ajaran, dengan impor Excel.' } },
      { id: 'F-02', title: { en: 'Authentication and permissions', id: 'Autentikasi dan hak akses' }, note: { en: 'Role-based access for 6 roles with Keycloak.', id: 'Akses berbasis peran untuk 6 peran dengan Keycloak.' } },
      { id: 'F-03', title: { en: 'QR attendance', id: 'Absensi QR' }, note: { en: 'A rotating QR code, a check against proxy check-in, and live updates for the teacher.', id: 'Kode QR yang berganti, pemeriksaan terhadap absen titipan, dan pembaruan langsung untuk guru.' } },
      { id: 'F-04', title: { en: 'Assignments', id: 'Tugas' }, note: { en: 'A basic learning system with file upload and due dates.', id: 'Sistem belajar dasar dengan unggah berkas dan tenggat.' } },
      { id: 'F-05', title: { en: 'Grading and report cards', id: 'Penilaian dan rapor' }, note: { en: 'Grade book and PDF report cards.', id: 'Buku nilai dan rapor PDF.' } },
      { id: 'F-06', title: { en: 'News and announcements', id: 'Berita dan pengumuman' }, note: { en: 'Delivered in real time to the intended roles.', id: 'Dikirim secara real-time ke peran yang dituju.' } },
      { id: 'F-07', title: { en: 'Online admissions', id: 'Penerimaan siswa online' }, note: { en: 'A multi-step workflow for applicants, with documents and status.', id: 'Alur bertahap untuk calon siswa, dengan dokumen dan status.' } },
      { id: 'F-08', title: { en: 'Administration and approvals', id: 'Administrasi dan persetujuan' }, note: { en: 'Multi-level approvals, for example a leave request from a parent.', id: 'Persetujuan bertingkat, misalnya permohonan izin dari orang tua.' } },
      { id: 'F-09', title: { en: 'Analytics dashboard', id: 'Dashboard analitik' }, note: { en: 'Charts per role.', id: 'Grafik untuk setiap peran.' } },
      { id: 'F-10', title: { en: 'AI features', id: 'Fitur AI' }, note: { en: 'Eight features, with a person reviewing before they take effect (see below).', id: 'Delapan fitur, dengan peninjauan manusia sebelum berlaku (lihat di bawah).' } },
      { id: 'F-11', title: { en: 'Audit log and notifications', id: 'Log audit dan notifikasi' }, note: { en: 'An audit trail for grade, attendance and approval changes, and email notifications.', id: 'Jejak audit untuk perubahan nilai, absensi, dan persetujuan, serta notifikasi email.' } },
    ],
    aiFeatures: [
      { id: 'AI-01', title: { en: 'Progress summary for parents', id: 'Ringkasan perkembangan untuk orang tua' } },
      { id: 'AI-02', title: { en: 'Report-card achievement descriptions', id: 'Deskripsi capaian di rapor' } },
      { id: 'AI-03', title: { en: 'Admission document extraction', id: 'Ekstraksi dokumen penerimaan' } },
      { id: 'AI-04', title: { en: 'Principal assistant', id: 'Asisten kepala sekolah' } },
      { id: 'AI-05', title: { en: 'Rubric-based essay feedback', id: 'Umpan balik esai berbasis rubrik' } },
      { id: 'AI-06', title: { en: 'Question generator from materials', id: 'Pembuat soal dari materi' } },
      { id: 'AI-08', title: { en: 'School and admissions chatbot', id: 'Chatbot sekolah dan penerimaan' } },
      { id: 'AI-09', title: { en: 'Announcement and letter drafts', id: 'Draf pengumuman dan surat' } },
    ],
    architecture: {
      intro: {
        en: 'A monolith with Clean Architecture and vertical slices. One deployable API keeps operations simple for a single developer, while a folder per feature and interfaces for every external service keep the features apart. The whole stack runs from one Docker Compose file behind a reverse proxy.',
        id: 'Monolit dengan Clean Architecture dan vertical slice. Satu API yang di-deploy menjaga operasional tetap sederhana untuk satu developer, sementara satu folder per fitur dan antarmuka untuk setiap layanan eksternal menjaga fitur tetap terpisah. Seluruh stack berjalan dari satu berkas Docker Compose di belakang reverse proxy.',
      },
      diagrams: [
        { title: { en: 'Containers and deployment', id: 'Kontainer dan deployment' }, def: containers },
        { title: { en: 'Application layers (dependencies point inward)', id: 'Lapisan aplikasi (dependensi mengarah ke dalam)' }, def: layers },
      ],
      layers: [
        { name: 'Domain', does: { en: 'Entities, value objects, status transitions and business rules.', id: 'Entitas, value object, transisi status, dan aturan bisnis.' }, dependsOn: { en: 'Nothing', id: 'Tidak ada' } },
        { name: 'Application', does: { en: 'One folder per use case (command or query, handler, validator), interfaces for external services, a result type.', id: 'Satu folder per use case (command atau query, handler, validator), antarmuka untuk layanan eksternal, tipe hasil.' }, dependsOn: { en: 'Domain', id: 'Domain' } },
        { name: 'Infrastructure', does: { en: 'EF Core, S3, Claude, QuestPDF, ClosedXML, Hangfire jobs, Keycloak user sync.', id: 'EF Core, S3, Claude, QuestPDF, ClosedXML, job Hangfire, sinkronisasi pengguna Keycloak.' }, dependsOn: { en: 'Application, Domain', id: 'Application, Domain' } },
        { name: 'Api', does: { en: 'Minimal API endpoints, SignalR hubs, authentication, middleware.', id: 'Endpoint Minimal API, hub SignalR, autentikasi, middleware.' }, dependsOn: { en: 'Application, Infrastructure (dependency injection wiring only)', id: 'Application, Infrastructure (hanya pengaitan dependency injection)' } },
      ],
    },
    qualityGoals: [
      { goal: { en: 'Responsiveness', id: 'Responsivitas' }, target: { en: 'A QR scan is recorded in under 3 s; announcements arrive in under 5 s', id: 'Pemindaian QR tercatat kurang dari 3 detik; pengumuman tiba kurang dari 5 detik' }, response: { en: 'SignalR push, indexed lookups, idempotent scan writes', id: 'Push SignalR, pencarian terindeks, penulisan pemindaian yang idempoten' } },
      { goal: { en: 'Security and privacy', id: 'Keamanan dan privasi' }, target: { en: "Children's data is visible only to authorized roles", id: 'Data anak hanya terlihat oleh peran yang berwenang' }, response: { en: 'Keycloak OIDC, a policy per endpoint, ownership checks in the Application layer, a private S3 bucket', id: 'OIDC Keycloak, kebijakan per endpoint, pemeriksaan kepemilikan di lapisan Application, bucket S3 privat' } },
      { goal: { en: 'Testability', id: 'Kemudahan pengujian' }, target: { en: 'Coverage of at least 70%, integration tests for every endpoint', id: 'Cakupan minimal 70%, tes integrasi untuk setiap endpoint' }, response: { en: 'Clean Architecture, external services behind interfaces, Testcontainers', id: 'Clean Architecture, layanan eksternal di balik antarmuka, Testcontainers' } },
      { goal: { en: 'Operability', id: 'Kemudahan operasional' }, target: { en: 'One-command local setup and deploy', id: 'Setup lokal dan deploy dengan satu perintah' }, response: { en: 'Docker Compose, a Keycloak realm export, seeded demo data, health checks', id: 'Docker Compose, ekspor realm Keycloak, data demo awal, health check' } },
      { goal: { en: 'Cost', id: 'Biaya' }, target: { en: 'Free software; only hosting and the Claude API are paid', id: 'Perangkat lunak gratis; hanya hosting dan Claude API yang berbayar' }, response: { en: 'An open-source stack, AI budget caps, a mock AI mode', id: 'Stack open-source, batas anggaran AI, mode AI tiruan' } },
      { goal: { en: 'Evolvability', id: 'Kemudahan berkembang' }, target: { en: 'Add features or locales without rewiring', id: 'Menambah fitur atau bahasa tanpa merombak' }, response: { en: 'Vertical slices, i18n, a multi-tenant-ready schema', id: 'Vertical slice, i18n, skema yang siap multi-tenant' } },
    ],
    design: [
      {
        title: { en: 'Security and authorization', id: 'Keamanan dan otorisasi' },
        body: {
          en: [
            'Sign-in is OIDC Authorization Code with PKCE against Keycloak. The single-page app keeps tokens in memory and the API validates JWT bearer tokens.',
            'Authorization has two layers: a role policy on every endpoint, then a data-ownership check in the Application layer (for example, a parent sees only their own child).',
            'Other controls: rate limiting on login, the public chatbot and uploads; file type and size validation before an upload URL is issued; HTTPS only behind the reverse proxy; secrets in environment variables, never in the repository; an audit log for grade, attendance and approval changes.',
          ],
          id: [
            'Masuk memakai OIDC Authorization Code dengan PKCE terhadap Keycloak. Aplikasi satu halaman menyimpan token di memori dan API memvalidasi token JWT bearer.',
            'Otorisasi punya dua lapis: kebijakan peran di setiap endpoint, lalu pemeriksaan kepemilikan data di lapisan Application (misalnya orang tua hanya melihat anaknya sendiri).',
            'Kontrol lain: pembatasan laju pada login, chatbot publik, dan unggahan; validasi tipe dan ukuran berkas sebelum URL unggah diberikan; HTTPS saja di belakang reverse proxy; rahasia di variabel lingkungan, tidak pernah di repositori; log audit untuk perubahan nilai, absensi, dan persetujuan.',
          ],
        },
      },
      {
        title: { en: 'Real-time events and background jobs', id: 'Event real-time dan job latar belakang' },
        body: {
          en: [
            'Two SignalR hubs, signed in with the same JWT. AttendanceHub sends QrRotated, SessionClosed and StudentCheckedIn; NotificationHub sends NotificationCreated.',
            'Hangfire runs the recurring jobs with SQL Server storage: rotate the attendance QR every minute, close forgotten attendance sessions every 15 minutes, publish admission results every 5 minutes, send queued emails every minute, draft parent progress summaries at the start of each month, and send assignment due reminders every morning.',
          ],
          id: [
            'Dua hub SignalR, dengan JWT yang sama. AttendanceHub mengirim QrRotated, SessionClosed, dan StudentCheckedIn; NotificationHub mengirim NotificationCreated.',
            'Hangfire menjalankan job berulang dengan penyimpanan SQL Server: mengganti QR absensi tiap menit, menutup sesi absensi yang terlupa tiap 15 menit, mengumumkan hasil penerimaan tiap 5 menit, mengirim email antrean tiap menit, menyusun draf ringkasan perkembangan orang tua di awal setiap bulan, dan mengirim pengingat tenggat tugas tiap pagi.',
          ],
        },
      },
      {
        title: { en: 'File storage', id: 'Penyimpanan berkas' },
        body: {
          en: [
            'Files use the S3 API: SeaweedFS locally, Cloudflare R2 for a hosted demo. There are two buckets, a private one for student files and a public one for news images.',
            'The private bucket is never public. Downloads use presigned URLs that expire in five minutes and are created only after the backend checks permissions. Large uploads go straight from the browser to S3 with a presigned URL, so the API does not carry file traffic. The database stores object keys, not URLs.',
          ],
          id: [
            'Berkas memakai S3 API: SeaweedFS secara lokal, Cloudflare R2 untuk demo yang di-host. Ada dua bucket, satu privat untuk berkas siswa dan satu publik untuk gambar berita.',
            'Bucket privat tidak pernah publik. Unduhan memakai presigned URL yang kedaluwarsa dalam lima menit dan dibuat hanya setelah backend memeriksa izin. Unggahan besar langsung dari browser ke S3 dengan presigned URL, sehingga API tidak membawa lalu lintas berkas. Database menyimpan kunci objek, bukan URL.',
          ],
        },
      },
    ],
    dataModules: ['Admissions', 'AI', 'Approvals', 'Assignments', 'Attendance', 'Audit', 'Communication', 'Grading', 'Students'],
    decisions: [
      {
        id: 'ADR-001',
        title: { en: 'No mediator pattern', id: 'Tanpa pola mediator' },
        summary: { en: 'Endpoints call handlers directly through dependency injection. No CQRS library, because it adds a layer without a need and MediatR became commercially licensed.', id: 'Endpoint memanggil handler langsung lewat dependency injection. Tanpa pustaka CQRS, karena menambah lapisan tanpa kebutuhan dan MediatR kini berlisensi komersial.' },
      },
      {
        id: 'ADR-002',
        title: { en: 'Minimal API instead of controllers', id: 'Minimal API, bukan controller' },
        summary: { en: 'One endpoint file per feature, which fits the per-feature layout and the direct handler calls.', id: 'Satu berkas endpoint per fitur, sesuai tata letak per fitur dan pemanggilan handler langsung.' },
      },
      {
        id: 'ADR-003',
        title: { en: 'Changing a role through the Keycloak Admin API', id: 'Mengubah peran lewat Admin API Keycloak' },
        summary: { en: 'When an applicant is enrolled, the API changes the realm role in Keycloak first, so the next login does not undo it, behind an identity provisioning interface.', id: 'Saat calon siswa didaftarkan, API mengubah peran realm di Keycloak lebih dulu agar login berikutnya tidak membatalkannya, di balik antarmuka identity provisioning.' },
      },
      {
        id: 'ADR-004',
        title: { en: 'AI providers behind one interface, mock by default', id: 'Penyedia AI di balik satu antarmuka, tiruan secara bawaan' },
        summary: { en: 'The Application layer knows one AI interface; the provider is chosen by configuration. The mock is the default, so demos and tests cost nothing and as little school data as possible leaves the machine.', id: 'Lapisan Application hanya mengenal satu antarmuka AI; penyedianya dipilih lewat konfigurasi. Tiruan adalah bawaan, sehingga demo dan tes tidak berbiaya dan data sekolah sesedikit mungkin keluar dari mesin.' },
      },
      {
        id: 'ADR-005',
        title: { en: 'One VPS behind Caddy, and documents generated from the code', id: 'Satu VPS di belakang Caddy, dan dokumen dihasilkan dari kode' },
        summary: { en: 'Caddy ends TLS for the app and for Keycloak on separate addresses. The API reference, authorization matrix, jobs and real-time events, and the ERD are generated from the code and checked, so they cannot silently fall behind.', id: 'Caddy mengakhiri TLS untuk aplikasi dan Keycloak di alamat terpisah. Referensi API, matriks otorisasi, job dan event real-time, serta ERD dihasilkan dari kode dan diperiksa, sehingga tidak bisa diam-diam tertinggal.' },
      },
    ],
    stackGroups: [
      { group: { en: 'Backend', id: 'Backend' }, items: ['.NET 10', 'ASP.NET Core Web API', 'Clean Architecture', 'Entity Framework Core 10', 'FluentValidation', 'OpenAPI', 'Serilog', 'Seq'] },
      { group: { en: 'Data and files', id: 'Data dan berkas' }, items: ['SQL Server 2022', 'S3 API (AWSSDK.S3)', 'SeaweedFS', 'Cloudflare R2', 'QuestPDF', 'ClosedXML', 'PdfPig'] },
      { group: { en: 'Identity, real time and jobs', id: 'Identitas, real-time, dan job' }, items: ['Keycloak', 'OIDC with PKCE', 'JWT Bearer', 'SignalR', 'Hangfire'] },
      { group: { en: 'Frontend', id: 'Frontend' }, items: ['React 19', 'TypeScript', 'Vite', 'React Router', 'TanStack Query', 'Zustand', 'react-i18next', 'oidc-client-ts', 'Tailwind CSS', 'shadcn/ui', 'Recharts', 'Axios', 'orval'] },
      { group: { en: 'Testing', id: 'Pengujian' }, items: ['xUnit', 'Testcontainers', 'Vitest', 'Playwright'] },
      { group: { en: 'Delivery', id: 'Pengiriman' }, items: ['Docker Compose', 'Caddy', 'GitHub Actions'] },
      { group: { en: 'AI', id: 'AI' }, items: ['Claude API', 'Ollama'] },
    ],
    highlights: {
      en: [
        'Role-based access for 6 roles with Keycloak (OIDC with PKCE).',
        'Real-time QR attendance with SignalR.',
        'PDF report cards and letters, and analytics dashboards.',
        'AI features that a person reviews before they take effect (Claude API).',
        'Documentation kept with the code: PRD, system design and architecture decision records, plus an API reference, an authorization matrix and an ERD generated from the code and checked for being out of date.',
        'Unit, integration (SQL Server and S3 storage started with Testcontainers) and Playwright end-to-end tests, with test evidence kept for each phase.',
      ],
      id: [
        'Akses berbasis peran untuk 6 peran dengan Keycloak (OIDC dengan PKCE).',
        'Absensi QR real-time dengan SignalR.',
        'Rapor dan surat dalam PDF, serta dashboard analitik.',
        'Fitur AI yang ditinjau manusia sebelum berlaku (Claude API).',
        'Dokumentasi yang disimpan bersama kode: PRD, desain sistem, dan catatan keputusan arsitektur, ditambah referensi API, matriks otorisasi, dan ERD yang dihasilkan dari kode dan diperiksa apakah sudah usang.',
        'Tes unit, integrasi (SQL Server dan penyimpanan S3 dijalankan dengan Testcontainers), dan end-to-end Playwright, dengan bukti pengujian untuk setiap fase.',
      ],
    },
    docs: [],
    phases: [
      { n: 1, scope: { en: 'Foundation: solution, Docker Compose, authentication and roles, i18n, demo data', id: 'Fondasi: solusi, Docker Compose, autentikasi dan peran, i18n, data demo' }, done: true },
      { n: 2, scope: { en: 'Core data: master data, announcements', id: 'Data inti: data induk, pengumuman' }, done: true },
      { n: 3, scope: { en: 'Classroom: QR attendance, assignments', id: 'Kelas: absensi QR, tugas' }, done: true },
      { n: 4, scope: { en: 'Academics: grades, PDF report cards, dashboards', id: 'Akademik: nilai, rapor PDF, dashboard' }, done: true },
      { n: 5, scope: { en: 'School: admissions, approvals, public landing page', id: 'Sekolah: penerimaan, persetujuan, halaman publik' }, done: true },
      { n: 6, scope: { en: 'Core AI and extras: AI-01 to AI-04, audit log, email, PWA', id: 'AI inti dan tambahan: AI-01 sampai AI-04, log audit, email, PWA' }, done: true },
      { n: 7, scope: { en: 'Advanced AI: essay feedback, question generator, chatbot, drafts, question bank', id: 'AI lanjutan: umpan balik esai, pembuat soal, chatbot, draf, bank soal' }, done: true },
      {
        n: 8,
        scope: { en: 'Portfolio release: deployment files, screenshot and GIF gallery, regenerated documents', id: 'Rilis portofolio: berkas deployment, galeri tangkapan layar dan GIF, dokumen yang dibuat ulang' },
        done: true,
        note: { en: 'The deployment files are ready and tested on a development machine; nothing is deployed yet.', id: 'Berkas deployment sudah siap dan diuji di mesin development; belum ada yang di-deploy.' },
      },
    ],
    gallery: [
      { kind: 'flow', file: 'flows/qr-attendance.gif', width: 960, height: 600, caption: { en: 'QR attendance: the teacher shows the code, the student checks in, the teacher sees it live', id: 'Absensi QR: guru menampilkan kode, siswa melakukan check-in, guru melihatnya langsung' } },
      { kind: 'flow', file: 'flows/assignments.gif', width: 960, height: 600, caption: { en: 'Assignments: given, handed in, scored, followed by the student and the parent', id: 'Tugas: diberikan, dikumpulkan, dinilai, diikuti oleh siswa dan orang tua' } },
      { kind: 'flow', file: 'flows/approvals.gif', width: 960, height: 600, caption: { en: 'Approvals: a parent asks for a leave, the teacher and the principal decide', id: 'Persetujuan: orang tua mengajukan izin, guru dan kepala sekolah memutuskan' } },
      { kind: 'flow', file: 'flows/admissions.gif', width: 960, height: 600, caption: { en: 'Admissions: the applicant and the staff', id: 'Penerimaan: calon siswa dan staf' } },
      { kind: 'flow', file: 'flows/ai-features.gif', width: 960, height: 600, caption: { en: 'AI features: assistant, draft in the editor, question bank, school chatbot', id: 'Fitur AI: asisten, draf di editor, bank soal, chatbot sekolah' } },
      { kind: 'shot', file: 'screenshots/guest/home-desktop.png', width: 1440, height: 1718, caption: { en: 'Guest: landing page with the school chatbot', id: 'Tamu: halaman utama dengan chatbot sekolah' } },
      { kind: 'shot', file: 'screenshots/principal/dashboard-desktop.png', width: 1440, height: 900, caption: { en: 'Principal: dashboard', id: 'Kepala sekolah: dashboard' } },
      { kind: 'shot', file: 'screenshots/principal/requests-inbox-desktop.png', width: 1440, height: 900, caption: { en: 'Principal: approvals inbox', id: 'Kepala sekolah: kotak masuk persetujuan' } },
      { kind: 'shot', file: 'screenshots/admin-staff/manage-letters-desktop.png', width: 1440, height: 1187, caption: { en: 'Admin staff: general letters with letterhead, number and signature', id: 'Staf administrasi: surat umum dengan kop, nomor, dan tanda tangan' } },
      { kind: 'shot', file: 'screenshots/teacher/attendance-desktop.png', width: 1440, height: 900, caption: { en: "Teacher: today's lessons and QR attendance", id: 'Guru: pelajaran hari ini dan absensi QR' } },
      { kind: 'shot', file: 'screenshots/teacher/grading-desktop.png', width: 1440, height: 900, caption: { en: 'Teacher: grade book', id: 'Guru: buku nilai' } },
      { kind: 'shot', file: 'screenshots/student/dashboard-desktop.png', width: 1440, height: 900, caption: { en: 'Student: dashboard', id: 'Siswa: dashboard' } },
      { kind: 'shot', file: 'screenshots/parent/dashboard-desktop.png', width: 1440, height: 900, caption: { en: 'Parent: dashboard with both children', id: 'Orang tua: dashboard dengan kedua anak' } },
      { kind: 'shot', file: 'screenshots/applicant/admissions-desktop.png', width: 1440, height: 900, caption: { en: 'Applicant: application with documents and status', id: 'Calon siswa: pendaftaran dengan dokumen dan status' } },
      { kind: 'shot', file: 'screenshots/teacher/dashboard-mobile.png', width: 390, height: 844, caption: { en: 'Teacher: dashboard on a phone', id: 'Guru: dashboard di ponsel' } },
    ],
    links: [],
  },
  {
    slug: 'coffee-roasto',
    title: { en: 'Coffee Roasto: Coffee Roaster Monitoring and Control', id: 'Coffee Roasto: Pemantauan dan Kendali Mesin Sangrai Kopi' },
    summary: {
      en: 'A Windows app and Arduino firmware that monitor a drum coffee roaster and roast automatically by following a reference temperature profile with a PID controller. It started as my undergraduate thesis and is shown here in its v2.0 rewrite on .NET 10.',
      id: 'Aplikasi Windows dan firmware Arduino yang memantau mesin sangrai kopi drum dan menyangrai otomatis dengan mengikuti profil suhu acuan memakai pengendali PID. Berawal dari skripsi saya dan ditampilkan di sini dalam versi 2.0 yang ditulis ulang di .NET 10.',
    },
    state: 'done',
    status: {
      en: 'Version 2.0 is built and tested without a roaster (32 unit tests and a firmware simulation). Its first real roast still needs the burner-disconnected checklist; the original version is the thesis system.',
      id: 'Versi 2.0 sudah dibangun dan diuji tanpa mesin sangrai (32 tes unit dan simulasi firmware). Sangrai nyata pertamanya masih membutuhkan daftar periksa dengan pembakar dilepas; versi aslinya adalah sistem skripsi.',
    },
    role: { en: 'Author of the thesis system (v1.0) and of the v2.0 rewrite', id: 'Penulis sistem skripsi (v1.0) dan penulisan ulang v2.0' },
    year: '2026',
    cover: { file: 'screenshots/04-pid-running-15min.png', width: 2040, height: 1290, alt: { en: 'Coffee Roasto during a roast', id: 'Coffee Roasto saat roasting' } },
    tags: ['embedded', 'desktop'],
    cardStack: ['.NET 10', 'WPF', 'WPF-UI', 'ScottPlot', 'Arduino', 'PID control'],
    overview: {
      en: [
        'Roasting by hand depends on the operator’s eye and timing, the temperature is not recorded, and two roasts of the same beans rarely match. The roaster needs temperature measurement, repeatable control and a record of every run.',
        'Coffee Roasto has two programs joined by one USB serial cable. An Arduino reads two thermocouples and drives the burner, drum motor, blower, cooler and gas valve, and runs the PID loop. The Windows app shows the temperatures live, records them, and sends the reference profile. Version 1.0 was a Windows Forms app on .NET Framework; version 2.0 is a new Fluent-style app on .NET 10 with the logic moved out of the window so it can be tested.',
      ],
      id: [
        'Menyangrai manual bergantung pada mata dan ketepatan waktu operator, suhu tidak tercatat, dan dua sangrai dari biji yang sama jarang hasilnya sama. Mesin membutuhkan pengukuran suhu, kendali yang dapat diulang, dan catatan setiap proses.',
        'Coffee Roasto terdiri dari dua program yang dihubungkan satu kabel serial USB. Arduino membaca dua termokopel, menggerakkan pembakar, motor drum, blower, pendingin, dan katup gas, serta menjalankan loop PID. Aplikasi Windows menampilkan suhu secara langsung, merekamnya, dan mengirim profil acuan. Versi 1.0 adalah aplikasi Windows Forms di .NET Framework; versi 2.0 adalah aplikasi baru bergaya Fluent di .NET 10 dengan logika dipindah keluar dari jendela agar dapat diuji.',
      ],
    },
    roles: [
      { name: { en: 'Operator', id: 'Operator' }, needs: { en: 'Connects, controls every output by hand, loads a profile, records a roast and exports it. There is no login.', id: 'Menyambung, mengendalikan setiap keluaran secara manual, memuat profil, merekam sangrai, dan mengekspornya. Tidak ada login.' } },
    ],
    features: [
      { id: 'FR-1', title: { en: 'Connection', id: 'Koneksi' }, note: { en: 'Pick a COM port and connect; every control stays disabled until the port is open.', id: 'Pilih port COM dan sambungkan; semua kontrol nonaktif sampai port terbuka.' } },
      { id: 'FR-4', title: { en: 'Live monitoring', id: 'Pemantauan langsung' }, note: { en: 'A chart of bean, drum and reference temperature, plus the bean minus reference difference and the rate of rise in °C per minute.', id: 'Grafik suhu biji, drum, dan acuan, ditambah selisih biji terhadap acuan dan laju kenaikan dalam °C per menit.' } },
      { id: 'FR-6', title: { en: 'Manual control', id: 'Kendali manual' }, note: { en: 'Burner, drum motor, blower, cooler and gas valve, each with a lamp that shows its state.', id: 'Pembakar, motor drum, blower, pendingin, dan katup gas, masing-masing dengan lampu penanda status.' } },
      { id: 'FR-8', title: { en: 'Heating mode', id: 'Mode pemanasan' }, note: { en: 'Pre-heats the drum to 150 °C for 10 minutes.', id: 'Memanaskan drum hingga 150 °C selama 10 menit.' } },
      { id: 'FR-9', title: { en: 'Automatic roasting', id: 'Sangrai otomatis' }, note: { en: 'Follows a reference profile loaded from an Excel file, with a safety stop at 250 °C and a toast when the roast is finished.', id: 'Mengikuti profil acuan dari berkas Excel, dengan henti pengaman pada 250 °C dan notifikasi saat sangrai selesai.' } },
      { id: 'FR-14', title: { en: 'Recording and export', id: 'Perekaman dan ekspor' }, note: { en: 'Record a session and export it to .xlsx; Excel does not have to be installed.', id: 'Rekam sesi dan ekspor ke .xlsx; Excel tidak perlu terpasang.' } },
      { id: 'FR-16', title: { en: 'Status lamps and themes', id: 'Lampu status dan tema' }, note: { en: 'Lamps for every output and mode, and a light and dark theme that the chart follows.', id: 'Lampu untuk setiap keluaran dan mode, serta tema terang dan gelap yang diikuti grafik.' } },
    ],
    aiFeatures: [],
    architecture: {
      intro: {
        en: 'A supervisory GUI plus an embedded controller. The Arduino firmware owns the real-time control loop and the safety rules; the Windows app supervises, plots and records. The app is a screenless Core library, a view model and a thin WPF window, so the logic can be tested without a window.',
        id: 'GUI pengawas ditambah pengendali tertanam. Firmware Arduino memegang loop kendali real-time dan aturan keselamatan; aplikasi Windows mengawasi, menggambar grafik, dan merekam. Aplikasi terdiri dari pustaka Core tanpa layar, view model, dan jendela WPF yang tipis, sehingga logikanya dapat diuji tanpa jendela.',
      },
      diagrams: [
        {
          title: { en: 'System context', id: 'Konteks sistem' },
          def: {
            nodes: [
              { id: 'operator', label: 'Operator', col: 0, row: 1, kind: 'client' },
              { id: 'profile', label: 'Excel profile (in)', col: 1, row: 0, kind: 'data' },
              { id: 'gui', label: 'Coffee Roasto v2.0: WPF app on .NET 10', col: 1, row: 1, kind: 'service' },
              { id: 'export', label: 'Excel export (out)', col: 1, row: 2, kind: 'data' },
              { id: 'fw', label: 'Arduino firmware: sensors, PID, relays', col: 2, row: 1, kind: 'service' },
              { id: 'roaster', label: 'Roaster: burner, drum, blower, cooler, gas valve', col: 3, row: 1, kind: 'external' },
            ],
            edges: [
              { from: 'operator', to: 'gui' },
              { from: 'profile', to: 'gui', label: 'reference temperatures' },
              { from: 'gui', to: 'export', label: '.xlsx' },
              { from: 'gui', to: 'fw', label: 'USB serial, 9600 baud' },
              { from: 'fw', to: 'roaster' },
            ],
          },
        },
        {
          title: { en: 'Application layers (dependencies point one way)', id: 'Lapisan aplikasi (dependensi satu arah)' },
          def: {
            nodes: [
              { id: 'window', label: 'MainWindow (WPF)', col: 0, row: 1, kind: 'client' },
              { id: 'vm', label: 'MainViewModel', col: 1, row: 1, kind: 'service' },
              { id: 'core', label: 'CoffeeRoasto.Core', col: 2, row: 1, kind: 'data' },
              { id: 'fw', label: 'Arduino firmware', col: 3, row: 1, kind: 'external' },
            ],
            edges: [
              { from: 'window', to: 'vm', label: 'binds' },
              { from: 'vm', to: 'core' },
              { from: 'core', to: 'fw', label: 'serial' },
            ],
          },
        },
      ],
      layers: [
        { name: 'CoffeeRoasto.Core', does: { en: 'The logic without a screen: serial link, frame parser, profile reader and transmitter, recording and Excel export.', id: 'Logika tanpa layar: koneksi serial, parser frame, pembaca dan pengirim profil, perekaman, dan ekspor Excel.' }, dependsOn: { en: 'Nothing (no WPF reference)', id: 'Tidak ada (tanpa referensi WPF)' } },
        { name: 'MainViewModel', does: { en: 'Everything the window shows and every command behind a button; moves serial lines to the UI thread.', id: 'Semua yang ditampilkan jendela dan setiap perintah di balik tombol; memindahkan baris serial ke thread UI.' }, dependsOn: { en: 'Core', id: 'Core' } },
        { name: 'MainWindow', does: { en: 'The Fluent window: layout, ScottPlot chart, file dialogs, toasts and the theme switch.', id: 'Jendela Fluent: tata letak, grafik ScottPlot, dialog berkas, toast, dan pengalih tema.' }, dependsOn: { en: 'MainViewModel', id: 'MainViewModel' } },
        { name: 'Arduino firmware', does: { en: 'One tab per job: sensors, PID, actuators, and the manual, heating and PID modes.', id: 'Satu tab per tugas: sensor, PID, aktuator, serta mode manual, pemanasan, dan PID.' }, dependsOn: { en: 'The serial protocol only', id: 'Hanya protokol serial' } },
      ],
    },
    qualityGoals: [
      { goal: { en: 'Safety', id: 'Keselamatan' }, target: { en: 'The burner never stays on after a stop or an over-temperature', id: 'Pembakar tidak pernah tetap menyala setelah berhenti atau suhu berlebih' }, response: { en: 'Relays idle off, an `s` stop command, and a hard stop at 250 °C in the firmware', id: 'Relai mati saat diam, perintah henti `s`, dan henti keras pada 250 °C di firmware' } },
      { goal: { en: 'Control quality', id: 'Kualitas kendali' }, target: { en: 'The bean temperature follows the profile', id: 'Suhu biji mengikuti profil' }, response: { en: 'PID on the board, with the set point updated about every 4 s', id: 'PID di board, dengan set point diperbarui sekitar tiap 4 detik' } },
      { goal: { en: 'Responsiveness', id: 'Responsivitas' }, target: { en: 'A new reading is shown within a second of arriving', id: 'Pembacaan baru tampil dalam satu detik sejak tiba' }, response: { en: 'A serial event, then a hand-over to the UI thread', id: 'Event serial, lalu diserahkan ke thread UI' } },
      { goal: { en: 'Robustness', id: 'Ketahanan' }, target: { en: 'The app never crashes on a bad frame or an unplugged cable', id: 'Aplikasi tidak pernah crash karena frame rusak atau kabel dicabut' }, response: { en: 'Parsing and serial writes are guarded, and a damaged frame is ignored', id: 'Parsing dan penulisan serial dijaga, dan frame rusak diabaikan' } },
      { goal: { en: 'Simplicity', id: 'Kesederhanaan' }, target: { en: 'The operator needs no setup beyond the COM port', id: 'Operator tidak perlu pengaturan selain port COM' }, response: { en: 'One window, one button per action, one .exe without an installer', id: 'Satu jendela, satu tombol per aksi, satu .exe tanpa installer' } },
      { goal: { en: 'Maintainability', id: 'Kemudahan perawatan' }, target: { en: 'Both sides can be read by students', id: 'Kedua sisi dapat dibaca mahasiswa' }, response: { en: 'A single-character protocol, a screenless Core, and one small firmware tab per job', id: 'Protokol satu karakter, Core tanpa layar, dan satu tab firmware kecil per tugas' } },
    ],
    design: [
      {
        title: { en: 'Control loop (PID on the Arduino)', id: 'Loop kendali (PID di Arduino)' },
        body: {
          en: [
            'The PID runs on the board, not in the app, so a steady 1 s sampling period and the safety rules do not depend on Windows timers or on a PC that may hang (ADR-002). The set point comes from an Excel profile, sent in groups of ten values, one value per averaged reading (about 4 s).',
            'The output is limited to 0 to 40. It drives the gas-valve servo (angle = 40 − PID) and the burner relay, which switches on at 40 and off at 0 and keeps its state in between, so the relay does not chatter. A bean temperature of 250 °C or more stops the loop by itself.',
            'The repository is open about the limits of the implemented controller: the integral and derivative terms are not fully active, so in practice it acts as a proportional controller with a narrow band of about 1.8 °C. This follows from reading the code and has not been measured on a real roast with v2.0.',
          ],
          id: [
            'PID berjalan di board, bukan di aplikasi, sehingga periode sampling 1 detik yang stabil dan aturan keselamatan tidak bergantung pada timer Windows atau PC yang bisa hang (ADR-002). Set point berasal dari profil Excel, dikirim dalam kelompok sepuluh nilai, satu nilai per pembacaan rata-rata (sekitar 4 detik).',
            'Keluarannya dibatasi 0 sampai 40. Keluaran itu menggerakkan servo katup gas (sudut = 40 − PID) dan relai pembakar, yang menyala pada 40 dan mati pada 0 serta mempertahankan statusnya di antaranya, sehingga relai tidak bergetar. Suhu biji 250 °C atau lebih menghentikan loop dengan sendirinya.',
            'Repositori terbuka soal batas pengendali yang diimplementasikan: suku integral dan derivatif tidak sepenuhnya aktif, sehingga dalam praktik ia bekerja sebagai pengendali proporsional dengan pita sempit sekitar 1,8 °C. Ini berasal dari pembacaan kode dan belum diukur pada sangrai nyata dengan v2.0.',
          ],
        },
      },
      {
        title: { en: 'Serial protocol and threading', id: 'Protokol serial dan threading' },
        body: {
          en: [
            'Commands from the app are single ASCII characters; the Arduino answers with a text frame, `@bean A drum B reference C`, about every 4 s, and single-letter events for the burner, the end of heating and the end of a roast (ADR-001). It is trivial to parse on a small board and can be tested by hand from the serial monitor.',
            'The serial thread only reads lines. The view model moves each line to the UI thread before it parses the values with the invariant culture and updates the screen, so the result does not depend on the regional settings of the PC. Every command goes through one send method that checks the port is open.',
          ],
          id: [
            'Perintah dari aplikasi berupa satu karakter ASCII; Arduino menjawab dengan frame teks, `@bean A drum B reference C`, sekitar tiap 4 detik, serta event satu huruf untuk pembakar, akhir pemanasan, dan akhir sangrai (ADR-001). Mudah diurai di board kecil dan dapat diuji manual dari serial monitor.',
            'Thread serial hanya membaca baris. View model memindahkan setiap baris ke thread UI sebelum mengurai nilainya dengan invariant culture dan memperbarui layar, sehingga hasilnya tidak bergantung pada pengaturan regional PC. Setiap perintah melewati satu metode kirim yang memeriksa port terbuka.',
          ],
        },
      },
      {
        title: { en: 'Temperature measurement', id: 'Pengukuran suhu' },
        body: {
          en: [
            'Two MAX6675 amplifiers with K-type thermocouples measure the drum and the beans. Their readings are 12-bit (0.25 °C steps), noisy and offset, so the firmware takes four samples one second apart, averages them, corrects each channel with a linear regression measured against a reference thermometer, and ignores changes smaller than 0.25 °C (ADR-004).',
            'The cost is a 4 s update period, which is acceptable for a slow thermal system. Replacing a probe or an amplifier means measuring a new regression.',
          ],
          id: [
            'Dua penguat MAX6675 dengan termokopel tipe K mengukur drum dan biji. Pembacaannya 12-bit (langkah 0,25 °C), berderau, dan bergeser, sehingga firmware mengambil empat sampel berjarak satu detik, merata-ratakannya, mengoreksi tiap kanal dengan regresi linear yang diukur terhadap termometer acuan, dan mengabaikan perubahan di bawah 0,25 °C (ADR-004).',
            'Harganya adalah periode pembaruan 4 detik, yang dapat diterima untuk sistem termal yang lambat. Mengganti probe atau penguat berarti mengukur regresi baru.',
          ],
        },
      },
      {
        title: { en: 'Testing without a roaster', id: 'Pengujian tanpa mesin sangrai' },
        body: {
          en: [
            'There are 32 xUnit tests for the Core library and the view model. The firmware is tested on the PC: the real sketch is compiled together with a small stand-in for the Arduino core and a virtual clock, so a 29-minute roast runs in under a second and gives the same result every time.',
            'Twelve scripted scenarios are compared with traces recorded from the original firmware. The restructured firmware reproduces all of them, which is the evidence that the refactor did not change behaviour, and a deliberate change to the PID formula was caught. The same tooling drives the real window to make the screenshots below.',
            'What is not tested is stated: the real roaster (relays, servo, thermocouples, the thermal behaviour) and the serial link itself.',
          ],
          id: [
            'Ada 32 tes xUnit untuk pustaka Core dan view model. Firmware diuji di PC: sketch aslinya dikompilasi bersama pengganti kecil untuk inti Arduino dan jam virtual, sehingga sangrai 29 menit berjalan dalam kurang dari satu detik dan hasilnya selalu sama.',
            'Dua belas skenario berskrip dibandingkan dengan jejak yang direkam dari firmware asli. Firmware yang disusun ulang mereproduksi semuanya, yang menjadi bukti bahwa refactor tidak mengubah perilaku, dan perubahan sengaja pada rumus PID berhasil terdeteksi. Perangkat yang sama menggerakkan jendela asli untuk membuat tangkapan layar di bawah.',
            'Yang tidak diuji dinyatakan: mesin sangrai nyata (relai, servo, termokopel, perilaku termal) dan koneksi serial itu sendiri.',
          ],
        },
      },
      {
        title: { en: 'Known limitations', id: 'Keterbatasan yang diketahui' },
        body: {
          en: [
            'The project documents where its code and its intent differ, so nobody is surprised: the PID gains from the MATLAB simulation are not fully applied; the app has an auto mode button that the firmware does not handle; a command without a newline arrives after a one-second read timeout; profile sending has no cancel button; and a profile whose length is a multiple of ten does not end by itself. One draft sketch (a servo ramp) does not compile and is not used.',
          ],
          id: [
            'Proyek mendokumentasikan di mana kode dan maksudnya berbeda, agar tidak ada yang terkejut: gain PID dari simulasi MATLAB tidak sepenuhnya diterapkan; aplikasi punya tombol mode otomatis yang tidak ditangani firmware; perintah tanpa baris baru tiba setelah timeout baca satu detik; pengiriman profil tidak punya tombol batal; dan profil yang panjangnya kelipatan sepuluh tidak berakhir sendiri. Satu sketsa draf (rampa servo) tidak dapat dikompilasi dan tidak dipakai.',
          ],
        },
      },
    ],
    dataModules: [],
    decisions: [
      { id: 'ADR-001', title: { en: 'Single-character serial protocol', id: 'Protokol serial satu karakter' }, summary: { en: 'Commands are single ASCII characters and the board answers with a text frame. Trivial to parse and test by hand, but with no error detection.', id: 'Perintah berupa satu karakter ASCII dan board menjawab dengan frame teks. Mudah diurai dan diuji manual, tetapi tanpa deteksi kesalahan.' } },
      { id: 'ADR-002', title: { en: 'PID control runs on the Arduino', id: 'Kendali PID berjalan di Arduino' }, summary: { en: 'A steady sampling period and safety that does not depend on the PC; the cost is that tuning means re-flashing the board.', id: 'Periode sampling stabil dan keselamatan yang tidak bergantung pada PC; harganya, penyetelan berarti mem-flash ulang board.' } },
      { id: 'ADR-003', title: { en: 'Excel files for profiles and exports', id: 'Berkas Excel untuk profil dan ekspor' }, summary: { en: 'Operators already plan roasts in spreadsheets. ExcelDataReader and ClosedXML work without Excel installed.', id: 'Operator sudah merencanakan sangrai di spreadsheet. ExcelDataReader dan ClosedXML bekerja tanpa Excel terpasang.' } },
      { id: 'ADR-004', title: { en: 'Averaging, regression correction and a dead band', id: 'Perataan, koreksi regresi, dan dead band' }, summary: { en: 'Four samples averaged, each channel corrected against a reference thermometer, and changes below 0.25 °C ignored.', id: 'Empat sampel dirata-ratakan, tiap kanal dikoreksi terhadap termometer acuan, dan perubahan di bawah 0,25 °C diabaikan.' } },
      { id: 'ADR-005', title: { en: 'Windows Forms on .NET Framework with ClickOnce (v1.0, superseded)', id: 'Windows Forms di .NET Framework dengan ClickOnce (v1.0, digantikan)' }, summary: { en: 'The original choice: everything in the framework and an installer from a folder or a USB stick, but no automated tests because the logic sat in the form.', id: 'Pilihan awal: semua ada di framework dan installer dari folder atau USB, tetapi tanpa tes otomatis karena logikanya ada di form.' } },
      { id: 'ADR-006', title: { en: 'WPF with WPF-UI on .NET 10, a screenless Core and a single-file exe', id: 'WPF dengan WPF-UI di .NET 10, Core tanpa layar, dan exe satu berkas' }, summary: { en: 'A real Fluent look with a light and dark theme, a modern chart, logic that is covered by tests, correct high-DPI, and one self-contained file for a machine that is often offline.', id: 'Tampilan Fluent sungguhan dengan tema terang dan gelap, grafik modern, logika yang tercakup tes, high-DPI yang benar, dan satu berkas mandiri untuk mesin yang sering offline.' } },
    ],
    stackGroups: [
      { group: { en: 'Desktop app', id: 'Aplikasi desktop' }, items: ['C#', '.NET 10', 'WPF', 'WPF-UI 4 (Fluent)', 'ScottPlot 5', 'CommunityToolkit.Mvvm', 'System.IO.Ports'] },
      { group: { en: 'Files and Excel', id: 'Berkas dan Excel' }, items: ['ClosedXML', 'ExcelDataReader'] },
      { group: { en: 'Firmware and hardware', id: 'Firmware dan perangkat keras' }, items: ['Arduino (C++)', 'MAX6675 library', 'Servo library', 'MAX6675 amplifiers', 'K-type thermocouples', 'Relays', 'USB serial, 9600 baud', 'PID control'] },
      { group: { en: 'Testing', id: 'Pengujian' }, items: ['xUnit', 'Firmware simulation with golden traces', 'arduino-cli', 'Screenshot tool'] },
      { group: { en: 'Delivery', id: 'Pengiriman' }, items: ['Self-contained single-file exe', 'PowerShell check script'] },
    ],
    highlights: {
      en: [
        'A Fluent WPF app with a light and dark theme and a live chart of bean, drum and reference temperature, with bean minus reference and the rate of rise on tiles.',
        'Automatic roasting that follows an Excel profile with a PID loop on the Arduino, so the safety rules hold even if the PC hangs.',
        'Recording and export to .xlsx without Excel installed.',
        '32 unit tests and a firmware simulation of 12 scenarios compared with traces of the original firmware, which shows the rewrite did not change behaviour.',
        'One self-contained .exe of about 74 MB: no installer and no .NET on the roaster PC.',
        'Documentation in English and Indonesian: requirements written back from the code, system design, six decision records, the serial protocol, a hardware guide and a list of known limitations.',
      ],
      id: [
        'Aplikasi WPF Fluent dengan tema terang dan gelap serta grafik langsung suhu biji, drum, dan acuan, dengan selisih biji terhadap acuan dan laju kenaikan pada ubin.',
        'Sangrai otomatis yang mengikuti profil Excel dengan loop PID di Arduino, sehingga aturan keselamatan tetap berlaku walau PC hang.',
        'Perekaman dan ekspor ke .xlsx tanpa Excel terpasang.',
        '32 tes unit dan simulasi firmware 12 skenario yang dibandingkan dengan jejak firmware asli, yang menunjukkan penulisan ulang tidak mengubah perilaku.',
        'Satu .exe mandiri sekitar 74 MB: tanpa installer dan tanpa .NET di PC mesin sangrai.',
        'Dokumentasi dalam bahasa Inggris dan Indonesia: kebutuhan yang ditulis balik dari kode, desain sistem, enam catatan keputusan, protokol serial, panduan perangkat keras, dan daftar keterbatasan yang diketahui.',
      ],
    },
    docs: [],
    phases: [],
    gallery: [
      { kind: 'flow', file: 'flows/pid-roast.gif', width: 1100, height: 695, caption: { en: 'A whole 29-minute roast replayed through the real window: the bean temperature follows the reference', id: 'Satu sangrai penuh 29 menit diputar ulang lewat jendela asli: suhu biji mengikuti acuan' } },
      { kind: 'shot', file: 'screenshots/01-start.png', width: 2040, height: 1290, caption: { en: 'Start screen: everything is off until Connect', id: 'Layar awal: semua mati sampai Connect' } },
      { kind: 'shot', file: 'screenshots/02-connected.png', width: 2040, height: 1290, caption: { en: 'Connected: the control cards are on and a COM port is chosen', id: 'Tersambung: kartu kontrol aktif dan port COM dipilih' } },
      { kind: 'shot', file: 'screenshots/03-profile-loaded.png', width: 2040, height: 1290, caption: { en: 'A reference profile loaded from Excel into the data card', id: 'Profil acuan dari Excel dimuat ke kartu data' } },
      { kind: 'shot', file: 'screenshots/04-pid-running-05min.png', width: 2040, height: 1290, caption: { en: 'PID mode after 5 minutes', id: 'Mode PID setelah 5 menit' } },
      { kind: 'shot', file: 'screenshots/04-pid-running-15min.png', width: 2040, height: 1290, caption: { en: 'PID mode after 15 minutes: the bean follows the reference, with the difference and rate of rise on the tiles', id: 'Mode PID setelah 15 menit: biji mengikuti acuan, dengan selisih dan laju kenaikan pada ubin' } },
      { kind: 'shot', file: 'screenshots/05-roast-finished.png', width: 2040, height: 1290, caption: { en: 'Roast finished: the recording is in the data card and a toast says so', id: 'Sangrai selesai: rekaman ada di kartu data dan toast memberi tahu' } },
      { kind: 'shot', file: 'screenshots/06-dark-theme.png', width: 2040, height: 1290, caption: { en: 'The same screen in the dark theme', id: 'Layar yang sama dalam tema gelap' } },
      { kind: 'shot', file: 'diagrams/pid-characteristic.svg', width: 780, height: 700, caption: { en: 'How the controller reacts to the temperature error: PID output, valve angle and burner state (the labels in the diagram are in English)', id: 'Cara pengendali bereaksi terhadap galat suhu: keluaran PID, sudut katup, dan status pembakar (label pada diagram berbahasa Inggris)' } },
    ],
    links: [],
  },
  {
    slug: 'linewise',
    title: { en: 'LineWise: Manufacturing Operations and Quality Management System', id: 'LineWise: Sistem Manajemen Operasi dan Kualitas Manufaktur' },
    summary: {
      en: 'Production orders, work orders, quality inspections, defect handling, approvals, KPI dashboards and an audit trail in one platform for a mid-to-large manufacturing plant. A portfolio project built on simulated data only, with an Angular front end and an ASP.NET Core API on PostgreSQL.',
      id: 'Order produksi, work order, inspeksi kualitas, penanganan cacat, persetujuan, dashboard KPI, dan jejak audit dalam satu platform untuk pabrik manufaktur menengah hingga besar. Proyek portofolio yang hanya memakai data simulasi, dengan front end Angular dan API ASP.NET Core di atas PostgreSQL.',
    },
    state: 'done',
    status: {
      en: 'All phases (0 to 9) are built and tested. A production Docker Compose package passes a 20-check smoke test from empty volumes; there is no hosted demo yet. Demo by Muhammad Ridhwan Habib Abdillah, on fictional data.',
      id: 'Semua fase (0 sampai 9) sudah dibangun dan diuji. Paket produksi Docker Compose lolos smoke test 20 pemeriksaan dari volume kosong; belum ada demo yang di-host. Demo oleh Muhammad Ridhwan Habib Abdillah, dengan data fiktif.',
    },
    role: { en: 'System Architect, System Design and Author (Muhammad Ridhwan Habib Abdillah), assisted by Claude', id: 'Arsitek Sistem, Desain Sistem, dan Penulis (Muhammad Ridhwan Habib Abdillah), dibantu Claude' },
    year: '2026',
    cover: { file: 'screenshots/dashboard.png', width: 1280, height: 2355, alt: { en: 'LineWise dashboard', id: 'Dashboard LineWise' } },
    tags: ['angular', 'aspnet', 'data'],
    cardStack: ['Angular', 'ASP.NET Core', 'PostgreSQL', 'Keycloak', 'Docker'],
    overview: {
      en: [
        'In a plant, production output, quality checks and defects often live in separate spreadsheets and paper forms, so a defect is found late, a decision is hard to trace, and nobody can say who changed what. LineWise puts the whole chain in one system: a planner releases an order, operators record output, inspectors fill a checklist, a failed check raises its defect, and serious decisions need two approvals.',
        'It is built for one plant with seven roles. The API is a modular monolith with Clean Architecture, and it is also the backend-for-frontend of Keycloak, so the browser holds only an HttpOnly session cookie. Every protected operation is checked in the backend, submitted records are append-only, and an audit trail records every change. The dashboard figures are calculated from the stored records, not typed in.',
      ],
      id: [
        'Di pabrik, output produksi, pemeriksaan kualitas, dan cacat sering tersebar di spreadsheet dan formulir kertas, sehingga cacat ditemukan terlambat, keputusan sulit ditelusuri, dan tidak ada yang tahu siapa mengubah apa. LineWise menyatukan seluruh rantainya: planner merilis order, operator mencatat output, inspektur mengisi daftar periksa, pemeriksaan yang gagal memunculkan cacatnya, dan keputusan penting membutuhkan dua persetujuan.',
        'Sistem ini dibuat untuk satu pabrik dengan tujuh peran. API-nya adalah modular monolith dengan Clean Architecture sekaligus backend-for-frontend untuk Keycloak, sehingga browser hanya memegang cookie sesi HttpOnly. Setiap operasi terlindungi diperiksa di backend, rekaman yang sudah dikirim bersifat append-only, dan jejak audit mencatat setiap perubahan. Angka dashboard dihitung dari data yang tersimpan, bukan diketik.',
      ],
    },
    roles: [
      { name: { en: 'System Administrator', id: 'System Administrator' }, needs: { en: 'Manages accounts, roles, master data and the permission matrix.', id: 'Mengelola akun, peran, data master, dan matriks izin.' } },
      { name: { en: 'Production Planner', id: 'Production Planner' }, needs: { en: 'Creates, releases and monitors production orders and their work orders.', id: 'Membuat, merilis, dan memantau order produksi beserta work order-nya.' } },
      { name: { en: 'Production Operator', id: 'Production Operator' }, needs: { en: 'Records good and rejected output on a work order, on a tablet or laptop.', id: 'Mencatat output baik dan reject pada work order, di tablet atau laptop.' } },
      { name: { en: 'QC Inspector', id: 'QC Inspector' }, needs: { en: 'Performs checklist inspections; a failed one raises its defect.', id: 'Melakukan inspeksi berbasis daftar periksa; inspeksi yang gagal memunculkan cacatnya.' } },
      { name: { en: 'QC Supervisor', id: 'QC Supervisor' }, needs: { en: 'Reviews defects, sets the disposition and corrective actions, and approves the first step.', id: 'Meninjau cacat, menetapkan disposisi dan tindakan korektif, dan menyetujui langkah pertama.' } },
      { name: { en: 'Production Supervisor', id: 'Production Supervisor' }, needs: { en: 'Follows output, status and exceptions, and can put an order on hold.', id: 'Memantau output, status, dan pengecualian, serta dapat menahan order.' } },
      { name: { en: 'Management', id: 'Management' }, needs: { en: 'Reads KPIs, trends and reports, and gives the second approval.', id: 'Membaca KPI, tren, dan laporan, serta memberi persetujuan kedua.' } },
    ],
    features: [
      { id: 'FR-01', title: { en: 'Sign-in with Keycloak', id: 'Masuk dengan Keycloak' }, note: { en: 'OpenID Connect through the API as backend-for-frontend; the browser holds only an HttpOnly cookie, with antiforgery and a rate limit.', id: 'OpenID Connect lewat API sebagai backend-for-frontend; browser hanya memegang cookie HttpOnly, dengan antiforgery dan pembatasan laju.' } },
      { id: 'FR-02', title: { en: 'Users, roles and permissions', id: 'Pengguna, peran, dan izin' }, note: { en: 'Seven roles and a permission matrix that administrators can edit, enforced on every endpoint.', id: 'Tujuh peran dan matriks izin yang dapat diubah administrator, diberlakukan di setiap endpoint.' } },
      { id: 'FR-03', title: { en: 'Master data', id: 'Data master' }, note: { en: 'Products, lines, workstations and defect categories with unique codes; deactivated, never deleted.', id: 'Produk, lini, workstation, dan kategori cacat dengan kode unik; dinonaktifkan, tidak pernah dihapus.' } },
      { id: 'FR-04', title: { en: 'Production orders', id: 'Order produksi' }, note: { en: 'A lifecycle of release, hold, resume, complete, cancel and reopen, with filters and progress.', id: 'Siklus rilis, tahan, lanjut, selesai, batal, dan buka kembali, dengan filter dan progres.' } },
      { id: 'FR-05', title: { en: 'Work orders and output tracking', id: 'Work order dan pelacakan output' }, note: { en: 'Output records are append-only; a mistake is fixed by an adjustment, with an output limit and idempotent writes.', id: 'Rekaman output bersifat append-only; kesalahan dikoreksi lewat penyesuaian, dengan batas output dan penulisan idempoten.' } },
      { id: 'FR-06', title: { en: 'Quality inspections', id: 'Inspeksi kualitas' }, note: { en: 'Versioned checklist templates per product; the template rule decides the result.', id: 'Template daftar periksa berversi per produk; aturan template menentukan hasilnya.' } },
      { id: 'FR-07', title: { en: 'Defect management', id: 'Manajemen cacat' }, note: { en: 'A failed inspection raises its defect in one transaction; review, disposition, corrective actions with owner and due date.', id: 'Inspeksi yang gagal memunculkan cacatnya dalam satu transaksi; tinjauan, disposisi, tindakan korektif dengan pemilik dan tenggat.' } },
      { id: 'FR-08', title: { en: 'Two-step approval', id: 'Persetujuan dua langkah' }, note: { en: 'Closing a scrap or use-as-is defect and reopening a completed order need two approvers, with segregation of duties.', id: 'Menutup cacat scrap atau use-as-is dan membuka kembali order selesai membutuhkan dua penyetuju, dengan pemisahan tugas.' } },
      { id: 'FR-09', title: { en: 'KPI dashboard', id: 'Dashboard KPI' }, note: { en: 'Defect rate, inspection pass rate and production achievement from aggregation queries, with filters and N/A for a zero denominator.', id: 'Tingkat cacat, tingkat lolos inspeksi, dan pencapaian produksi dari query agregasi, dengan filter dan N/A untuk penyebut nol.' } },
      { id: 'FR-10', title: { en: 'Search, filters and CSV export', id: 'Pencarian, filter, dan ekspor CSV' }, note: { en: 'Streamed CSV that follows the active filters and the user’s permissions.', id: 'CSV yang dialirkan dan mengikuti filter aktif serta izin pengguna.' } },
      { id: 'FR-11', title: { en: 'In-app notifications', id: 'Notifikasi dalam aplikasi' }, note: { en: 'Written in the same transaction as the event, with a bell and an unread count; a background job covers due dates.', id: 'Ditulis dalam transaksi yang sama dengan kejadiannya, dengan ikon lonceng dan jumlah belum dibaca; job latar menangani tenggat.' } },
      { id: 'FR-12', title: { en: 'Audit trail', id: 'Jejak audit' }, note: { en: 'An interceptor records changed fields only, never a secret; an Audit log screen and a timeline on orders, inspections and defects.', id: 'Interceptor mencatat hanya kolom yang berubah, tidak pernah rahasia; layar Audit log dan lini masa pada order, inspeksi, dan cacat.' } },
    ],
    aiFeatures: [],
    architecture: {
      intro: {
        en: 'A modular monolith: one deployable API with four layers, an Angular single-page app, Keycloak for identity and PostgreSQL for data, all behind a Caddy proxy in production. Dependencies point one way, and Domain depends on nothing.',
        id: 'Modular monolith: satu API yang dapat di-deploy dengan empat lapisan, aplikasi Angular satu halaman, Keycloak untuk identitas, dan PostgreSQL untuk data, semuanya di belakang proxy Caddy di produksi. Dependensi satu arah, dan Domain tidak bergantung pada apa pun.',
      },
      diagrams: [
        {
          title: { en: 'Containers (production package)', id: 'Kontainer (paket produksi)' },
          def: {
            nodes: [
              { id: 'browser', label: 'Browser: Angular SPA', col: 0, row: 1, kind: 'client' },
              { id: 'proxy', label: 'Caddy reverse proxy (HTTPS)', col: 1, row: 1, kind: 'service' },
              { id: 'api', label: 'api: ASP.NET Core .NET 10 (BFF)', col: 2, row: 0, kind: 'service' },
              { id: 'kc', label: 'Keycloak (OIDC)', col: 2, row: 2, kind: 'service' },
              { id: 'pg', label: 'PostgreSQL', col: 3, row: 0, kind: 'data' },
              { id: 'kcdb', label: 'PostgreSQL (Keycloak data)', col: 3, row: 2, kind: 'data' },
            ],
            edges: [
              { from: 'browser', to: 'proxy', label: 'HttpOnly cookie' },
              { from: 'proxy', to: 'api' },
              { from: 'proxy', to: 'kc', label: 'login pages' },
              { from: 'api', to: 'pg' },
              { from: 'api', to: 'kc', label: 'OIDC, users' },
              { from: 'kc', to: 'kcdb' },
            ],
          },
        },
        {
          title: { en: 'Backend layers (dependencies point one way)', id: 'Lapisan backend (dependensi satu arah)' },
          def: {
            nodes: [
              { id: 'api', label: 'Api', col: 0, row: 1, kind: 'client' },
              { id: 'infra', label: 'Infrastructure', col: 2, row: 0, kind: 'external' },
              { id: 'app', label: 'Application', col: 2, row: 2, kind: 'service' },
              { id: 'domain', label: 'Domain', col: 3, row: 2, kind: 'data' },
            ],
            edges: [
              { from: 'api', to: 'infra', label: 'DI wiring' },
              { from: 'api', to: 'app', label: 'calls use cases' },
              { from: 'infra', to: 'app', label: 'implements interfaces' },
              { from: 'app', to: 'domain' },
            ],
          },
        },
      ],
      layers: [
        { name: 'LineWise.Domain', does: { en: 'Entities, status rules and business invariants. No dependencies.', id: 'Entitas, aturan status, dan invarian bisnis. Tanpa dependensi.' }, dependsOn: { en: 'Nothing', id: 'Tidak ada' } },
        { name: 'LineWise.Application', does: { en: 'One folder per use case, validation and Result<T>. Reaches data only through IAppDbContext.', id: 'Satu folder per use case, validasi, dan Result<T>. Mengakses data hanya lewat IAppDbContext.' }, dependsOn: { en: 'Domain', id: 'Domain' } },
        { name: 'LineWise.Infrastructure', does: { en: 'EF Core with Npgsql, migrations, the audit interceptor, seeding and background jobs. PostgreSQL-specific code stays here.', id: 'EF Core dengan Npgsql, migrasi, interceptor audit, seeding, dan job latar. Kode khusus PostgreSQL tetap di sini.' }, dependsOn: { en: 'Application', id: 'Application' } },
        { name: 'LineWise.Api', does: { en: 'Minimal API endpoints, one file per feature, the Keycloak session, error envelope and security headers.', id: 'Endpoint Minimal API, satu berkas per fitur, sesi Keycloak, amplop error, dan header keamanan.' }, dependsOn: { en: 'Infrastructure, Application', id: 'Infrastructure, Application' } },
      ],
    },
    qualityGoals: [
      { goal: { en: 'Responsiveness', id: 'Responsivitas' }, target: { en: 'Common list and detail APIs at p95 under 500 ms', id: 'API daftar dan detail umum p95 di bawah 500 ms' }, response: { en: 'Measured on 100,000 output rows, with one covering index; the figures are recorded in ADR-016', id: 'Diukur pada 100.000 baris output, dengan satu covering index; angkanya tercatat di ADR-016' } },
      { goal: { en: 'Security and privacy', id: 'Keamanan dan privasi' }, target: { en: 'Backend authorization on every operation; no secrets in the repository', id: 'Otorisasi backend di setiap operasi; tidak ada rahasia di repositori' }, response: { en: '401 and 403 tests for every endpoint, security headers, HSTS, a CORS allowlist and a dependency scan in the CI', id: 'Tes 401 dan 403 untuk setiap endpoint, header keamanan, HSTS, allowlist CORS, dan pemindaian dependensi di CI' } },
      { goal: { en: 'Data integrity', id: 'Integritas data' }, target: { en: 'History is never lost', id: 'Riwayat tidak pernah hilang' }, response: { en: 'Append-only inspections and output, corrections by revision, void or adjustment, soft delete, and one transaction for multi-record steps', id: 'Inspeksi dan output append-only, koreksi lewat revisi, pembatalan, atau penyesuaian, soft delete, dan satu transaksi untuk langkah multi-rekaman' } },
      { goal: { en: 'Accessibility', id: 'Aksesibilitas' }, target: { en: 'WCAG AA on the critical screens', id: 'WCAG AA pada layar kritis' }, response: { en: 'axe runs in the end-to-end suite with no violation; Lighthouse 100 for accessibility on the login page and the dashboard', id: 'axe berjalan di suite end-to-end tanpa pelanggaran; Lighthouse 100 untuk aksesibilitas pada halaman login dan dashboard' } },
      { goal: { en: 'Testability', id: 'Kemampuan diuji' }, target: { en: 'Line coverage of at least 70% for Domain and Application', id: 'Cakupan baris minimal 70% untuk Domain dan Application' }, response: { en: 'Unit tests, integration tests on a real PostgreSQL with Testcontainers, and Playwright end-to-end tests; 94.5% measured', id: 'Tes unit, tes integrasi di PostgreSQL asli dengan Testcontainers, dan tes end-to-end Playwright; terukur 94,5%' } },
      { goal: { en: 'Operability', id: 'Kemudahan operasi' }, target: { en: 'A reviewer can run it from a clean machine', id: 'Peninjau dapat menjalankannya dari mesin bersih' }, response: { en: 'A Docker Compose package with a 20-check smoke test, backup and restore scripts, and published images', id: 'Paket Docker Compose dengan smoke test 20 pemeriksaan, skrip backup dan restore, dan image yang dipublikasikan' } },
    ],
    design: [
      {
        title: { en: 'Security and authorization', id: 'Keamanan dan otorisasi' },
        body: {
          en: [
            'The API is the backend-for-frontend of Keycloak (ADR-010): it runs the OpenID Connect flow, keeps the tokens on the server, and gives the browser only an HttpOnly session cookie, plus antiforgery and a login rate limit. Keycloak owns accounts, credentials and the seven roles; the application owns the permission catalog (35 permissions) and the editable role-to-permission matrix.',
            'Authorization is checked in the backend on every protected operation, by role and by the record itself. The front end hides what a role cannot use, but that is only a convenience. A user ID, a role or a permission is never read from a request body.',
          ],
          id: [
            'API adalah backend-for-frontend untuk Keycloak (ADR-010): ia menjalankan alur OpenID Connect, menyimpan token di server, dan hanya memberi browser cookie sesi HttpOnly, ditambah antiforgery dan pembatasan laju login. Keycloak memegang akun, kredensial, dan tujuh peran; aplikasi memegang katalog izin (35 izin) dan matriks peran-ke-izin yang dapat diubah.',
            'Otorisasi diperiksa di backend pada setiap operasi terlindungi, berdasarkan peran dan rekamannya sendiri. Front end menyembunyikan yang tidak boleh dipakai suatu peran, tetapi itu hanya kemudahan. ID pengguna, peran, atau izin tidak pernah dibaca dari body request.',
          ],
        },
      },
      {
        title: { en: 'Append-only records and the audit trail', id: 'Rekaman append-only dan jejak audit' },
        body: {
          en: [
            'Submitted inspections and production output are never deleted. A mistake goes through a revision, a void or an adjustment, each of which is recorded with who and when. An EF Core interceptor writes the audit log with the changed fields only and never a secret, and the screens show names instead of identifiers when the log is read.',
            'Output writes are idempotent, and a work order accepts output up to its planned quantity plus a configurable tolerance (10 percent by default), so a double click does not count twice.',
          ],
          id: [
            'Inspeksi yang sudah dikirim dan output produksi tidak pernah dihapus. Kesalahan lewat revisi, pembatalan, atau penyesuaian, yang masing-masing dicatat dengan siapa dan kapan. Interceptor EF Core menulis audit log dengan kolom yang berubah saja dan tidak pernah rahasia, dan layar menampilkan nama alih-alih identifier saat log dibaca.',
            'Penulisan output bersifat idempoten, dan work order menerima output hingga kuantitas rencana ditambah toleransi yang dapat diatur (10 persen secara bawaan), sehingga klik ganda tidak dihitung dua kali.',
          ],
        },
      },
      {
        title: { en: 'Inspections, defects and two-step approval', id: 'Inspeksi, cacat, dan persetujuan dua langkah' },
        body: {
          en: [
            'The template decides an inspection’s result: a required item that fails makes it FAIL, and otherwise up to a set number of failed items gives CONDITIONAL. A failed inspection raises its defect in the same transaction (ADR-013).',
            'Two actions need approval in two steps (ADR-014): closing a defect whose disposition is scrap or use-as-is, and reopening a completed order. When the last step approves, the system carries the action out in the same transaction. Segregation of duties stops a person from approving their own request.',
          ],
          id: [
            'Template menentukan hasil inspeksi: item wajib yang gagal membuatnya FAIL, selain itu sampai jumlah tertentu item gagal menghasilkan CONDITIONAL. Inspeksi yang gagal memunculkan cacatnya dalam transaksi yang sama (ADR-013).',
            'Dua aksi membutuhkan persetujuan dua langkah (ADR-014): menutup cacat berdisposisi scrap atau use-as-is, dan membuka kembali order yang selesai. Saat langkah terakhir menyetujui, sistem menjalankan aksinya dalam transaksi yang sama. Pemisahan tugas mencegah seseorang menyetujui permintaannya sendiri.',
          ],
        },
      },
      {
        title: { en: 'KPIs, reports and notifications', id: 'KPI, laporan, dan notifikasi' },
        body: {
          en: [
            'KPIs come from aggregation queries, not stored totals, and follow the date of their own event (ADR-015). A zero denominator shows N/A rather than a misleading zero. Charts use ECharts in a lazy-loaded chunk that loads only when the first chart is drawn.',
            'CSV export is streamed and follows the active filters and the user’s permissions. Notifications are written in the same transaction as the event and found by polling every 30 seconds.',
          ],
          id: [
            'KPI berasal dari query agregasi, bukan total tersimpan, dan mengikuti tanggal kejadiannya sendiri (ADR-015). Penyebut nol menampilkan N/A alih-alih nol yang menyesatkan. Grafik memakai ECharts dalam chunk yang dimuat malas dan baru dimuat saat grafik pertama digambar.',
            'Ekspor CSV dialirkan dan mengikuti filter aktif serta izin pengguna. Notifikasi ditulis dalam transaksi yang sama dengan kejadiannya dan ditemukan lewat polling tiap 30 detik.',
          ],
        },
      },
      {
        title: { en: 'Hardening and testing', id: 'Penguatan dan pengujian' },
        body: {
          en: [
            'Phase 8 measured instead of claiming (ADR-016): a p95 under 500 ms on 100,000 output rows, WCAG A and AA checked by axe on the critical screens with no violation, Lighthouse of 100 for performance and accessibility on the login page and the dashboard, and 94.5% line coverage of Domain and Application.',
            'Every endpoint has integration tests for success, validation failure, 401 and a forbidden role, run on a real PostgreSQL started by Testcontainers, with an in-process stand-in for Keycloak. Playwright runs the real app, API and Keycloak end to end.',
          ],
          id: [
            'Fase 8 mengukur, bukan mengklaim (ADR-016): p95 di bawah 500 ms pada 100.000 baris output, WCAG A dan AA diperiksa axe pada layar kritis tanpa pelanggaran, Lighthouse 100 untuk performa dan aksesibilitas pada halaman login dan dashboard, dan cakupan baris 94,5% untuk Domain dan Application.',
            'Setiap endpoint punya tes integrasi untuk sukses, kegagalan validasi, 401, dan peran terlarang, dijalankan di PostgreSQL asli yang dinyalakan Testcontainers, dengan pengganti Keycloak di dalam proses. Playwright menjalankan aplikasi, API, dan Keycloak yang asli dari ujung ke ujung.',
          ],
        },
      },
      {
        title: { en: 'Deployment', id: 'Deployment' },
        body: {
          en: [
            'The production package is a Docker Compose stack (ADR-017): Caddy for HTTPS and the app, the API as an unprivileged user, Keycloak in production mode and PostgreSQL. It passes a 20-check smoke test from empty volumes, backup and restore scripts are proven with identical row counts, and the CI builds, scans and publishes the images to the GitHub Container Registry.',
          ],
          id: [
            'Paket produksi adalah stack Docker Compose (ADR-017): Caddy untuk HTTPS dan aplikasi, API sebagai pengguna tanpa hak istimewa, Keycloak dalam mode produksi, dan PostgreSQL. Paket ini lolos smoke test 20 pemeriksaan dari volume kosong, skrip backup dan restore terbukti dengan jumlah baris identik, dan CI membangun, memindai, dan mempublikasikan image ke GitHub Container Registry.',
          ],
        },
      },
      {
        title: { en: 'Known limitations', id: 'Keterbatasan yang diketahui' },
        body: {
          en: [
            'The project lists what it does not do, so nobody finds out by accident: one plant only, a fixed two-step approval, no machine or ERP integration, in-app notifications only, no hosted demo, manual backups, and a shell that does not support a phone width. Each item names the decision or measurement behind it, and a roadmap follows.',
          ],
          id: [
            'Proyek mencantumkan yang tidak dikerjakannya, agar tidak ada yang menemukannya secara tidak sengaja: hanya satu pabrik, persetujuan dua langkah yang tetap, tanpa integrasi mesin atau ERP, hanya notifikasi dalam aplikasi, belum ada demo yang di-host, backup manual, dan shell yang belum mendukung lebar layar ponsel. Setiap butir menyebut keputusan atau pengukuran di baliknya, dan peta jalan menyusul.',
          ],
        },
      },
    ],
    dataModules: [],
    decisions: [
      { id: 'ADR-001', title: { en: 'Signals + RxJS for front-end state', id: 'Signals + RxJS untuk state front end' }, summary: { en: 'Signals for state that templates read, RxJS for asynchronous streams, one service per feature. NgRx only if a real need appears.', id: 'Signals untuk state yang dibaca template, RxJS untuk aliran asinkron, satu service per fitur. NgRx hanya jika kebutuhan nyata muncul.' } },
      { id: 'ADR-002', title: { en: 'Modular monolith with Clean Architecture', id: 'Modular monolith dengan Clean Architecture' }, summary: { en: 'One deployable, four layers, no generic repository, and PostgreSQL-specific code kept in Infrastructure so a move to SQL Server stays easy.', id: 'Satu unit deploy, empat lapisan, tanpa generic repository, dan kode khusus PostgreSQL tetap di Infrastructure agar pindah ke SQL Server tetap mudah.' } },
      { id: 'ADR-005', title: { en: 'MVP scope and data decisions', id: 'Cakupan MVP dan keputusan data' }, summary: { en: 'A single plant with a nullable plant_id kept for later, a fixed two-step approval on a generic table, and segregation of duties.', id: 'Satu pabrik dengan plant_id nullable untuk nanti, persetujuan dua langkah tetap pada tabel generik, dan pemisahan tugas.' } },
      { id: 'ADR-010', title: { en: 'Keycloak as the identity provider', id: 'Keycloak sebagai penyedia identitas' }, summary: { en: 'The API is a backend-for-frontend, so tokens stay on the server. Keycloak owns accounts and roles; the application owns the permission matrix.', id: 'API adalah backend-for-frontend, sehingga token tetap di server. Keycloak memegang akun dan peran; aplikasi memegang matriks izin.' } },
      { id: 'ADR-012', title: { en: 'Production orders, work orders and output tracking', id: 'Order produksi, work order, dan pelacakan output' }, summary: { en: 'A configurable output limit of the plan plus 10 percent, passing it is a 422, and output records are append-only.', id: 'Batas output yang dapat diatur sebesar rencana ditambah 10 persen, melewatinya menghasilkan 422, dan rekaman output append-only.' } },
      { id: 'ADR-013', title: { en: 'Inspection templates, inspections and defects', id: 'Template inspeksi, inspeksi, dan cacat' }, summary: { en: 'The template rule decides the result, and a failed inspection raises its defect in one transaction.', id: 'Aturan template menentukan hasil, dan inspeksi yang gagal memunculkan cacatnya dalam satu transaksi.' } },
      { id: 'ADR-014', title: { en: 'Approval workflow and audit trail', id: 'Alur persetujuan dan jejak audit' }, summary: { en: 'Two actions need two approvals, and the system carries the action out in the same transaction as the last decision.', id: 'Dua aksi membutuhkan dua persetujuan, dan sistem menjalankan aksinya dalam transaksi yang sama dengan keputusan terakhir.' } },
      { id: 'ADR-015', title: { en: 'Dashboard, reports and notifications', id: 'Dashboard, laporan, dan notifikasi' }, summary: { en: 'ECharts through ngx-echarts in a lazy chunk, KPIs from aggregation queries, and notifications written with the event.', id: 'ECharts lewat ngx-echarts dalam chunk malas, KPI dari query agregasi, dan notifikasi ditulis bersama kejadiannya.' } },
      { id: 'ADR-016', title: { en: 'Hardening: security, performance, accessibility', id: 'Penguatan: keamanan, performa, aksesibilitas' }, summary: { en: 'axe in the end-to-end suite; Lighthouse and coverage are measured and recorded, not CI gates.', id: 'axe di suite end-to-end; Lighthouse dan cakupan diukur dan dicatat, bukan gerbang CI.' } },
      { id: 'ADR-017', title: { en: 'Deployment package and documentation', id: 'Paket deployment dan dokumentasi' }, summary: { en: 'A production Docker Compose package tested from a clean state; no hosted deployment, recorded as a limitation.', id: 'Paket produksi Docker Compose yang diuji dari keadaan bersih; tanpa deployment ter-host, dicatat sebagai keterbatasan.' } },
    ],
    stackGroups: [
      { group: { en: 'Frontend', id: 'Frontend' }, items: ['Angular 22', 'TypeScript', 'Angular Material', 'Angular Signals', 'RxJS', 'Angular Router', 'Angular Reactive Forms', 'Angular HttpClient', 'ngx-echarts (ECharts 6)'] },
      { group: { en: 'Backend', id: 'Backend' }, items: ['C#', '.NET 10', 'ASP.NET Core Minimal API', 'Clean Architecture', 'FluentValidation', 'Serilog', 'OpenAPI', 'Scalar'] },
      { group: { en: 'Data', id: 'Data' }, items: ['PostgreSQL', 'Entity Framework Core 10', 'Npgsql'] },
      { group: { en: 'Identity', id: 'Identitas' }, items: ['Keycloak', 'OpenID Connect', 'HttpOnly session cookie (backend-for-frontend)'] },
      { group: { en: 'Testing', id: 'Pengujian' }, items: ['xUnit', 'Testcontainers', 'Angular test runner (Vitest)', 'Playwright', 'axe-core', 'Lighthouse'] },
      { group: { en: 'Delivery', id: 'Pengiriman' }, items: ['Docker', 'Docker Compose', 'Caddy', 'GitHub Actions', 'GitHub Container Registry'] },
    ],
    highlights: {
      en: [
        'A full operations-and-quality chain in one system: orders, work orders, output, inspections, defects, approvals, KPIs and an audit trail, for seven roles.',
        'Security by design: Keycloak with the API as backend-for-frontend, 35 permissions enforced in the backend, and 401 and 403 tests for every endpoint.',
        'Append-only records with corrections through audited revision, void or adjustment, and an audit log that never stores a secret.',
        'Measured, not claimed: a p95 under 500 ms on 100,000 output rows, axe with no violation, Lighthouse 100 for performance and accessibility, and 94.5% line coverage of Domain and Application.',
        'A production Docker Compose package that passes a 20-check smoke test from empty volumes, with proven backup and restore, and images published by the CI.',
        'Documentation in English and Indonesian: a PRD, system design with diagrams, 17 decision records, wireframes, a technical Q&A, a deployment guide and an honest list of known limitations.',
      ],
      id: [
        'Rantai operasi dan kualitas lengkap dalam satu sistem: order, work order, output, inspeksi, cacat, persetujuan, KPI, dan jejak audit, untuk tujuh peran.',
        'Keamanan sejak desain: Keycloak dengan API sebagai backend-for-frontend, 35 izin yang diberlakukan di backend, dan tes 401 dan 403 untuk setiap endpoint.',
        'Rekaman append-only dengan koreksi lewat revisi, pembatalan, atau penyesuaian yang diaudit, dan audit log yang tidak pernah menyimpan rahasia.',
        'Diukur, bukan diklaim: p95 di bawah 500 ms pada 100.000 baris output, axe tanpa pelanggaran, Lighthouse 100 untuk performa dan aksesibilitas, dan cakupan baris 94,5% untuk Domain dan Application.',
        'Paket produksi Docker Compose yang lolos smoke test 20 pemeriksaan dari volume kosong, dengan backup dan restore yang terbukti, dan image yang dipublikasikan oleh CI.',
        'Dokumentasi dalam bahasa Inggris dan Indonesia: PRD, desain sistem dengan diagram, 17 catatan keputusan, wireframe, tanya jawab teknis, panduan deployment, dan daftar keterbatasan yang jujur.',
      ],
    },
    docs: [],
    phases: [
      { n: 1, scope: { en: 'Foundation: Angular shell, ASP.NET Core API, PostgreSQL, EF Core migration, first vertical slice', id: 'Fondasi: shell Angular, API ASP.NET Core, PostgreSQL, migrasi EF Core, irisan vertikal pertama' }, done: true },
      { n: 2, scope: { en: 'Authentication and access: Keycloak sign-in, roles, permission matrix, Administration screens', id: 'Autentikasi dan akses: masuk dengan Keycloak, peran, matriks izin, layar Administrasi' }, done: true },
      { n: 3, scope: { en: 'Master data: products, lines, workstations, defect categories', id: 'Data master: produk, lini, workstation, kategori cacat' }, done: true },
      { n: 4, scope: { en: 'Production: order lifecycle, work orders, append-only output tracking', id: 'Produksi: siklus order, work order, pelacakan output append-only' }, done: true },
      { n: 5, scope: { en: 'Quality: inspection templates, inspections, defects and corrective actions', id: 'Kualitas: template inspeksi, inspeksi, cacat, dan tindakan korektif' }, done: true },
      { n: 6, scope: { en: 'Workflow: two-step approval and the audit trail', id: 'Alur kerja: persetujuan dua langkah dan jejak audit' }, done: true },
      { n: 7, scope: { en: 'Dashboard, reports and notifications: KPIs, charts, CSV export, bell', id: 'Dashboard, laporan, dan notifikasi: KPI, grafik, ekspor CSV, lonceng' }, done: true },
      { n: 8, scope: { en: 'Hardening: security, performance, accessibility, coverage', id: 'Penguatan: keamanan, performa, aksesibilitas, cakupan' }, done: true },
      { n: 9, scope: { en: 'Deployment: production Docker Compose package, CI images, backup and restore, documentation', id: 'Deployment: paket produksi Docker Compose, image CI, backup dan restore, dokumentasi' }, done: true },
    ],
    gallery: [
      { kind: 'flow', file: 'flows/demo-tour.gif', width: 1000, height: 604, caption: { en: `A 12-step tour recorded from the real app on the demo dataset: sign-in, dashboard, a failed inspection raising its defect, the approval inbox and the audit log. Demo by ${DEMO_BY}`, id: `Tur 12 langkah yang direkam dari aplikasi asli pada dataset demo: masuk, dashboard, inspeksi gagal yang memunculkan cacatnya, kotak masuk persetujuan, dan audit log. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/dashboard.png', width: 1280, height: 2355, caption: { en: `Dashboard: KPIs with their formulas, trends and the defect breakdown. Demo by ${DEMO_BY}`, id: `Dashboard: KPI beserta rumusnya, tren, dan rincian cacat. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/production-orders.png', width: 1280, height: 800, caption: { en: `Production orders: server-side filters, progress and CSV export. Demo by ${DEMO_BY}`, id: `Order produksi: filter di sisi server, progres, dan ekspor CSV. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/inspection.png', width: 1280, height: 951, caption: { en: `Inspection: a failed check raises its defect in one step. Demo by ${DEMO_BY}`, id: `Inspeksi: pemeriksaan yang gagal memunculkan cacatnya dalam satu langkah. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/defect.png', width: 1280, height: 1187, caption: { en: `Defect: workflow, corrective actions and activity. Demo by ${DEMO_BY}`, id: `Cacat: alur kerja, tindakan korektif, dan aktivitas. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/approvals.png', width: 1280, height: 800, caption: { en: `Approval inbox: two-step approval with segregation of duties. Demo by ${DEMO_BY}`, id: `Kotak masuk persetujuan: persetujuan dua langkah dengan pemisahan tugas. Demo oleh ${DEMO_BY}` } },
    ],
    links: [],
  },
  {
    slug: 'ordermans',
    title: { en: 'OrderMans: Order Management System for Cafés and Restaurants', id: 'OrderMans: Sistem Manajemen Pesanan untuk Kafe dan Restoran' },
    summary: {
      en: 'Orders from the cashier, table QR codes and simulated delivery apps flow into one pipeline that reaches the kitchen, payments, cash shifts, stock and reports. The point of sale keeps selling when the internet drops and syncs afterwards. A portfolio project on a fictional brand, with an ASP.NET Core API on PostgreSQL and a React PWA.',
      id: 'Pesanan dari kasir, QR meja, dan aplikasi pesan-antar simulasi mengalir ke satu alur yang sampai ke dapur, pembayaran, shift kas, stok, dan laporan. Kasir tetap bisa berjualan saat internet putus dan menyinkronkan setelahnya. Proyek portofolio dengan merek fiktif, dengan API ASP.NET Core di atas PostgreSQL dan PWA React.',
    },
    state: 'done',
    status: {
      en: 'Version 1 (phases 1 to 8) and version 2 (waves 9 to 12) are built and tested. No live demo is deployed yet, and the delivery apps, WhatsApp and the AI summary are simulators or templates. Demo by Muhammad Ridhwan Habib Abdillah, on fictional data.',
      id: 'Versi 1 (fase 1 sampai 8) dan versi 2 (gelombang 9 sampai 12) sudah dibangun dan diuji. Belum ada demo langsung yang di-deploy, dan aplikasi pesan-antar, WhatsApp, serta ringkasan AI berupa simulator atau template. Demo oleh Muhammad Ridhwan Habib Abdillah, dengan data fiktif.',
    },
    role: { en: 'System Architect, System Design and Author (Muhammad Ridhwan Habib Abdillah), assisted by Claude', id: 'Arsitek Sistem, Desain Sistem, dan Penulis (Muhammad Ridhwan Habib Abdillah), dibantu Claude' },
    year: '2026',
    cover: { file: 'screenshots/pos-order-tablet.png', width: 1180, height: 820, alt: { en: 'OrderMans point of sale', id: 'Kasir OrderMans' } },
    tags: ['aspnet', 'react', 'realtime'],
    cardStack: ['ASP.NET Core', 'React', 'PostgreSQL', 'SignalR', 'Keycloak'],
    overview: {
      en: [
        'In a small café, orders arrive through many doors and are written down separately: an order pad, a point of sale, a tablet from each delivery app and a chat. Orders get lost at the peak, the kitchen does not know what comes first, stock drifts away from sales, cash is hard to reconcile and the reports are ready only after closing. OrderMans puts the doors into one flow that reaches the kitchen, the payment, the stock and the reports.',
        'It is built for cafés and casual restaurants with one to three outlets, with five kinds of users: Owner, Manager, Cashier, Kitchen and Guest. The API is a Clean Architecture monolith on .NET 10. The point of sale keeps selling offline and sends every write later through an idempotent queue, and the server stays the source of truth. It runs on a fictional demo brand with two outlets.',
      ],
      id: [
        'Di kafe kecil, pesanan datang lewat banyak pintu dan dicatat terpisah: buku catatan, kasir, satu tablet untuk tiap aplikasi pesan-antar, dan chat. Pesanan hilang saat ramai, dapur tidak tahu mana yang lebih dulu, stok menyimpang dari penjualan, kas sulit direkonsiliasi, dan laporan baru siap setelah tutup. OrderMans menyatukan semua pintu itu ke satu alur yang sampai ke dapur, pembayaran, stok, dan laporan.',
        'Sistem ini dibuat untuk kafe dan restoran kasual dengan satu sampai tiga outlet, dengan lima jenis pengguna: Owner, Manager, Cashier, Kitchen, dan Guest. API-nya adalah monolit Clean Architecture di .NET 10. Kasir tetap berjualan saat offline dan mengirim setiap penulisan nanti lewat antrean idempoten, dan server tetap menjadi sumber kebenaran. Sistem berjalan pada merek demo fiktif dengan dua outlet.',
      ],
    },
    roles: [
      { name: { en: 'Owner', id: 'Owner' }, needs: { en: 'Sees all outlets in one place: dashboard, reports with Excel export, outlets, users, devices and the audit log.', id: 'Melihat semua outlet di satu tempat: dashboard, laporan dengan ekspor Excel, outlet, pengguna, perangkat, dan audit log.' } },
      { name: { en: 'Manager', id: 'Manager' }, needs: { en: 'Approves voids, large discounts and refunds; manages prices, stock, online channels, reservations, loyalty and purchase orders.', id: 'Menyetujui pembatalan, diskon besar, dan refund; mengelola harga, stok, kanal online, reservasi, loyalti, dan purchase order.' } },
      { name: { en: 'Cashier', id: 'Cashier' }, needs: { en: 'Takes orders and payments at the point of sale, runs cash shifts and keeps selling when the internet drops.', id: 'Menerima pesanan dan pembayaran di kasir, menjalankan shift kas, dan tetap berjualan saat internet putus.' } },
      { name: { en: 'Kitchen', id: 'Kitchen' }, needs: { en: 'Follows tickets in real time per station, starts and completes them.', id: 'Mengikuti tiket secara real-time per stasiun, memulai dan menyelesaikannya.' } },
      { name: { en: 'Guest', id: 'Guest' }, needs: { en: 'Orders from the phone by scanning the table QR code, and can request a table with the public reservation form.', id: 'Memesan dari ponsel dengan memindai QR meja, dan dapat meminta meja lewat formulir reservasi publik.' } },
    ],
    features: [
      { id: 'OM-01', title: { en: 'Menu and master data', id: 'Menu dan data master' }, note: { en: 'Categories, items, modifiers, tables and prices per outlet, with Excel import and table QR PDFs.', id: 'Kategori, item, modifier, meja, dan harga per outlet, dengan impor Excel dan PDF QR meja.' } },
      { id: 'OM-02', title: { en: 'Authentication and devices', id: 'Autentikasi dan perangkat' }, note: { en: 'Keycloak sign-in, roles per outlet, a revocable device token and a cashier switch with a PIN.', id: 'Masuk dengan Keycloak, peran per outlet, token perangkat yang dapat dicabut, dan pergantian kasir dengan PIN.' } },
      { id: 'OM-03', title: { en: 'Orders and point of sale', id: 'Pesanan dan kasir' }, note: { en: 'An order state machine, a table map, modifiers, notes, held items, split and merged bills and open-price items.', id: 'State machine pesanan, peta meja, modifier, catatan, item ditahan, split dan gabung bill, serta item harga bebas.' } },
      { id: 'OM-04', title: { en: 'Kitchen display', id: 'Layar dapur' }, note: { en: 'Real-time tickets per station with timers and channel labels.', id: 'Tiket real-time per stasiun dengan timer dan label kanal.' } },
      { id: 'OM-05', title: { en: 'Payments and cash shifts', id: 'Pembayaran dan shift kas' }, note: { en: 'Cash, card and dynamic QRIS (Midtrans sandbox) with a verified, idempotent webhook; shifts with X and Z reports; refunds.', id: 'Tunai, kartu, dan QRIS dinamis (sandbox Midtrans) dengan webhook terverifikasi dan idempoten; shift dengan laporan X dan Z; refund.' } },
      { id: 'OM-06', title: { en: 'Manager approvals', id: 'Persetujuan Manager' }, note: { en: 'Voids of sent items, large discounts and refunds wait for a Manager, in real time or with a PIN on the same device.', id: 'Pembatalan item terkirim, diskon besar, dan refund menunggu Manager, secara real-time atau dengan PIN di perangkat yang sama.' } },
      { id: 'OM-07', title: { en: 'QR ordering at the table', id: 'Pesan lewat QR di meja' }, note: { en: 'The guest orders from the phone and pays at the end or pays first by QRIS, behind a signed table token.', id: 'Tamu memesan dari ponsel dan membayar di akhir atau membayar dulu lewat QRIS, dengan token meja bertanda tangan.' } },
      { id: 'OM-08', title: { en: 'Offline-first sync', id: 'Sinkronisasi offline-first' }, note: { en: 'A PWA with a local queue; every write carries an Idempotency-Key, so a reconnect does not duplicate anything.', id: 'PWA dengan antrean lokal; setiap penulisan membawa Idempotency-Key, sehingga koneksi pulih tidak menggandakan apa pun.' } },
      { id: 'OM-09', title: { en: 'Stock and recipes', id: 'Stok dan resep' }, note: { en: 'Stock as an append-only ledger, recipes, goods received, waste and counts, and low-stock warnings.', id: 'Stok sebagai buku besar append-only, resep, barang masuk, waste, dan penghitungan, serta peringatan stok rendah.' } },
      { id: 'OM-10', title: { en: 'Online channels (simulator)', id: 'Kanal online (simulator)' }, note: { en: 'Delivery-app orders through an adapter with item mapping, commission and markup; a simulator stands in for GoFood, GrabFood and ShopeeFood.', id: 'Pesanan aplikasi pesan-antar lewat adapter dengan pemetaan item, komisi, dan markup; simulator menggantikan GoFood, GrabFood, dan ShopeeFood.' } },
      { id: 'OM-11', title: { en: 'Reports and dashboard', id: 'Laporan dan dashboard' }, note: { en: 'Sales, products, peak hours, cashiers, shifts, stock and loyalty, with Excel export and print; figures reconcile with the source transactions.', id: 'Penjualan, produk, jam sibuk, kasir, shift, stok, dan loyalti, dengan ekspor Excel dan cetak; angkanya cocok dengan transaksi sumber.' } },
      { id: 'OM-12', title: { en: 'Audit log, notifications and receipts', id: 'Audit log, notifikasi, dan struk' }, note: { en: 'An audit log with before and after values, in-app notifications and printed or emailed receipts.', id: 'Audit log dengan nilai sebelum dan sesudah, notifikasi dalam aplikasi, dan struk cetak atau email.' } },
      { id: 'OM-13', title: { en: 'Loyalty and vouchers', id: 'Loyalti dan voucher' }, note: { en: 'Customers by phone with consent, a points ledger, per-outlet rates and vouchers.', id: 'Pelanggan lewat nomor telepon dengan persetujuan, buku besar poin, tarif per outlet, dan voucher.' } },
      { id: 'OM-14', title: { en: 'Table reservations', id: 'Reservasi meja' }, note: { en: 'Staff bookings and a public form with consent and a rate limit, overlap and capacity checks, and reminders.', id: 'Pemesanan oleh staf dan formulir publik dengan persetujuan dan pembatasan laju, pemeriksaan tumpang tindih dan kapasitas, serta pengingat.' } },
      { id: 'OM-15', title: { en: 'Supplier purchase orders', id: 'Purchase order pemasok' }, note: { en: 'Reorder suggestions and a PO flow with Owner approval above a limit, a PDF by email and receiving against the PO.', id: 'Saran pemesanan ulang dan alur PO dengan persetujuan Owner di atas batas, PDF lewat email, dan penerimaan terhadap PO.' } },
      { id: 'OM-16', title: { en: 'Margin report per item', id: 'Laporan margin per item' }, note: { en: 'Net sales minus ingredient cost at the cost recorded when the item was sold.', id: 'Penjualan bersih dikurangi biaya bahan pada biaya yang tercatat saat item dijual.' } },
      { id: 'OM-17', title: { en: 'Customer messages and AI summary', id: 'Pesan pelanggan dan ringkasan AI' }, note: { en: 'A capturing message simulator, and a daily summary and Owner assistant that use a template by default, labelled "Not AI (template)".', id: 'Simulator pesan yang menangkap pesan, serta ringkasan harian dan asisten Owner yang memakai template secara bawaan, berlabel "Not AI (template)".' } },
    ],
    aiFeatures: [],
    architecture: {
      intro: {
        en: 'One deployable ASP.NET Core API with four layers, one React single-page app that also serves the kitchen display and the public QR pages, Keycloak for identity and PostgreSQL for data. Dependencies point one way, and Domain depends on nothing.',
        id: 'Satu API ASP.NET Core yang dapat di-deploy dengan empat lapisan, satu aplikasi React satu halaman yang juga melayani layar dapur dan halaman QR publik, Keycloak untuk identitas, dan PostgreSQL untuk data. Dependensi satu arah, dan Domain tidak bergantung pada apa pun.',
      },
      diagrams: [
        {
          title: { en: 'Containers', id: 'Kontainer' },
          def: {
            nodes: [
              { id: 'browser', label: 'Browser: React PWA (POS, KDS, QR menu)', col: 0, row: 1, kind: 'client' },
              { id: 'api', label: 'api: ASP.NET Core .NET 10', col: 1, row: 1, kind: 'service' },
              { id: 'kc', label: 'Keycloak (OIDC + PKCE)', col: 2, row: 2, kind: 'service' },
              { id: 'pg', label: 'PostgreSQL 17', col: 2, row: 1, kind: 'data' },
              { id: 's3', label: 'S3 files (SeaweedFS locally)', col: 2, row: 0, kind: 'external' },
              { id: 'pay', label: 'Midtrans sandbox (QRIS)', col: 3, row: 0, kind: 'external' },
              { id: 'mail', label: 'Email (SMTP)', col: 3, row: 1, kind: 'external' },
              { id: 'sim', label: 'Channel and message simulators', col: 3, row: 2, kind: 'external' },
            ],
            edges: [
              { from: 'browser', to: 'api', label: 'REST + SignalR' },
              { from: 'browser', to: 'kc', label: 'sign-in' },
              { from: 'api', to: 'pg' },
              { from: 'api', to: 's3' },
              { from: 'api', to: 'pay', label: 'webhook' },
              { from: 'api', to: 'mail' },
              { from: 'api', to: 'sim' },
            ],
          },
        },
        {
          title: { en: 'Backend layers (dependencies point one way)', id: 'Lapisan backend (dependensi satu arah)' },
          def: {
            nodes: [
              { id: 'api', label: 'Api', col: 0, row: 1, kind: 'client' },
              { id: 'infra', label: 'Infrastructure', col: 2, row: 0, kind: 'external' },
              { id: 'app', label: 'Application', col: 2, row: 2, kind: 'service' },
              { id: 'domain', label: 'Domain', col: 3, row: 2, kind: 'data' },
            ],
            edges: [
              { from: 'api', to: 'infra', label: 'DI wiring' },
              { from: 'api', to: 'app', label: 'calls use cases' },
              { from: 'infra', to: 'app', label: 'implements interfaces' },
              { from: 'app', to: 'domain' },
            ],
          },
        },
      ],
      layers: [
        { name: 'OrderMans.Domain', does: { en: 'Entities, the order state machine and business invariants. No dependencies.', id: 'Entitas, state machine pesanan, dan invarian bisnis. Tanpa dependensi.' }, dependsOn: { en: 'Nothing', id: 'Tidak ada' } },
        { name: 'OrderMans.Application', does: { en: 'One folder per use case, validation and the pricing rules. Reaches the outside only through interfaces such as IPaymentGateway, IFileStorage, IEmailSender and IClock. No mediator library.', id: 'Satu folder per use case, validasi, dan aturan harga. Menjangkau dunia luar hanya lewat antarmuka seperti IPaymentGateway, IFileStorage, IEmailSender, dan IClock. Tanpa library mediator.' }, dependsOn: { en: 'Domain', id: 'Domain' } },
        { name: 'OrderMans.Infrastructure', does: { en: 'EF Core with Npgsql, migrations, the audit interceptor, S3, Midtrans, email, PDF and Excel, and the Hangfire jobs.', id: 'EF Core dengan Npgsql, migrasi, interceptor audit, S3, Midtrans, email, PDF dan Excel, serta job Hangfire.' }, dependsOn: { en: 'Application', id: 'Application' } },
        { name: 'OrderMans.Api', does: { en: 'Minimal API endpoints, the SignalR hubs (Kitchen, Pos, Table, Notifications), error handling and security headers.', id: 'Endpoint Minimal API, hub SignalR (Kitchen, Pos, Table, Notifications), penanganan error, dan header keamanan.' }, dependsOn: { en: 'Infrastructure, Application', id: 'Infrastructure, Application' } },
      ],
    },
    qualityGoals: [
      { goal: { en: 'Responsiveness', id: 'Responsivitas' }, target: { en: 'An order reaches the kitchen display in under 2 seconds (p95); adding an item at the point of sale in under 200 ms', id: 'Pesanan sampai ke layar dapur dalam kurang dari 2 detik (p95); menambah item di kasir kurang dari 200 ms' }, response: { en: 'The cart is a draft on the device, SignalR pushes tickets, and the Playwright test with two browser contexts measures the delay', id: 'Keranjang berupa draf di perangkat, SignalR mendorong tiket, dan tes Playwright dengan dua konteks browser mengukur jedanya' } },
      { goal: { en: 'Data integrity', id: 'Integritas data' }, target: { en: 'No order or payment is lost or duplicated, and report figures equal the source transactions', id: 'Tidak ada pesanan atau pembayaran yang hilang atau ganda, dan angka laporan sama dengan transaksi sumber' }, response: { en: 'Every device write goes through one queue with an Idempotency-Key, stock changes are append-only rows, money is whole rupiah, and reconciliation tests compare reports with random data', id: 'Setiap penulisan perangkat lewat satu antrean dengan Idempotency-Key, perubahan stok berupa baris append-only, uang berupa rupiah utuh, dan tes rekonsiliasi membandingkan laporan dengan data acak' } },
      { goal: { en: 'Security and privacy', id: 'Keamanan dan privasi' }, target: { en: 'Authorization in the backend on every endpoint; no secrets in the repository; minimal customer data', id: 'Otorisasi di backend pada setiap endpoint; tidak ada rahasia di repositori; data pelanggan minimal' }, response: { en: 'A role policy on every endpoint plus a per-outlet role check, a 15-minute device JWT, rate limits, signed table tokens and verified webhooks, and consent before a phone number is kept', id: 'Kebijakan peran di setiap endpoint ditambah pemeriksaan peran per outlet, JWT perangkat 15 menit, pembatasan laju, token meja bertanda tangan, webhook terverifikasi, dan persetujuan sebelum nomor telepon disimpan' } },
      { goal: { en: 'Accessibility', id: 'Aksesibilitas' }, target: { en: 'WCAG AA contrast and touch targets of at least 44 px (56 px for the main POS and kitchen buttons)', id: 'Kontras WCAG AA dan target sentuh minimal 44 px (56 px untuk tombol utama kasir dan dapur)' }, response: { en: 'Large touch targets for the tablet, strong status colours on the kitchen display, and Lighthouse accessibility of 100 on the public pages', id: 'Target sentuh besar untuk tablet, warna status yang kuat di layar dapur, dan aksesibilitas Lighthouse 100 pada halaman publik' } },
      { goal: { en: 'Testability', id: 'Kemampuan diuji' }, target: { en: 'Line coverage of at least 70% and three integration tests per endpoint', id: 'Cakupan baris minimal 70% dan tiga tes integrasi per endpoint' }, response: { en: 'The latest full backend run passed 280 Domain, 83 Application and 589 API tests with none failing, plus Vitest and Playwright on the real stack; CI is the reference', id: 'Eksekusi backend penuh terakhir lulus 280 tes Domain, 83 Application, dan 589 API tanpa yang gagal, ditambah Vitest dan Playwright pada stack asli; CI adalah acuannya' } },
      { goal: { en: 'Operability', id: 'Kemudahan operasi' }, target: { en: 'A reviewer can run the whole stack from a clean machine', id: 'Peninjau dapat menjalankan seluruh stack dari mesin bersih' }, response: { en: 'Docker Compose for PostgreSQL, Keycloak, SeaweedFS and Mailpit, one-click demo sign-in per role, 30 days of demo history and health checks; the production files were validated statically only', id: 'Docker Compose untuk PostgreSQL, Keycloak, SeaweedFS, dan Mailpit, masuk demo satu klik per peran, riwayat demo 30 hari, dan health check; berkas produksi baru divalidasi secara statis' } },
    ],
    design: [
      {
        title: { en: 'Security and authorization', id: 'Keamanan dan otorisasi' },
        body: {
          en: [
            'Keycloak only authenticates (ADR-010). The roles per outlet live in the application database, so a person can be a Manager at one outlet and only a Cashier at another. Authorization has two layers: a role policy on every endpoint, and a check in Application that the role applies to the target outlet.',
            'POS and kitchen devices use a revocable device token, exchanged for a 15-minute device JWT, and cashiers switch with a PIN (ADR-009). The PIN, public endpoints and webhooks are rate limited, webhook signatures are verified and table tokens are signed.',
          ],
          id: [
            'Keycloak hanya mengautentikasi (ADR-010). Peran per outlet berada di database aplikasi, sehingga seseorang bisa menjadi Manager di satu outlet dan hanya Cashier di outlet lain. Otorisasi punya dua lapisan: kebijakan peran di setiap endpoint, dan pemeriksaan di Application bahwa peran itu berlaku untuk outlet tujuan.',
            'Perangkat kasir dan dapur memakai token perangkat yang dapat dicabut, ditukar dengan JWT perangkat 15 menit, dan kasir berganti dengan PIN (ADR-009). PIN, endpoint publik, dan webhook dibatasi lajunya, tanda tangan webhook diverifikasi, dan token meja ditandatangani.',
          ],
        },
      },
      {
        title: { en: 'Offline-first sync', id: 'Sinkronisasi offline-first' },
        body: {
          en: [
            'The point of sale is a PWA. A cart lives on the device, and every change goes into a local queue that sends it to the normal REST endpoint with an Idempotency-Key (ADR-004). A reconnect replays the queue without duplicates, and the server stays the source of truth.',
            'Two actions can be approved by a Manager offline, a void of sent items and a discount above the threshold, with a PIN proof that the server checks on sync. The residual risk of PIN guessing on a stolen tablet is written down in ADR-011.',
          ],
          id: [
            'Kasir adalah PWA. Keranjang berada di perangkat, dan setiap perubahan masuk ke antrean lokal yang mengirimnya ke endpoint REST biasa dengan Idempotency-Key (ADR-004). Koneksi pulih memutar ulang antrean tanpa duplikat, dan server tetap menjadi sumber kebenaran.',
            'Dua aksi dapat disetujui Manager secara offline, pembatalan item terkirim dan diskon di atas ambang, dengan bukti PIN yang diperiksa server saat sinkronisasi. Risiko sisa tebakan PIN pada tablet yang dicuri ditulis di ADR-011.',
          ],
        },
      },
      {
        title: { en: 'Orders, payments and money', id: 'Pesanan, pembayaran, dan uang' },
        body: {
          en: [
            'An order moves through a state machine in the Domain, and order, payment and item status are kept apart (ADR-003). Totals are computed in one place only, `OrderPricing`, in whole rupiah.',
            'Payments sit behind `IPaymentGateway`, with the Midtrans sandbox for dynamic QRIS and a verified, idempotent webhook (ADR-006). Stock is a ledger of append-only movements with a cached balance (ADR-005), and a margin report uses the cost recorded at the time of sale.',
          ],
          id: [
            'Pesanan bergerak lewat state machine di Domain, dan status pesanan, pembayaran, serta item dipisahkan (ADR-003). Total dihitung di satu tempat saja, `OrderPricing`, dalam rupiah utuh.',
            'Pembayaran berada di balik `IPaymentGateway`, dengan sandbox Midtrans untuk QRIS dinamis dan webhook yang terverifikasi dan idempoten (ADR-006). Stok adalah buku besar pergerakan append-only dengan saldo ter-cache (ADR-005), dan laporan margin memakai biaya yang tercatat saat penjualan.',
          ],
        },
      },
      {
        title: { en: 'Real-time events and background jobs', id: 'Event real-time dan job latar' },
        body: {
          en: [
            'SignalR has four hubs: Kitchen, Pos, Table and Notifications. Events are sent only after `SaveChanges` succeeds, so a screen never shows something that was not saved.',
            'Hangfire runs nine recurring jobs, for example the daily summaries, email and message outboxes with retries, the expiry of unaccepted channel orders, the check of waiting QRIS charges, reservation reminders and low-stock warnings.',
          ],
          id: [
            'SignalR punya empat hub: Kitchen, Pos, Table, dan Notifications. Event dikirim hanya setelah `SaveChanges` berhasil, sehingga layar tidak pernah menampilkan sesuatu yang belum tersimpan.',
            'Hangfire menjalankan sembilan job berkala, misalnya ringkasan harian, outbox email dan pesan dengan percobaan ulang, kedaluwarsa pesanan kanal yang tidak diterima, pemeriksaan tagihan QRIS yang menunggu, pengingat reservasi, dan peringatan stok rendah.',
          ],
        },
      },
      {
        title: { en: 'Hardening and testing', id: 'Penguatan dan pengujian' },
        body: {
          en: [
            'The latest full backend run passed 280 Domain, 83 Application and 589 API integration tests with none failing; 30 more need Docker and run in CI. Tests that need PostgreSQL start it with Testcontainers. Per-wave scripts against the real stack (PostgreSQL, Keycloak and the API) and independent SQL checks confirm that report figures equal the source transactions.',
            'The web has Vitest per folder and Playwright specs against the real stack. The README states that the whole Vitest suite was not reported green in one local run on a small machine, so CI is the reference.',
          ],
          id: [
            'Eksekusi backend penuh terakhir lulus 280 tes Domain, 83 Application, dan 589 tes integrasi API tanpa yang gagal; 30 lainnya butuh Docker dan berjalan di CI. Tes yang butuh PostgreSQL menyalakannya dengan Testcontainers. Skrip per gelombang pada stack asli (PostgreSQL, Keycloak, dan API) serta pemeriksaan SQL independen memastikan angka laporan sama dengan transaksi sumber.',
            'Web punya Vitest per folder dan spec Playwright pada stack asli. README menyatakan bahwa seluruh suite Vitest belum dilaporkan hijau dalam satu eksekusi lokal di mesin kecil, sehingga CI adalah acuannya.',
          ],
        },
      },
      {
        title: { en: 'Deployment', id: 'Deployment' },
        body: {
          en: [
            'The production files are a Docker Compose stack with Caddy for HTTPS and security headers, and backup scripts, with a runbook that includes a small AWS EC2 instance. They were validated statically only: the images were not built and the production stack was not run end to end on the development machine. No live demo is deployed yet.',
          ],
          id: [
            'Berkas produksi berupa stack Docker Compose dengan Caddy untuk HTTPS dan header keamanan, serta skrip backup, dengan runbook yang mencakup instance AWS EC2 kecil. Berkas itu baru divalidasi secara statis: image belum dibangun dan stack produksi belum dijalankan dari ujung ke ujung di mesin pengembangan. Belum ada demo langsung yang di-deploy.',
          ],
        },
      },
      {
        title: { en: 'Known limitations', id: 'Keterbatasan yang diketahui' },
        body: {
          en: [
            'The project lists what it does not do. Not built, on purpose: multi-tenant SaaS (designed in ADR-012), a retail version, official GoFood, GrabFood and ShopeeFood integration, direct thermal-printer printing, a real WhatsApp provider, a check of the AI adapter against a real provider and a first-run setup outside demo mode (F-25, planned), so the supported use today is demo mode.',
            'Known gaps: Lighthouse performance on the public pages is 83 (landing) and 86 (QR menu), below the target of 90, measured on a small machine; the Indonesian texts were not reviewed by a native speaker; and a stolen tablet keeps the PIN-guessing risk recorded in ADR-011.',
          ],
          id: [
            'Proyek mencantumkan yang tidak dikerjakannya. Sengaja tidak dibangun: SaaS multi-tenant (dirancang di ADR-012), versi retail, integrasi resmi GoFood, GrabFood, dan ShopeeFood, pencetakan langsung ke printer termal, penyedia WhatsApp sungguhan, pengecekan adapter AI terhadap penyedia sungguhan, dan pengaturan awal di luar mode demo (F-25, direncanakan), sehingga pemakaian yang didukung saat ini adalah mode demo.',
            'Celah yang diketahui: performa Lighthouse pada halaman publik 83 (landing) dan 86 (menu QR), di bawah target 90, diukur di mesin kecil; teks bahasa Indonesia belum ditinjau penutur asli; dan tablet yang dicuri tetap memiliki risiko tebakan PIN yang dicatat di ADR-011.',
          ],
        },
      },
    ],
    dataModules: [],
    decisions: [
      { id: 'ADR-001', title: { en: 'No mediator pattern', id: 'Tanpa pola mediator' }, summary: { en: 'Endpoints call Application use cases directly; no mediator library.', id: 'Endpoint memanggil use case Application secara langsung; tanpa library mediator.' } },
      { id: 'ADR-002', title: { en: 'Minimal API instead of controllers', id: 'Minimal API, bukan controller' }, summary: { en: 'Endpoints are plain functions, grouped by feature.', id: 'Endpoint berupa fungsi biasa, dikelompokkan per fitur.' } },
      { id: 'ADR-003', title: { en: 'Order state machine', id: 'State machine pesanan' }, summary: { en: 'The order lifecycle lives in the Domain; order, payment and item status are split.', id: 'Siklus pesanan berada di Domain; status pesanan, pembayaran, dan item dipisahkan.' } },
      { id: 'ADR-004', title: { en: 'Offline-first with an idempotent queue', id: 'Offline-first dengan antrean idempoten' }, summary: { en: 'Every device write goes through a local queue to the normal endpoint; the server is the source of truth.', id: 'Setiap penulisan perangkat lewat antrean lokal ke endpoint biasa; server adalah sumber kebenaran.' } },
      { id: 'ADR-005', title: { en: 'Stock as a ledger', id: 'Stok sebagai buku besar' }, summary: { en: 'Append-only StockMovement rows with a cached balance.', id: 'Baris StockMovement append-only dengan saldo ter-cache.' } },
      { id: 'ADR-006', title: { en: 'Payments behind IPaymentGateway', id: 'Pembayaran di balik IPaymentGateway' }, summary: { en: 'Midtrans sandbox for QRIS with verified webhooks; a real provider is an adapter change.', id: 'Sandbox Midtrans untuk QRIS dengan webhook terverifikasi; penyedia sungguhan cukup mengganti adapter.' } },
      { id: 'ADR-007', title: { en: 'Online channel simulator', id: 'Simulator kanal online' }, summary: { en: 'Delivery apps are simulated behind an adapter interface.', id: 'Aplikasi pesan-antar disimulasikan di balik antarmuka adapter.' } },
      { id: 'ADR-008', title: { en: 'PostgreSQL instead of SQL Server', id: 'PostgreSQL, bukan SQL Server' }, summary: { en: 'PostgreSQL 17 with EF Core and Npgsql.', id: 'PostgreSQL 17 dengan EF Core dan Npgsql.' } },
      { id: 'ADR-009', title: { en: 'Device token and PIN switch', id: 'Token perangkat dan pergantian PIN' }, summary: { en: 'A revocable device token, an opener login and a cashier switch with a PIN.', id: 'Token perangkat yang dapat dicabut, login pembuka, dan pergantian kasir dengan PIN.' } },
      { id: 'ADR-010', title: { en: 'Roles per outlet in the app database', id: 'Peran per outlet di database aplikasi' }, summary: { en: 'Keycloak authenticates only; the roles per outlet are stored in the application.', id: 'Keycloak hanya mengautentikasi; peran per outlet disimpan di aplikasi.' } },
      { id: 'ADR-011', title: { en: 'Offline manager PIN override', id: 'Override PIN manager offline' }, summary: { en: 'Two actions only, with the residual risk written down.', id: 'Hanya dua aksi, dengan risiko sisa yang dituliskan.' } },
      { id: 'ADR-012', title: { en: 'Multi-tenant design (proposed, not built)', id: 'Desain multi-tenant (diusulkan, belum dibangun)' }, summary: { en: 'A design for several businesses on one installation; no code.', id: 'Rancangan untuk beberapa bisnis dalam satu instalasi; tanpa kode.' } },
    ],
    stackGroups: [
      { group: { en: 'Backend', id: 'Backend' }, items: ['C#', '.NET 10', 'ASP.NET Core Minimal API', 'Clean Architecture', 'FluentValidation', 'Midtrans Core API (sandbox)', 'QuestPDF', 'ClosedXML', 'MailKit', 'Serilog', 'OpenAPI', 'Scalar'] },
      { group: { en: 'Frontend', id: 'Frontend' }, items: ['React 19', 'TypeScript', 'Vite (PWA)', 'Dexie (IndexedDB)', 'TanStack Query', 'Zustand', 'react-i18next', 'Tailwind CSS', 'shadcn/ui', 'Recharts'] },
      { group: { en: 'Data and files', id: 'Data dan berkas' }, items: ['PostgreSQL 17', 'Entity Framework Core 10', 'Npgsql', 'AWSSDK.S3', 'SeaweedFS (S3, local)'] },
      { group: { en: 'Identity, real time and jobs', id: 'Identitas, real time, dan job' }, items: ['Keycloak 26', 'OpenID Connect with PKCE', 'SignalR', 'Hangfire (PostgreSQL storage)'] },
      { group: { en: 'Testing', id: 'Pengujian' }, items: ['xUnit', 'Testcontainers', 'Vitest', 'Playwright'] },
      { group: { en: 'Delivery', id: 'Pengiriman' }, items: ['Docker', 'Docker Compose', 'Caddy', 'GitHub Actions', 'Mailpit (local)'] },
    ],
    highlights: {
      en: [
        'One flow for every door: orders from the cashier, table QR codes and simulated delivery apps reach the kitchen, payments, cash shifts, stock and reports.',
        'Offline-first point of sale: a local queue with an Idempotency-Key per write, so selling continues without internet and a reconnect creates no duplicates.',
        'Two-layer authorization with roles per outlet, a revocable device token with a PIN switch, and a Manager approval for voids, large discounts and refunds.',
        'Honest about what is real: the delivery apps, WhatsApp and the AI summary are simulators or templates, QRIS uses the Midtrans sandbox, and the page lists the gaps that remain.',
        'The latest full backend run passed 280 Domain, 83 Application and 589 API integration tests with none failing, on top of per-wave scripts against the real stack.',
        'Documentation in English and Indonesian: a PRD, system design with generated diagrams, 12 decision records, a technical Q&A, a deployment runbook and a roadmap of what is not built.',
      ],
      id: [
        'Satu alur untuk setiap pintu: pesanan dari kasir, QR meja, dan aplikasi pesan-antar simulasi sampai ke dapur, pembayaran, shift kas, stok, dan laporan.',
        'Kasir offline-first: antrean lokal dengan Idempotency-Key per penulisan, sehingga berjualan berlanjut tanpa internet dan koneksi pulih tidak membuat duplikat.',
        'Otorisasi dua lapisan dengan peran per outlet, token perangkat yang dapat dicabut dengan pergantian PIN, dan persetujuan Manager untuk pembatalan, diskon besar, dan refund.',
        'Jujur tentang yang nyata: aplikasi pesan-antar, WhatsApp, dan ringkasan AI berupa simulator atau template, QRIS memakai sandbox Midtrans, dan halaman ini mencantumkan celah yang tersisa.',
        'Eksekusi backend penuh terakhir lulus 280 tes Domain, 83 Application, dan 589 tes integrasi API tanpa yang gagal, selain skrip per gelombang pada stack asli.',
        'Dokumentasi dalam bahasa Inggris dan Indonesia: PRD, desain sistem dengan diagram yang dihasilkan, 12 catatan keputusan, tanya jawab teknis, runbook deployment, dan peta jalan hal yang belum dibangun.',
      ],
    },
    docs: [],
    phases: [
      { n: 1, scope: { en: 'Foundation: solution, Docker Compose, authentication, devices, audit log, idempotency', id: 'Fondasi: solusi, Docker Compose, autentikasi, perangkat, audit log, idempotensi' }, done: true },
      { n: 2, scope: { en: 'Menu and settings: items, modifiers, tables, prices per outlet, Excel import, outlets and users', id: 'Menu dan pengaturan: item, modifier, meja, harga per outlet, impor Excel, outlet, dan pengguna' }, done: true },
      { n: 3, scope: { en: 'Orders, kitchen and approvals: point of sale, kitchen display, Manager approvals, PIN switch', id: 'Pesanan, dapur, dan persetujuan: kasir, layar dapur, persetujuan Manager, pergantian PIN' }, done: true },
      { n: 4, scope: { en: 'Payments and shifts: cash, card, QRIS, split bills, refunds, X and Z reports', id: 'Pembayaran dan shift: tunai, kartu, QRIS, split bill, refund, laporan X dan Z' }, done: true },
      { n: 5, scope: { en: 'QR ordering and offline: table QR ordering, offline-first sync, PWA cold start', id: 'Pesan lewat QR dan offline: pemesanan QR meja, sinkronisasi offline-first, cold start PWA' }, done: true },
      { n: 6, scope: { en: 'Stock and reports: ledger, recipes, counts, reports, dashboard, Excel export', id: 'Stok dan laporan: buku besar, resep, penghitungan, laporan, dashboard, ekspor Excel' }, done: true },
      { n: 7, scope: { en: 'Online channels and polish: channel simulator, email receipts, landing page, demo reset', id: 'Kanal online dan penyempurnaan: simulator kanal, struk email, halaman landing, reset demo' }, done: true },
      { n: 8, scope: { en: 'Release preparation: production files, generated documentation, automated screenshots and flow animations', id: 'Persiapan rilis: berkas produksi, dokumentasi yang dihasilkan, tangkapan layar otomatis, dan animasi alur' }, done: true },
      { n: 9, scope: { en: 'Version 2 (waves 9 to 12): open-price items, merged bills, offline PIN override, loyalty, reservations, messages, purchase orders, margin report, AI summary', id: 'Versi 2 (gelombang 9 sampai 12): item harga bebas, gabung bill, override PIN offline, loyalti, reservasi, pesan, purchase order, laporan margin, ringkasan AI' }, done: true },
    ],
    gallery: [
      { kind: 'flow', file: 'flows/dine-in-payment.gif', width: 760, height: 562, caption: { en: `Dine-in order through payment. A frame sequence made from real screenshots, not a screen recording. Demo by ${DEMO_BY}`, id: `Pesanan makan di tempat sampai pembayaran. Urutan bingkai dari tangkapan layar asli, bukan rekaman layar. Demo oleh ${DEMO_BY}` } },
      { kind: 'flow', file: 'flows/qr-pay-first.gif', width: 560, height: 1246, caption: { en: `QR order at the table, paying first. Demo by ${DEMO_BY}`, id: `Pesan lewat QR di meja, membayar dulu. Demo oleh ${DEMO_BY}` } },
      { kind: 'flow', file: 'flows/void-with-approval.gif', width: 760, height: 562, caption: { en: `Void of a sent item with Manager approval. Demo by ${DEMO_BY}`, id: `Pembatalan item terkirim dengan persetujuan Manager. Demo oleh ${DEMO_BY}` } },
      { kind: 'flow', file: 'flows/offline-sync.gif', width: 760, height: 562, caption: { en: `Offline cash sale, then sync without duplicates. Demo by ${DEMO_BY}`, id: `Penjualan tunai offline, lalu sinkronisasi tanpa duplikat. Demo oleh ${DEMO_BY}` } },
      { kind: 'flow', file: 'flows/online-channel-order.gif', width: 760, height: 562, caption: { en: `Delivery-app order (simulated) accepted and handed over. Demo by ${DEMO_BY}`, id: `Pesanan aplikasi pesan-antar (simulasi) diterima dan diserahkan. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/pos-order-tablet.png', width: 1180, height: 820, caption: { en: `Point of sale: a cart with the menu grid. Demo by ${DEMO_BY}`, id: `Kasir: keranjang dengan grid menu. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/kds-tablet.png', width: 1180, height: 820, caption: { en: `Kitchen display: tickets, timers and channel labels. Demo by ${DEMO_BY}`, id: `Layar dapur: tiket, timer, dan label kanal. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/payment-tablet.png', width: 1180, height: 820, caption: { en: `Taking a cash payment with the change shown. Demo by ${DEMO_BY}`, id: `Menerima pembayaran tunai dengan kembalian ditampilkan. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/approvals-desktop.png', width: 1440, height: 900, caption: { en: `Approvals: a Manager decides voids, discounts and refunds. Demo by ${DEMO_BY}`, id: `Persetujuan: Manager memutuskan pembatalan, diskon, dan refund. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/dashboard-desktop.png', width: 1440, height: 900, caption: { en: `Owner dashboard: KPIs against the previous period and net sales per day. Demo by ${DEMO_BY}`, id: `Dashboard Owner: KPI dibanding periode sebelumnya dan penjualan bersih per hari. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/margin-report-desktop.png', width: 1440, height: 900, caption: { en: `Margin report per item at the cost recorded when it was sold. Demo by ${DEMO_BY}`, id: `Laporan margin per item pada biaya yang tercatat saat dijual. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/stock-desktop.png', width: 1440, height: 900, caption: { en: `Stock balances with the reorder target. Demo by ${DEMO_BY}`, id: `Saldo stok dengan target pemesanan ulang. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/qr-menu-mobile.png', width: 780, height: 1688, caption: { en: `The table QR menu on a phone. Demo by ${DEMO_BY}`, id: `Menu QR meja di ponsel. Demo oleh ${DEMO_BY}` } },
    ],
    links: [],
  },
  {
    slug: 'factomans',
    title: { en: 'FactoMans: Factory Machine Monitoring', id: 'FactoMans: Pemantauan Mesin Pabrik' },
    summary: {
      en: 'Machines send data over MQTT and FactoMans shows live status, OEE per machine, line and shift, vibration and temperature alarms, downtime with reasons, maintenance tickets, shift reports and over-the-air firmware updates. An AI assistant only gives suggestions that a person reviews. A portfolio project on fictional data, with an ASP.NET Core API, TimescaleDB and a React dashboard.',
      id: 'Mesin mengirim data lewat MQTT dan FactoMans menampilkan status langsung, OEE per mesin, lini, dan shift, alarm getaran dan suhu, downtime beserta alasannya, tiket perawatan, laporan shift, dan update firmware lewat udara. Asisten AI hanya memberi saran yang ditinjau orang. Proyek portofolio dengan data fiktif, dengan API ASP.NET Core, TimescaleDB, dan dasbor React.',
    },
    state: 'done',
    status: {
      en: 'All eight phases of the plan are built and tested (latest numbers from 17 December 2026). The ESP32 firmware sketch has never been compiled, no real device or public Wokwi project exists, and no live demo is deployed yet. Demo by Muhammad Ridhwan Habib Abdillah, on fictional data.',
      id: 'Kedelapan fase rencana sudah dibangun dan diuji (angka terbaru per 17 Desember 2026). Sketsa firmware ESP32 belum pernah dikompilasi, belum ada perangkat nyata atau proyek Wokwi publik, dan belum ada demo langsung yang di-deploy. Demo oleh Muhammad Ridhwan Habib Abdillah, dengan data fiktif.',
    },
    role: { en: 'System Architect, System Design and Author (Muhammad Ridhwan Habib Abdillah), assisted by Claude', id: 'Arsitek Sistem, Desain Sistem, dan Penulis (Muhammad Ridhwan Habib Abdillah), dibantu Claude' },
    year: '2026',
    cover: { file: 'screenshots/floor.png', width: 1280, height: 1705, alt: { en: 'FactoMans factory floor', id: 'Lantai produksi FactoMans' } },
    tags: ['aspnet', 'react', 'realtime', 'embedded', 'data'],
    cardStack: ['ASP.NET Core', 'MQTT', 'TimescaleDB', 'React', 'Keycloak'],
    overview: {
      en: [
        'In a plant, a machine stops and the first sign is often a person walking by. Vibration creeps up for days before a bearing fails, the downtime reason is written on paper afterwards, and the OEE of a shift is worked out in a spreadsheet the next day. FactoMans reads the machines continuously and puts status, OEE, alarms, downtime and maintenance in one place, with the same numbers on the dashboard, in the API and in the shift report.',
        'It is built for one plant with several lines and five roles, from the operator who picks a downtime reason to the manager who reads OEE and archived reports. Devices (an ESP32 or the simulator) publish telemetry over MQTT with TLS, one account per device. The system only reads the machines and never controls them. It runs on fictional data, with 12 virtual machines and a "worn bearing" story.',
      ],
      id: [
        'Di pabrik, mesin berhenti dan tanda pertamanya sering kali orang yang kebetulan lewat. Getaran naik pelan selama berhari-hari sebelum bearing rusak, alasan downtime ditulis di kertas sesudahnya, dan OEE satu shift dihitung di spreadsheet keesokan harinya. FactoMans membaca mesin terus-menerus dan menyatukan status, OEE, alarm, downtime, dan perawatan di satu tempat, dengan angka yang sama di dasbor, di API, dan di laporan shift.',
        'Sistem ini dibuat untuk satu pabrik dengan beberapa lini dan lima peran, dari operator yang memilih alasan downtime sampai manager yang membaca OEE dan arsip laporan. Perangkat (ESP32 atau simulator) menerbitkan telemetry lewat MQTT dengan TLS, satu akun per perangkat. Sistem hanya membaca mesin dan tidak pernah mengendalikannya. Sistem berjalan pada data fiktif, dengan 12 mesin virtual dan cerita "bearing aus".',
      ],
    },
    roles: [
      { name: { en: 'Operator', id: 'Operator' }, needs: { en: 'Picks the downtime reason and records rejected units at the machine.', id: 'Memilih alasan downtime dan mencatat unit reject di mesin.' } },
      { name: { en: 'Technician', id: 'Technician' }, needs: { en: 'Acknowledges alarms, opens and closes maintenance tickets and reads a machine history.', id: 'Meng-acknowledge alarm, membuat dan menutup tiket perawatan, dan membaca riwayat mesin.' } },
      { name: { en: 'Supervisor', id: 'Supervisor' }, needs: { en: 'Follows the lines they are assigned to and reads the shift reports.', id: 'Memantau lini yang ditugaskan dan membaca laporan shift.' } },
      { name: { en: 'Manager', id: 'Manager' }, needs: { en: 'Reads OEE and trends across the plant, the report archive and the AI assistant, and creates TV screens.', id: 'Membaca OEE dan tren di seluruh pabrik, arsip laporan, dan asisten AI, serta membuat layar TV.' } },
      { name: { en: 'Admin', id: 'Admin' }, needs: { en: 'Manages master data, devices, firmware, alarm thresholds and reads the audit log.', id: 'Mengelola data master, perangkat, firmware, ambang alarm, dan membaca audit log.' } },
    ],
    features: [
      { id: 'FM-01', title: { en: 'Master data', id: 'Data master' }, note: { en: 'Plant, lines, machines with an ideal cycle time, shifts (including a night shift past midnight), reasons, thresholds and Excel import.', id: 'Pabrik, lini, mesin dengan ideal cycle time, shift (termasuk shift malam melewati tengah malam), alasan, ambang, dan impor Excel.' } },
      { id: 'FM-02', title: { en: 'Sign-in and roles', id: 'Masuk dan peran' }, note: { en: 'Keycloak (OIDC with PKCE), five roles, data limited to the user’s lines, and read-only display tokens for TVs.', id: 'Keycloak (OIDC dengan PKCE), lima peran, data dibatasi ke lini pengguna, dan token tampilan read-only untuk TV.' } },
      { id: 'FM-03', title: { en: 'Devices and MQTT', id: 'Perangkat dan MQTT' }, note: { en: 'A broker account per device that is shown once, TLS and ACL, telemetry every 2 seconds, idempotent by sequence, restart detection and store-and-forward.', id: 'Akun broker per perangkat yang tampil sekali, TLS dan ACL, telemetry tiap 2 detik, idempoten per urutan, deteksi restart, dan store-and-forward.' } },
      { id: 'FM-04', title: { en: 'Live status and dashboard', id: 'Status langsung dan dasbor' }, note: { en: 'Running, Idle, Down and Offline, machine cards updated by SignalR and an andon screen for a big TV.', id: 'Running, Idle, Down, dan Offline, kartu mesin yang diperbarui lewat SignalR, dan layar andon untuk TV besar.' } },
      { id: 'FM-05', title: { en: 'OEE', id: 'OEE' }, note: { en: 'Availability, performance, quality and OEE per machine, line, plant and shift, finalised when the shift ends, from one calculator used everywhere.', id: 'Availability, performance, quality, dan OEE per mesin, lini, pabrik, dan shift, difinalkan saat shift selesai, dari satu kalkulator yang dipakai di mana-mana.' } },
      { id: 'FM-06', title: { en: 'Downtime', id: 'Downtime' }, note: { en: 'One record per Down period, a reason chosen by a person, a flag when there is no reason after 15 minutes, manual rejects and a Pareto chart.', id: 'Satu catatan per periode Down, alasan dipilih orang, penanda bila tanpa alasan setelah 15 menit, reject manual, dan grafik Pareto.' } },
      { id: 'FM-07', title: { en: 'Alarms', id: 'Alarm' }, note: { en: 'Temperature, warning and critical vibration, Offline, Down without a reason and statistical anomalies, with hysteresis so they do not flicker, and email for critical alarms.', id: 'Suhu, getaran peringatan dan kritis, Offline, Down tanpa alasan, dan anomali statistik, dengan histeresis agar tidak berkedip, serta email untuk alarm kritis.' } },
      { id: 'FM-08', title: { en: 'Machine history', id: 'Riwayat mesin' }, note: { en: 'Charts of temperature, vibration and output with downtime bands, alarm markers and Excel export, from per-minute summaries kept for a year.', id: 'Grafik suhu, getaran, dan produksi dengan band downtime, penanda alarm, dan ekspor Excel, dari ringkasan per menit yang disimpan satu tahun.' } },
      { id: 'FM-09', title: { en: 'Maintenance tickets', id: 'Tiket perawatan' }, note: { en: 'Created from an alarm or by hand, with a status flow, an action note, MTTR and MTBF.', id: 'Dibuat dari alarm atau manual, dengan alur status, catatan tindakan, MTTR, dan MTBF.' } },
      { id: 'FM-10', title: { en: 'Shift reports', id: 'Laporan shift' }, note: { en: 'PDF and Excel with the same figures as the dashboard, created again on demand, made automatically when a shift ends and archived.', id: 'PDF dan Excel dengan angka yang sama seperti dasbor, dibuat ulang kapan saja, dibuat otomatis saat shift selesai dan diarsipkan.' } },
      { id: 'FM-11', title: { en: 'Simulator', id: 'Simulator' }, note: { en: '12 virtual machines with behaviour profiles, a "worn bearing" story and a load test of 200 machines.', id: '12 mesin virtual dengan profil perilaku, cerita "bearing aus", dan uji beban 200 mesin.' } },
      { id: 'FM-12', title: { en: 'Firmware updates over the air', id: 'Update firmware lewat udara' }, note: { en: 'Upload an image, test it on one device, then roll it out to all, with the hash checked; a rollout is refused before a successful test.', id: 'Unggah image, uji di satu perangkat, lalu rollout ke semua, dengan hash diperiksa; rollout ditolak sebelum ada uji yang berhasil.' } },
      { id: 'FM-13', title: { en: 'AI assistant and root-cause drafts', id: 'Asisten AI dan draf penyebab' }, note: { en: 'Questions answered with read-only tools and drafts of an alarm’s cause, always labelled as AI and accepted or rejected by a person.', id: 'Pertanyaan dijawab dengan alat baca-saja dan draf penyebab alarm, selalu berlabel AI dan diterima atau ditolak orang.' } },
      { id: 'FM-14', title: { en: 'Audit log and email', id: 'Audit log dan email' }, note: { en: 'Who changed what and when, with the values before and after, and email for critical alarms over SMTP.', id: 'Siapa mengubah apa dan kapan, dengan nilai sebelum dan sesudah, serta email alarm kritis lewat SMTP.' } },
    ],
    aiFeatures: [],
    architecture: {
      intro: {
        en: 'Devices publish over MQTT to a broker. The API validates every message, puts it in a bounded queue and a separate worker writes batches to PostgreSQL with TimescaleDB. The React dashboard reads through REST and live updates through SignalR. Dependencies in the backend point one way, and Domain depends on nothing.',
        id: 'Perangkat menerbitkan lewat MQTT ke broker. API memvalidasi setiap pesan, memasukkannya ke antrean terbatas, dan pekerja terpisah menulis batch ke PostgreSQL dengan TimescaleDB. Dasbor React membaca lewat REST dan pembaruan langsung lewat SignalR. Dependensi di backend satu arah, dan Domain tidak bergantung pada apa pun.',
      },
      diagrams: [
        {
          title: { en: 'From the machine to the dashboard', id: 'Dari mesin ke dasbor' },
          def: {
            nodes: [
              { id: 'dev', label: 'ESP32 or simulator', col: 0, row: 1, kind: 'client' },
              { id: 'mqtt', label: 'Mosquitto (MQTT, TLS, ACL per device)', col: 1, row: 1, kind: 'service' },
              { id: 'api', label: 'api: ASP.NET Core .NET 10', col: 2, row: 1, kind: 'service' },
              { id: 'db', label: 'PostgreSQL + TimescaleDB', col: 3, row: 1, kind: 'data' },
              { id: 'web', label: 'React dashboard', col: 2, row: 0, kind: 'client' },
              { id: 'kc', label: 'Keycloak (OIDC + PKCE)', col: 3, row: 0, kind: 'service' },
              { id: 's3', label: 'S3: reports and firmware', col: 3, row: 2, kind: 'external' },
            ],
            edges: [
              { from: 'dev', to: 'mqtt', label: 'telemetry' },
              { from: 'mqtt', to: 'api', label: 'queue, batch insert' },
              { from: 'api', to: 'db' },
              { from: 'api', to: 'web', label: 'REST + SignalR' },
              { from: 'web', to: 'kc', label: 'sign-in' },
              { from: 'api', to: 's3' },
            ],
          },
        },
        {
          title: { en: 'Backend layers (dependencies point one way)', id: 'Lapisan backend (dependensi satu arah)' },
          def: {
            nodes: [
              { id: 'api', label: 'Api', col: 0, row: 1, kind: 'client' },
              { id: 'infra', label: 'Infrastructure', col: 2, row: 0, kind: 'external' },
              { id: 'app', label: 'Application', col: 2, row: 2, kind: 'service' },
              { id: 'domain', label: 'Domain', col: 3, row: 2, kind: 'data' },
            ],
            edges: [
              { from: 'api', to: 'infra', label: 'DI wiring' },
              { from: 'api', to: 'app', label: 'calls use cases' },
              { from: 'infra', to: 'app', label: 'implements interfaces' },
              { from: 'app', to: 'domain' },
            ],
          },
        },
      ],
      layers: [
        { name: 'FactoMans.Domain', does: { en: 'Entities, machine status, the OEE rules and the alarm rules. Business rules and status changes are methods of the entities. No dependencies.', id: 'Entitas, status mesin, aturan OEE, dan aturan alarm. Aturan bisnis dan perubahan status adalah method entitas. Tanpa dependensi.' }, dependsOn: { en: 'Nothing', id: 'Tidak ada' } },
        { name: 'FactoMans.Application', does: { en: 'One folder per use case, and the interfaces to the outside such as IMqttPublisher, ITelemetryStore and IAiService. Business errors are a Result<T>. No mediator library.', id: 'Satu folder per use case, dan antarmuka ke luar seperti IMqttPublisher, ITelemetryStore, dan IAiService. Galat bisnis adalah Result<T>. Tanpa library mediator.' }, dependsOn: { en: 'Domain', id: 'Domain' } },
        { name: 'FactoMans.Infrastructure', does: { en: 'EF Core, MQTT, S3, the AI providers, PDF and Excel, and the Hangfire jobs.', id: 'EF Core, MQTT, S3, penyedia AI, PDF dan Excel, dan job Hangfire.' }, dependsOn: { en: 'Application', id: 'Application' } },
        { name: 'FactoMans.Api', does: { en: 'Minimal API endpoints, one file per feature, and the SignalR hub.', id: 'Endpoint Minimal API, satu berkas per fitur, dan hub SignalR.' }, dependsOn: { en: 'Infrastructure, Application', id: 'Infrastructure, Application' } },
      ],
    },
    qualityGoals: [
      { goal: { en: 'Responsiveness', id: 'Responsivitas' }, target: { en: 'Data from a device on the dashboard in under 2 seconds', id: 'Data dari perangkat tampil di dasbor dalam kurang dari 2 detik' }, response: { en: 'Measured end to end from an MQTT publish to the change in the browser: median 173 ms, p95 203 ms, maximum 539 ms, on the same machine as the simulator', id: 'Diukur dari ujung ke ujung dari publish MQTT sampai berubah di browser: median 173 ms, p95 203 ms, maksimum 539 ms, di mesin yang sama dengan simulator' } },
      { goal: { en: 'Robustness', id: 'Ketahanan' }, target: { en: 'One bad message never stops ingestion, and nothing is lost or duplicated when a device resends', id: 'Satu pesan buruk tidak pernah menghentikan ingestion, dan tidak ada yang hilang atau ganda saat perangkat mengirim ulang' }, response: { en: 'Validation before a bounded queue, batch inserts, an idempotent key per message and store-and-forward on the device; a load test of 200 machines for 10 minutes ran at 100 messages per second with p95 243 ms and no lost or duplicate data', id: 'Validasi sebelum antrean terbatas, insert per batch, kunci idempoten per pesan, dan store-and-forward di perangkat; uji beban 200 mesin selama 10 menit berjalan pada 100 pesan per detik dengan p95 243 ms dan tanpa data hilang atau ganda' } },
      { goal: { en: 'Security and privacy', id: 'Keamanan dan privasi' }, target: { en: 'Every device has its own credentials limited to its topics; access is checked in the backend', id: 'Setiap perangkat punya kredensial sendiri yang dibatasi ke topiknya; akses diperiksa di backend' }, response: { en: 'TLS and an ACL per device on the broker, Keycloak for people, a role policy on every endpoint plus a check of the user’s lines in Application, and rate limits', id: 'TLS dan ACL per perangkat di broker, Keycloak untuk orang, kebijakan peran di setiap endpoint ditambah pemeriksaan lini pengguna di Application, dan pembatasan laju' } },
      { goal: { en: 'Accessibility', id: 'Aksesibilitas' }, target: { en: 'Status is never shown by colour alone, and contrast is enough', id: 'Status tidak pernah ditunjukkan hanya dengan warna, dan kontras cukup' }, response: { en: 'Icon and text with every status colour; axe found no violation on 18 pages, a contrast scan failed no text element, and no page overflows at 360 px', id: 'Ikon dan teks bersama setiap warna status; axe tidak menemukan pelanggaran di 18 halaman, pindai kontras tidak menemukan teks yang gagal, dan tidak ada halaman yang meluber pada 360 px' } },
      { goal: { en: 'Testability', id: 'Kemampuan diuji' }, target: { en: 'Coverage of at least 70% and the three main flows tested end to end', id: 'Cakupan minimal 70% dan tiga alur utama diuji dari ujung ke ujung' }, response: { en: '507 API integration tests on a real database and broker, 236 domain, 31 simulator and 305 web tests; 85.7% line coverage of the backend; Playwright on the real stack', id: '507 tes integrasi API pada database dan broker nyata, 236 tes domain, 31 tes simulator, dan 305 tes web; cakupan baris backend 85,7%; Playwright pada stack nyata' } },
      { goal: { en: 'Operability', id: 'Kemudahan operasi' }, target: { en: 'A reviewer can run the whole stack from one command', id: 'Peninjau dapat menjalankan seluruh stack dari satu perintah' }, response: { en: 'A start script (F5 in VS Code) for the dependencies, API, simulator and web, a deploy package with a preflight and a smoke test, and Prometheus and Grafana dashboards', id: 'Skrip start (F5 di VS Code) untuk dependensi, API, simulator, dan web, paket deploy dengan preflight dan smoke test, serta dasbor Prometheus dan Grafana' } },
    ],
    design: [
      {
        title: { en: 'Ingestion from devices', id: 'Ingestion dari perangkat' },
        body: {
          en: [
            'MQTT was chosen over HTTP for devices (ADR-004): it is light, has a Last Will for offline detection and QoS, and lets the server push commands. The handler only validates and writes to a bounded queue; a separate worker inserts in batches (ADR-005), so a spike or a broken message does not stop anything, and no extra message broker is needed.',
            'Each message is idempotent by device, sequence number and uptime, a restart of the device is detected, and the device keeps data while the network is down and sends it later. Times are stored in UTC and converted to the plant time zone only for shifts and display.',
          ],
          id: [
            'MQTT dipilih ketimbang HTTP untuk perangkat (ADR-004): ringan, punya Last Will untuk deteksi offline dan QoS, dan memungkinkan server mendorong perintah. Penangan hanya memvalidasi dan menulis ke antrean terbatas; pekerja terpisah memasukkan per batch (ADR-005), sehingga lonjakan atau pesan rusak tidak menghentikan apa pun, dan tidak perlu message broker tambahan.',
            'Setiap pesan idempoten menurut perangkat, nomor urut, dan uptime, restart perangkat terdeteksi, dan perangkat menyimpan data saat jaringan putus lalu mengirimnya kemudian. Waktu disimpan dalam UTC dan diubah ke zona waktu pabrik hanya untuk shift dan tampilan.',
          ],
        },
      },
      {
        title: { en: 'OEE and downtime', id: 'OEE dan downtime' },
        body: {
          en: [
            'One function, `ShiftOeeCalculator`, computes OEE for the dashboard, the endpoints and the reports, so the figures always agree. A line adds up the components instead of averaging the OEE of its machines, and a shift is finalised when it ends.',
            'A critical alarm makes a machine show as Down without changing its OEE. Each Down period is one record with a reason that a person chooses, and a period without a reason after 15 minutes is flagged. MTBF is the period minus the Breakdown downtime, divided by the number of breakdowns.',
          ],
          id: [
            'Satu fungsi, `ShiftOeeCalculator`, menghitung OEE untuk dasbor, endpoint, dan laporan, sehingga angkanya selalu sama. Lini menjumlahkan komponen, bukan merata-ratakan OEE mesinnya, dan shift difinalkan saat selesai.',
            'Alarm kritis membuat mesin tampil sebagai Down tanpa mengubah OEE-nya. Setiap periode Down adalah satu catatan dengan alasan yang dipilih orang, dan periode tanpa alasan setelah 15 menit diberi penanda. MTBF adalah periode dikurangi waktu downtime Breakdown, dibagi jumlah breakdown.',
          ],
        },
      },
      {
        title: { en: 'Alarms and tickets', id: 'Alarm dan tiket' },
        body: {
          en: [
            'Alarms follow thresholds per machine with a hysteresis and a minimum duration so they do not flicker, and move from Active to Acknowledged to Resolved. Anomalies use statistics, not machine learning (ADR-006): the mean plus or minus three standard deviations of the last 7 days, which can be explained and needs no training data.',
            'A technician can open a ticket from an alarm. The system only reads the machines and never controls them (ADR-007), because controlling production machines needs its own safety standards.',
          ],
          id: [
            'Alarm mengikuti ambang per mesin dengan histeresis dan durasi minimum agar tidak berkedip, dan berpindah dari Active ke Acknowledged ke Resolved. Anomali memakai statistik, bukan machine learning (ADR-006): rata-rata ditambah atau dikurangi tiga simpangan baku dari 7 hari terakhir, yang bisa dijelaskan dan tidak butuh data latih.',
            'Teknisi dapat membuat tiket dari alarm. Sistem hanya membaca mesin dan tidak pernah mengendalikannya (ADR-007), karena mengendalikan mesin produksi membutuhkan standar keselamatan tersendiri.',
          ],
        },
      },
      {
        title: { en: 'AI as a suggestion', id: 'AI sebagai saran' },
        body: {
          en: [
            'The assistant answers questions with read-only tools and drafts the likely cause of an alarm. It is always labelled as AI and a person edits and accepts or rejects it. The providers are Mock (the default, free), Ollama and Claude (ADR-008), with a usage limit and a budget.',
            'Claude and Ollama were tested through the translation of the request only, with no real call, and the model names and the estimated prices in the configuration must be checked before a real key is used.',
          ],
          id: [
            'Asisten menjawab pertanyaan dengan alat baca-saja dan membuat draf kemungkinan penyebab alarm. Ia selalu berlabel AI dan orang mengedit lalu menerima atau menolaknya. Penyedianya Mock (bawaan, gratis), Ollama, dan Claude (ADR-008), dengan batas pemakaian dan anggaran.',
            'Claude dan Ollama diuji hanya lewat terjemahan permintaan, tanpa panggilan sungguhan, dan nama model serta harga taksiran di konfigurasi harus diperiksa sebelum memakai kunci asli.',
          ],
        },
      },
      {
        title: { en: 'Security and authorization', id: 'Keamanan dan otorisasi' },
        body: {
          en: [
            'People sign in through Keycloak (OIDC with PKCE). Authorization has two layers: a role policy on every endpoint, and a check in Application that the user may see the line. Except for Manager and Admin, a user sees only the lines assigned to them.',
            'Devices do not use Keycloak. Each device has a broker account of its own, shown once, with an ACL that limits it to its own topics, and a rejected cross-topic publish was observed on the local broker. A TV screen uses a read-only display token with no sign-in.',
          ],
          id: [
            'Orang masuk lewat Keycloak (OIDC dengan PKCE). Otorisasi punya dua lapisan: kebijakan peran di setiap endpoint, dan pemeriksaan di Application bahwa pengguna boleh melihat lini itu. Kecuali Manager dan Admin, pengguna hanya melihat lini yang ditugaskan kepadanya.',
            'Perangkat tidak memakai Keycloak. Setiap perangkat punya akun broker sendiri, tampil sekali, dengan ACL yang membatasinya ke topiknya sendiri, dan penolakan publish lintas topik teramati di broker lokal. Layar TV memakai token tampilan read-only tanpa login.',
          ],
        },
      },
      {
        title: { en: 'Real-time events and background jobs', id: 'Event real-time dan job latar' },
        body: {
          en: [
            'SignalR pushes machine updates and alarms to the dashboard, which refreshes its cache from the events. Hangfire runs the shift reports, the retention of raw data (30 days, with per-minute summaries kept for a year) and the anomaly scan.',
          ],
          id: [
            'SignalR mendorong pembaruan mesin dan alarm ke dasbor, yang menyegarkan cache-nya dari event itu. Hangfire menjalankan laporan shift, retensi data mentah (30 hari, dengan ringkasan per menit disimpan satu tahun), dan pemindaian anomali.',
          ],
        },
      },
      {
        title: { en: 'Hardening and testing', id: 'Penguatan dan pengujian' },
        body: {
          en: [
            'The numbers below come from the last runs of 17 December 2026: 507 API integration tests (a real PostgreSQL with TimescaleDB and a real broker through Testcontainers), 236 domain, 31 simulator and 305 web tests, and 85.7% line coverage of the backend. Playwright ran 90 tests on the real stack, and 28 of 28 on the WebKit engine.',
            'Lighthouse on the landing page scored 86 to 99 for performance over 12 runs (median 96.5, and 10 of the 12 reached 90) and 100 for accessibility, best practices and SEO, on a local build; the two runs under 90 happened while the machine was very busy. The load test and the latency figures depend on that machine, because the simulator ran on the same one.',
          ],
          id: [
            'Angka di bawah berasal dari eksekusi terakhir 17 Desember 2026: 507 tes integrasi API (PostgreSQL dengan TimescaleDB nyata dan broker nyata lewat Testcontainers), 236 tes domain, 31 tes simulator, dan 305 tes web, serta cakupan baris backend 85,7%. Playwright menjalankan 90 tes pada stack nyata, dan 28 dari 28 pada mesin WebKit.',
            'Lighthouse pada halaman depan mendapat 86 sampai 99 untuk performa dalam 12 run (median 96,5, dan 10 dari 12 mencapai 90) serta 100 untuk aksesibilitas, best practices, dan SEO, pada build lokal; dua run di bawah 90 terjadi saat mesin sangat sibuk. Uji beban dan angka latensi bergantung pada mesin itu, karena simulator berjalan di mesin yang sama.',
          ],
        },
      },
      {
        title: { en: 'Deployment', id: 'Deployment' },
        body: {
          en: [
            'The deploy package is for one small VPS: Caddy with automatic HTTPS, Keycloak, an MQTT broker with TLS, the API and the web app, with a preflight script and a smoke test. It was validated with `docker compose config`, `caddy validate` and a build of the web image. The API and simulator images were not built (the office network blocked the NuGet certificate chain) and `compose up` was never run. No live demo is deployed yet.',
          ],
          id: [
            'Paket deploy untuk satu VPS kecil: Caddy dengan HTTPS otomatis, Keycloak, broker MQTT dengan TLS, API, dan aplikasi web, dengan skrip preflight dan smoke test. Paket divalidasi dengan `docker compose config`, `caddy validate`, dan build image web. Image API dan simulator belum dibangun (jaringan kantor memblokir rantai sertifikat NuGet) dan `compose up` belum pernah dijalankan. Belum ada demo langsung yang di-deploy.',
          ],
        },
      },
      {
        title: { en: 'Known limitations', id: 'Keterbatasan yang diketahui' },
        body: {
          en: [
            'The project keeps a list of what is not proven yet. The ESP32 firmware sketch (with its reconnect backoff) was never compiled and was not tested in Wokwi or on a device, so the over-the-air update is proven on the server and web side only. There is no public Wokwi project, no real device and no live deploy.',
            'Other gaps: the cloud MQTT broker ACL was not tested (only the local one), real Safari and iOS were not tested (only the WebKit engine), the AI providers were not called for real, and the report contents, email and R2 storage were only partly checked.',
          ],
          id: [
            'Proyek menyimpan daftar hal yang belum terbukti. Sketsa firmware ESP32 (dengan backoff reconnect-nya) belum pernah dikompilasi dan belum diuji di Wokwi atau di perangkat, sehingga update lewat udara baru terbukti di sisi server dan web. Belum ada proyek Wokwi publik, perangkat nyata, atau deploy langsung.',
            'Celah lain: ACL broker MQTT cloud belum diuji (hanya yang lokal), Safari asli dan iOS belum diuji (hanya mesin WebKit), penyedia AI belum dipanggil sungguhan, dan isi laporan, email, serta penyimpanan R2 baru sebagian diperiksa.',
          ],
        },
      },
    ],
    dataModules: [],
    decisions: [
      { id: 'ADR-001', title: { en: 'No mediator', id: 'Tanpa mediator' }, summary: { en: 'Endpoints call Application use cases directly; no mediator library.', id: 'Endpoint memanggil use case Application secara langsung; tanpa library mediator.' } },
      { id: 'ADR-002', title: { en: 'Minimal API', id: 'Minimal API' }, summary: { en: 'Endpoints are plain functions, one file per feature.', id: 'Endpoint berupa fungsi biasa, satu berkas per fitur.' } },
      { id: 'ADR-003', title: { en: 'PostgreSQL with TimescaleDB for time series', id: 'PostgreSQL dengan TimescaleDB untuk time series' }, summary: { en: 'Hypertables, compression and continuous aggregates for about 8.6 million rows a day; SQL Server was rejected for the raw-data and aggregation load.', id: 'Hypertable, kompresi, dan continuous aggregate untuk sekitar 8,6 juta baris per hari; SQL Server ditolak karena beban data mentah dan agregasi.' } },
      { id: 'ADR-004', title: { en: 'MQTT, not HTTP, for devices', id: 'MQTT, bukan HTTP, untuk perangkat' }, summary: { en: 'Light, with a Last Will, QoS and server-pushed commands.', id: 'Ringan, dengan Last Will, QoS, dan perintah yang didorong server.' } },
      { id: 'ADR-005', title: { en: 'Ingestion through a Channel and batch inserts', id: 'Ingestion lewat Channel dan insert per batch' }, summary: { en: 'Absorbs spikes without losing data and without another message broker.', id: 'Menahan lonjakan tanpa kehilangan data dan tanpa message broker tambahan.' } },
      { id: 'ADR-006', title: { en: 'Anomalies with statistics, not ML', id: 'Anomali dengan statistik, bukan ML' }, summary: { en: 'Explainable and needs no training data.', id: 'Bisa dijelaskan dan tanpa data latih.' } },
      { id: 'ADR-007', title: { en: 'Read-only towards the machines', id: 'Hanya membaca mesin' }, summary: { en: 'No remote control, for safety.', id: 'Tanpa kendali jarak jauh, demi keselamatan.' } },
      { id: 'ADR-008', title: { en: 'AI providers: Mock, Ollama, Claude', id: 'Penyedia AI: Mock, Ollama, Claude' }, summary: { en: 'Demo and tests cost nothing.', id: 'Demo dan tes tanpa biaya.' } },
    ],
    stackGroups: [
      { group: { en: 'Backend', id: 'Backend' }, items: ['C#', '.NET 10', 'ASP.NET Core Minimal API', 'Clean Architecture', 'QuestPDF', 'ClosedXML', 'OpenTelemetry'] },
      { group: { en: 'Frontend', id: 'Frontend' }, items: ['React 19', 'TypeScript', 'TanStack Query', 'Recharts', 'Tailwind CSS', 'lucide-react'] },
      { group: { en: 'Data and files', id: 'Data dan berkas' }, items: ['PostgreSQL', 'TimescaleDB', 'Entity Framework Core 10', 'SeaweedFS (S3, local)', 'Cloudflare R2 (demo)'] },
      { group: { en: 'Devices and messaging', id: 'Perangkat dan pesan' }, items: ['ESP32 (Arduino, Wokwi)', 'MQTT', 'Mosquitto', 'MQTTnet'] },
      { group: { en: 'Identity, real time and jobs', id: 'Identitas, real time, dan job' }, items: ['Keycloak', 'OpenID Connect with PKCE', 'SignalR', 'Hangfire'] },
      { group: { en: 'Observability', id: 'Observabilitas' }, items: ['Prometheus', 'Grafana'] },
      { group: { en: 'Testing', id: 'Pengujian' }, items: ['xUnit', 'Testcontainers', 'Vitest', 'Playwright', 'axe-core', 'Lighthouse'] },
      { group: { en: 'Delivery', id: 'Pengiriman' }, items: ['Docker', 'Docker Compose', 'Caddy', 'GitHub Actions'] },
    ],
    highlights: {
      en: [
        'From the machine to the dashboard in one flow: MQTT telemetry, live status, OEE, alarms, downtime, tickets and shift reports, with the same figures everywhere.',
        'Ingestion that does not stop: validation, a bounded queue, batch inserts and an idempotent key, proven with 200 virtual machines at 100 messages per second (p95 243 ms) and no lost or duplicate data.',
        'A median of 173 ms from an MQTT publish to the change in the browser, measured end to end.',
        'Security by design: a broker account and an ACL per device, Keycloak for people, two layers of authorization and a read-only display token for TVs.',
        'AI that only suggests: labelled as AI, read-only tools, and every answer accepted or rejected by a person; the default provider is a free mock.',
        'Honest about what is not proven: a written list covers the firmware, the real deploy, the cloud broker ACL and the real AI providers.',
      ],
      id: [
        'Dari mesin ke dasbor dalam satu alur: telemetry MQTT, status langsung, OEE, alarm, downtime, tiket, dan laporan shift, dengan angka yang sama di mana-mana.',
        'Ingestion yang tidak berhenti: validasi, antrean terbatas, insert per batch, dan kunci idempoten, dibuktikan dengan 200 mesin virtual pada 100 pesan per detik (p95 243 ms) tanpa data hilang atau ganda.',
        'Median 173 ms dari publish MQTT sampai berubah di browser, diukur dari ujung ke ujung.',
        'Keamanan sejak desain: akun broker dan ACL per perangkat, Keycloak untuk orang, dua lapisan otorisasi, dan token tampilan read-only untuk TV.',
        'AI yang hanya menyarankan: berlabel AI, alat baca-saja, dan setiap jawaban diterima atau ditolak orang; penyedia bawaannya mock gratis.',
        'Jujur tentang yang belum terbukti: daftar tertulis mencakup firmware, deploy sungguhan, ACL broker cloud, dan penyedia AI sungguhan.',
      ],
    },
    docs: [],
    phases: [
      { n: 1, scope: { en: 'Foundation: solution, Docker Compose, CI, authentication, demo seed', id: 'Fondasi: solusi, Docker Compose, CI, autentikasi, seed demo' }, done: true },
      { n: 2, scope: { en: 'Ingestion and simulator: MQTT with TLS and ACL, master data, 12 virtual machines', id: 'Ingestion dan simulator: MQTT dengan TLS dan ACL, data master, 12 mesin virtual' }, done: true },
      { n: 3, scope: { en: 'Realtime dashboard: live status, andon screen, history charts', id: 'Dasbor realtime: status langsung, layar andon, grafik riwayat' }, done: true },
      { n: 4, scope: { en: 'OEE and downtime: OEE, downtime with reasons, shift reports', id: 'OEE dan downtime: OEE, downtime beserta alasan, laporan shift' }, done: true },
      { n: 5, scope: { en: 'Alarms and maintenance: alarm rules, anomalies, tickets, audit log and email', id: 'Alarm dan perawatan: aturan alarm, anomali, tiket, audit log, dan email' }, done: true },
      { n: 6, scope: { en: 'Hardware and Wokwi: firmware, cloud broker, over-the-air update', id: 'Perangkat keras dan Wokwi: firmware, broker cloud, update lewat udara' }, done: true, note: { en: 'The OTA flow is proven on the server and web side; the firmware sketch was never compiled and no device was used.', id: 'Alur OTA terbukti di sisi server dan web; sketsa firmware belum pernah dikompilasi dan belum ada perangkat yang dipakai.' } },
      { n: 7, scope: { en: 'AI and scale: assistant, root-cause drafts, load test of 200 machines, Grafana', id: 'AI dan skala: asisten, draf penyebab, uji beban 200 mesin, Grafana' }, done: true },
      { n: 8, scope: { en: 'Portfolio release: deploy package, screenshots per role, documentation', id: 'Rilis portofolio: paket deploy, tangkapan layar per peran, dokumentasi' }, done: true, note: { en: 'Screenshots and documentation are done; the live deploy is not.', id: 'Tangkapan layar dan dokumentasi selesai; deploy langsung belum.' } },
    ],
    gallery: [
      { kind: 'shot', file: 'screenshots/floor.png', width: 1280, height: 1705, caption: { en: `Factory floor: a card per machine with status as icon and text, OEE and live values. Demo by ${DEMO_BY}`, id: `Lantai produksi: kartu per mesin dengan status berupa ikon dan teks, OEE, dan nilai langsung. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/history.png', width: 1280, height: 1493, caption: { en: `Machine history: temperature, vibration, output, alarm limits and downtime periods. Demo by ${DEMO_BY}`, id: `Riwayat mesin: suhu, getaran, produksi, batas alarm, dan periode downtime. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/alarms.png', width: 1280, height: 720, caption: { en: `Alarms: acknowledge, open a ticket or draft an analysis. Demo by ${DEMO_BY}`, id: `Alarm: acknowledge, buat tiket, atau draf analisis. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/root-cause-draft.png', width: 1280, height: 720, caption: { en: `Root-cause draft: marked as an AI suggestion and edited by a person before it is accepted. Demo by ${DEMO_BY}`, id: `Draf penyebab: ditandai sebagai saran AI dan diedit orang sebelum diterima. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/tickets.png', width: 1280, height: 826, caption: { en: `Maintenance tickets with MTTR and MTBF. Demo by ${DEMO_BY}`, id: `Tiket perawatan dengan MTTR dan MTBF. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/downtime.png', width: 1280, height: 887, caption: { en: `Downtime: reasons and a Pareto chart. Demo by ${DEMO_BY}`, id: `Downtime: alasan dan grafik Pareto. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/reports.png', width: 1280, height: 1799, caption: { en: `Shift reports as PDF and Excel, with the same figures as the dashboard. Demo by ${DEMO_BY}`, id: `Laporan shift dalam PDF dan Excel, dengan angka yang sama seperti dasbor. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/assistant.png', width: 1280, height: 1031, caption: { en: `Assistant: answers with the source figures and links. Demo by ${DEMO_BY}`, id: `Asisten: jawaban dengan angka sumber dan tautan. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/andon-tv.png', width: 1920, height: 1080, caption: { en: `Andon TV: a big screen per line through a display token, with no sign-in. Demo by ${DEMO_BY}`, id: `Andon TV: layar besar per lini lewat token tampilan, tanpa login. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/devices.png', width: 1280, height: 1403, caption: { en: `Devices: connection status as text and staged firmware rollout. Demo by ${DEMO_BY}`, id: `Perangkat: status koneksi sebagai teks dan rollout firmware bertahap. Demo oleh ${DEMO_BY}` } },
      { kind: 'shot', file: 'screenshots/floor-mobile.png', width: 390, height: 844, caption: { en: `The factory floor on a phone (390 px). Demo by ${DEMO_BY}`, id: `Lantai produksi di ponsel (390 px). Demo oleh ${DEMO_BY}` } },
    ],
    links: [],
  },
];

export const getPersonalProject = (slug: string) => personalProjects.find((p) => p.slug === slug);
