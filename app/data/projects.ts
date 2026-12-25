export interface ProjectMetric {
  label: string;
  value: string;
}

export type ProjectCategory = "BACKEND" | "BACKEND & GIS" | "FULLSTACK" | "AI & GAME";

export interface ProjectPrint {
  id: number;
  code: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  meta: string;
  category: ProjectCategory;
  role: string;
  year: string;
  description: string;
  overview: string;
  highlights: string[];
  metrics: ProjectMetric[];
  tags: string[];
  image: string;
  imagePosition?: "center" | "top" | "left";
}

export const PROJECT_FILTERS = [
  "ALL",
  "BACKEND",
  "BACKEND & GIS",
  "FULLSTACK",
  "AI & GAME",
] as const;

export type ProjectFilterType = (typeof PROJECT_FILTERS)[number];

export const pad2 = (n: number) => String(n).padStart(2, "0");

export const PROJECTS: ProjectPrint[] = [
  {
    id: 0,
    code: "01",
    shortTitle: "01 — BIMA SMART BUILDING",
    fullTitle: "BIMA — SMART BUILDING BE",
    subtitle: "Backend Telemetry, MQTT IoT Pipeline & Smart Building Automation API",
    meta: "BACKEND • MQTT • REST API • IOT",
    category: "BACKEND",
    role: "Backend Engineer",
    year: "2026",
    description:
      "Backend platform powering the BIMA 3D Smart Building system — ingesting real-time MQTT IoT telemetry, serving energy & comfort analytics APIs, and handling floor automation controls.",
    overview:
      "Built the backend architecture and real-time data pipelines powering the BIMA Smart Building Digital Twin platform (9th Floor Automation Node). Focused on reliable MQTT sensor ingestion, REST APIs for energy cost and thermal comfort analytics, remote device control endpoints (Lamp, AC, Water), and backend services backing Monitoring, Analytics, Simulation, and Ask AI.",
    highlights: [
      "Engineered live MQTT telemetry ingestion pipelines processing Power Monitoring (kWh, voltage, current, active load, power factor), Smart Lighting (lux & dimming), HVAC Node (temp, humidity, setpoint), and Air Quality (AQI/ISPU, CO2, PM2.5).",
      "Designed backend aggregation APIs for real-time Floor Total Cost breakdowns (HVAC Chiller, Lighting LED, Water Hydro) plus monthly and annual reporting.",
      "Built remote automation command endpoints controlling Lamp, AC, and Water actuators alongside live occupancy and Comfort Rate (PMV, Comfort Index, PPD) calculations.",
      "Delivered structured backend services powering Monitoring, Analytics, Simulation modes, and the Ask AI assistant on top of spatial floor node data.",
    ],
    metrics: [
      { value: "MQTT BE", label: "REAL-TIME IOT INGESTION" },
      { value: "4 NODES", label: "SENSOR TELEMETRY APIS" },
      { value: "AUTO API", label: "ANALYTICS & AI BACKEND" },
    ],
    tags: ["BACKEND", "MQTT", "IOT TELEMETRY", "REST API", "POSTGRESQL", "AI API"],
    image: "/images/proj-bima.jpg",
  },
  {
    id: 1,
    code: "02",
    shortTitle: "02 — URBAN TRIPLET",
    fullTitle: "URBAN DIGITAL TRIPLET",
    subtitle: "Platform KKPR DRI — Geospatial Permit & Spatial Zoning System",
    meta: "LARAVEL • NESTJS • POSTGIS • RDTR",
    category: "BACKEND & GIS",
    role: "Backend Developer Intern @ UrbanSolv",
    year: "2026",
    description:
      "Geospatial KKPR DRI platform developed at UrbanSolv featuring interactive map & SHP parcel selection, RDTR boundary validation, and automatic KDB/KLB/KDH zoning calculations.",
    overview:
      "Engineered core backend and spatial verification pipelines for Platform KKPR DRI (Urban Digital Triplet) at UrbanSolv. The platform streamlines spatial land-use permit submissions through a 4-step workflow — combining interactive satellite map coordinate picking, Shapefile (.SHP) uploads, PostGIS administrative & RDTR boundary verification, automatic building intensity calculations (KDB, KLB, KDH), and JWT RBAC role switching.",
    highlights: [
      "4-step KKPR submission wizard covering business details, location & building parameters, document upload, and review/tracking.",
      "Dual spatial input supporting interactive satellite map coordinate picking (Longitude & Latitude) and Shapefile (SHP) uploads.",
      "Real-time PostGIS boundary validation against RDTR Kabupaten Sleman with automatic KDB, KLB, and KDH zoning computations.",
      "Modular Laravel & NestJS REST APIs secured with JWT Role-Based Access Control (RBAC), Prisma ORM, and Swagger documentation.",
    ],
    metrics: [
      { value: "KKPR DRI", label: "4-STEP PERMIT WORKFLOW" },
      { value: "POSTGIS", label: "RDTR & SHP VALIDATION" },
      { value: "AUTO GIS", label: "KDB • KLB • KDH CALC" },
    ],
    tags: ["LARAVEL", "NESTJS", "POSTGIS", "PRISMA", "POSTGRESQL", "SHP / GIS"],
    image: "/images/proj-dri-triplet.jpg",
    imagePosition: "top",
  },
  {
    id: 2,
    code: "03",
    shortTitle: "03 — FLEETX TELEMATICS",
    fullTitle: "FLEETX — TELEMATICS & DISPATCH",
    subtitle: "High-Throughput Go Backend, GPS Telemetry Ingestion & Multi-Tenant PBAC",
    meta: "GO • GIN • POSTGRES/POSTGIS • KAFKA • REDIS",
    category: "BACKEND & GIS",
    role: "Backend Engineer",
    year: "2026",
    description:
      "Industrial fleet telematics & dispatch backend (fleetx-BE) engineered in Go with PostGIS geofencing, Kafka & Redis 5,240 RPS telemetry ingestion, and multi-tenant PBAC.",
    overview:
      "FleetX (fleetx-BE) is an enterprise-grade Fleet Telematics & Dispatch Management backend built in Go (Gin + GORM + Swagger) with PostgreSQL/PostGIS, Apache Kafka, and Redis. Designed to monitor thousands of active vehicles in real time, enforce route geofencing, manage tenant onboarding and Permission-Based Access Control (PBAC), and sustain high-concurrency telemetry ingestion.",
    highlights: [
      "Engineered modular Go REST services (Gin, GORM, golang-migrate, Swagger) structured with clean handler–service–repository separation and containerized via Docker.",
      "High-concurrency GPS telemetry ingestion pipeline using Apache Kafka & Redis sustaining 5,240 RPS across 5,095+ active fleet units with 99.6% SLA.",
      "Built multi-tenant Super Admin backend covering Tenant Onboarding, User & PBAC Matrix, Fleet Quota enforcement, System Configuration, and Global Audit Trail.",
      "Spatial dispatch & geofencing capabilities powered by PostgreSQL + PostGIS for real-time fleet status splits (On-Duty, Muat/Bongkar, Standby, Bengkel).",
    ],
    metrics: [
      { value: "5.2K RPS", label: "KAFKA & REDIS INGESTION" },
      { value: "GO + GIS", label: "GIN, GORM & POSTGIS" },
      { value: "99.6% SLA", label: "MULTI-TENANT PBAC" },
    ],
    tags: ["GO", "GIN", "POSTGIS", "KAFKA", "REDIS", "DOCKER", "SWAGGER"],
    image: "/images/proj-fleetx.jpg",
    imagePosition: "top",
  },
  {
    id: 3,
    code: "04",
    shortTitle: "04 — KAI ANALYTICS",
    fullTitle: "KAI MOBILITY ANALYTICS",
    subtitle: "12-Year Indonesian Railway Passenger Analytics & Rule Alert Dashboard",
    meta: "NEXT.JS 16 • TYPESCRIPT • BPS API • SVG CHARTS",
    category: "FULLSTACK",
    role: "Fullstack Developer",
    year: "2026",
    description:
      "Mobility analytics dashboard tracking 12 years (2015–2026) of PT KAI & BPS railway passenger trends, YoY growth, intermodal breakdowns, and operational capacity Rule Alerts.",
    overview:
      "KAI Analytics (dashboar_KAI) is a Next.js 16 & TypeScript executive dashboard analyzing 12 years of Indonesian rail passenger mobility (2015–2026) backed by official Badan Pusat Statistik (BPS) WebAPI integration. It pairs server-side cached BPS data endpoints with custom SVG visualizations, multi-horizon KPI summaries (5/10/12 years), and a Rule Alert & Audit Log engine for peak capacity monitoring.",
    highlights: [
      "Server-to-server BPS WebAPI proxy route (/api/bps-kai) with 1-hour revalidation caching so API credentials stay protected on the server.",
      "Executive KPI summary tracking 2026 passenger volume (521.80M, +10.4% YoY), 2015–2026 cumulative growth (+60.1%), historical peak, and 2021 Covid-19 trough.",
      "Custom responsive SVG charts (annual line trend, monthly column charts, Year-over-Year growth bars, and transport mode breakdowns) plus full data exploration tables.",
      "Operational Rule Alert & Audit Log workflow detecting overcapacity spikes (e.g., July 48.90M & Oct 47.10M) with severity badges, action tracking, and exception logging.",
    ],
    metrics: [
      { value: "12 YRS", label: "2015–2026 MOBILITY DATA" },
      { value: "BPS API", label: "SERVER-CACHED DATA FEED" },
      { value: "ALERTS", label: "RULE ENGINE & AUDIT LOG" },
    ],
    tags: ["NEXT.JS 16", "REACT 19", "TYPESCRIPT", "TAILWIND V4", "BPS API"],
    image: "/images/proj-kai.jpg",
    imagePosition: "top",
  },
  {
    id: 4,
    code: "05",
    shortTitle: "05 — POS KODINGIN.ID",
    fullTitle: "POS KODINGIN.ID — LARAVEL BE",
    subtitle: "Cafe POS & Self-Ordering Backend Following Kodingin.id Laravel BE Guidelines",
    meta: "LARAVEL • BE GUIDELINE • REST API • POS",
    category: "BACKEND",
    role: "Backend Developer Intern @ Kodingin.id",
    year: "2025",
    description:
      "Cafe POS and dine-in table ordering backend built at Kodingin.id following standardized Laravel Backend Guidelines, covering categorized menus, cart totals, and cashier workflows.",
    overview:
      "Engineered the backend services for Kodingin.id's cafe Point-of-Sale & self-ordering platform strictly following the team's Laravel Backend Engineering Guidelines. Focused on clean Controller–Service–Repository layering, strict request validation, consistent JSON API contracts, dine-in table management, and categorized food & beverage catalog APIs.",
    highlights: [
      "Implemented Kodingin.id's standardized Laravel BE Guidelines with clean Controller–Service–Repository architecture, FormRequest validation, and API Resource transformers.",
      "Built structured menu & catalog endpoints supporting 5 dynamic categories (Makanan Ringan, Minuman Panas/Dingin, Dessert, Makanan Berat) with live pricing and availability.",
      "Developed dine-in table number selection, order cart aggregation, cashier checkout processing, and printable receipt data endpoints.",
      "Maintained clean relational migrations, database seeders, Git sprint workflows, and endpoint testing for seamless frontend integration.",
    ],
    metrics: [
      { value: "LARAVEL BE", label: "KODINGIN.ID GUIDELINE" },
      { value: "CAFE POS", label: "TABLE & ORDER APIS" },
      { value: "CLEAN ARCH", label: "SERVICE & REPO LAYER" },
    ],
    tags: ["LARAVEL", "PHP", "BE GUIDELINE", "REST API", "POSTGRESQL", "POS"],
    image: "/images/proj-pos.jpg",
    imagePosition: "left",
  },
  {
    id: 5,
    code: "06",
    shortTitle: "06 — JENJI CAFFE POS",
    fullTitle: "JENJI CAFFE POS — NESTJS",
    subtitle: "In-House Cafe POS Backend with Offline-First Sync & Granular Division RBAC",
    meta: "NESTJS 11 • PRISMA 7 • POSTGRESQL • SWAGGER",
    category: "BACKEND",
    role: "Backend Engineer",
    year: "2026",
    description:
      "In-house cafe POS backend (jenjicaffe) built with NestJS 11, Prisma 7, and PostgreSQL featuring unlimited division RBAC, offline-first sync queues, and 6-digit void PIN controls.",
    overview:
      "Jenji Cafe is an in-house cafe POS and operations backend engineered in NestJS 11 + Prisma 7 + PostgreSQL to replace license-limited legacy POS systems. Designed for unlimited division-scoped staff accounts, offline-first PWA transaction synchronization with idempotency keys, 6-digit division PIN authorization for voids, and auto-generated Swagger API documentation.",
    highlights: [
      "NestJS 11 + Prisma 7 + PostgreSQL modular architecture with JWT authentication, station/division RBAC (Owner, Manajemen, Head Kitchen, Head Bar, Kasir), and API versioning.",
      "Offline-first transaction sync design using FIFO Sync Queue and Idempotency Keys to guarantee zero lost or duplicate orders during unstable cafe internet.",
      "Strict 6-digit division PIN authorization for void and item cancellations across Kitchen, Bar, and Management stations.",
      "Auto-generated Swagger OpenAPI docs, strongly typed DTO validation, structured request/response logging interceptors, and Unit + E2E testing setup.",
    ],
    metrics: [
      { value: "NESTJS 11", label: "PRISMA 7 & POSTGRESQL" },
      { value: "OFFLINE", label: "SYNC QUEUE + IDEMPOTENCY" },
      { value: "RBAC + PIN", label: "UNLIMITED STAFF & VOID" },
    ],
    tags: ["NESTJS", "PRISMA", "POSTGRESQL", "TYPESCRIPT", "SWAGGER", "RBAC"],
    image: "/images/proj-jenjicaffe-nest.jpg",
  },
  {
    id: 6,
    code: "07",
    shortTitle: "07 — BPU ARAYA CATALOG",
    fullTitle: "BPU ARAYA — ERP CATALOG BE",
    subtitle: "Backend Catalog & Commercial Portal API for Araya System UNPAS",
    meta: "BACKEND • ERP CATALOG • REST API • MULTI-MITRA",
    category: "BACKEND",
    role: "Backend Engineer",
    year: "2026",
    description:
      "Backend services for the BPU Universitas Pasundan (Araya System) commercial ERP portal — powering multi-partner product & service catalogs, live stock, guest sessions, and order tracking.",
    overview:
      "Engineered the backend APIs driving the commercial catalog portal of BPU Universitas Pasundan (Araya System — Portal Resmi ERP ARAYA). Designed to aggregate verified partner business units (Mitra) into a unified storefront API supporting live search, partner & category filtering (Produk & Jasa), active commodity inventory tracking, guest cart sessions, and order tracking.",
    highlights: [
      "Built unified catalog REST APIs aggregating verified business unit partners (Mitra) with dynamic search across products and service units.",
      "Implemented multi-criteria filtering by verified partner (Mitra) and item type (Produk & Jasa) alongside real-time active commodity counters.",
      "Managed structured pricing, unit types (Unit, Buah, Set), live stock availability, and item detail endpoints for storefront consumption.",
      "Supported Guest Mode sessions, shopping cart workflows, order tracking (Lacak Pesanan), and partner onboarding within the ERP Araya backend.",
    ],
    metrics: [
      { value: "BPU ERP", label: "ARAYA SYSTEM UNPAS" },
      { value: "CATALOG BE", label: "MULTI-MITRA REST API" },
      { value: "LIVE STOCK", label: "CART & ORDER TRACKING" },
    ],
    tags: ["BACKEND", "REST API", "ERP CATALOG", "POSTGRESQL", "MULTI-MITRA"],
    image: "/images/proj-bpu-araya.png",
    imagePosition: "top",
  },
  {
    id: 7,
    code: "08",
    shortTitle: "08 — HAMPERSKUE BANDUNG",
    fullTitle: "HAMPERSKUE — BAKERY & GIFT",
    subtitle: "Artisan Bakery & Gift Hampers Storefront with NestJS + Prisma Backend",
    meta: "NESTJS 11 • PRISMA 7 • NEXT.JS • POSTGRESQL",
    category: "FULLSTACK",
    role: "Fullstack Developer",
    year: "2026",
    description:
      "Fullstack artisan bakery & gift hampers e-commerce platform (hamperskue_Bandung) pairing a warm interactive storefront and WhatsApp ordering flow with a NestJS 11 + Prisma 7 backend.",
    overview:
      "Hamperskue Bandung is a fullstack bakery & curated gift hamper commerce platform connecting a warm editorial Next.js storefront (hampers-kue-fe) with a modular NestJS 11 + Prisma 7 + PostgreSQL backend (hamperskue_Bandung). Built with category & product catalog management, dynamic store settings, JWT role/permission guards, Swagger API docs, and instant WhatsApp Admin consultation.",
    highlights: [
      "Warm artisan storefront showcasing curated hamper catalogs, video previews, cart actions, user login/register, and direct WhatsApp Admin consultation.",
      "Modular NestJS 11 + Prisma 7 + PostgreSQL backend with seeded product, category, user, and store configuration tables.",
      "JWT Passport authentication with custom Role & Permission decorators and standardized API response DTOs.",
      "Auto-generated Swagger documentation and class-validator request pipes ensuring reliable frontend-to-backend contracts.",
    ],
    metrics: [
      { value: "NEST + NEXT", label: "FULLSTACK E-COMMERCE" },
      { value: "PRISMA 7", label: "POSTGRESQL CATALOG" },
      { value: "WA + CART", label: "DIRECT ORDER & CHAT" },
    ],
    tags: ["NESTJS", "PRISMA", "NEXT.JS", "TYPESCRIPT", "POSTGRESQL", "SWAGGER"],
    image: "/images/proj-hamperskue.jpg",
  },
  {
    id: 8,
    code: "09",
    shortTitle: "09 — FLEURE PARFUME",
    fullTitle: "FLEURE PARFUME — E-COMMERCE",
    subtitle: "Luxury Perfume Storefront with Midtrans Payment, Google OAuth & PDF Invoices",
    meta: "LARAVEL 12 • MIDTRANS • SOCIALITE • TAILWIND V4",
    category: "FULLSTACK",
    role: "Fullstack Developer",
    year: "2026",
    description:
      "Full-featured luxury perfume e-commerce platform (FleureParfume) built on Laravel 12 with Midtrans payment gateway, Google OAuth login, DomPDF invoices, and Sanctum REST APIs.",
    overview:
      "Fleure Parfume is a complete artisanal fragrance e-commerce web application built with Laravel 12, PHP 8.2, and Tailwind CSS v4. It handles end-to-end customer journeys from browsing fragrance collections and managing shopping carts to Google Socialite sign-in, Midtrans payment checkout, downloadable DomPDF order invoices, and full admin order & user management.",
    highlights: [
      "Integrated Midtrans PHP payment gateway (PaymentController & BuyController) supporting seamless online checkout and payment status callbacks.",
      "Implemented multi-channel authentication with Laravel Sanctum API tokens, Google OAuth via Laravel Socialite, and password recovery flows.",
      "Automated PDF invoice generation via Laravel DomPDF alongside Scramble auto-generated OpenAPI documentation.",
      "Built complete Admin Dashboard managing products, categories, customer orders (AdminOrderController), user accounts, and contact inquiries.",
    ],
    metrics: [
      { value: "LARAVEL 12", label: "PHP 8.2 & TAILWIND V4" },
      { value: "MIDTRANS", label: "ONLINE PAYMENT GATEWAY" },
      { value: "OAUTH + PDF", label: "SOCIALITE & DOMPDF" },
    ],
    tags: ["LARAVEL 12", "MIDTRANS", "SANCTUM", "SOCIALITE", "DOMPDF", "TAILWIND V4"],
    image: "/images/proj-fleure.jpg",
  },
  {
    id: 9,
    code: "10",
    shortTitle: "10 — EMMIR PORTO",
    fullTitle: "EMMIR PORTO SPIDER",
    subtitle: "Cinematic 3D Interactive Personal Portfolio",
    meta: "NEXT.JS 16 • TYPESCRIPT • 3D UI",
    category: "FULLSTACK",
    role: "Creator & Frontend Architect",
    year: "2026",
    description:
      "Cinematic Spider-Man themed interactive portfolio featuring a 60fps circular spotlight lens reveal, 3D chapter transitions, and custom design tokens.",
    overview:
      "A bespoke cinema-inspired portfolio web experience built with Next.js 16 and Tailwind CSS v4. Designed around a 6-chapter theatrical timeline with GPU-accelerated 3D transitions, a studio opening splash, interactive photo deck, accordion chapter rail, and a 3D perspective project gallery.",
    highlights: [
      "60fps circular spotlight mask reveal driven by on-demand requestAnimationFrame lerp interpolation.",
      "GPU-accelerated directional 3D chapter transitions with volumetric crimson light sweep and zero-JS CSS scroll reveals on mobile.",
      "Scrollable accordion focus rail, bottom timeline scrubber, dedicated /projects archive, and keyboard chapter shortcuts (1-6).",
      "WCAG-conscious obsidian & crimson 60-30-10 design system across desktop and mobile.",
    ],
    metrics: [
      { value: "60 FPS", label: "SPOTLIGHT LENS ENGINE" },
      { value: "6 CHAPTERS", label: "3D STAGE TRANSITIONS" },
      { value: "NEXT 16", label: "TAILWIND V4 & TS" },
    ],
    tags: ["NEXT.JS 16", "TYPESCRIPT", "TAILWIND", "3D CSS", "UI/UX"],
    image: "/images/proj-02-porto.jpg",
  },
  {
    id: 10,
    code: "11",
    shortTitle: "11 — TOURISM GIS",
    fullTitle: "TOURISM INFO SYSTEM",
    subtitle: "Interactive Geospatial Destination Directory",
    meta: "LARAVEL • POSTGIS • LEAFLET • GEOJSON",
    category: "BACKEND & GIS",
    role: "Fullstack & GIS Developer",
    year: "2025",
    description:
      "Interactive geospatial tourism platform featuring destination directories, Leaflet maps, spatial database queries, GeoJSON layers, and location search.",
    overview:
      "A web-based Geographic Information System built to help visitors discover regional tourism destinations on an interactive map. Combines PostGIS spatial indexing with custom GeoJSON overlays and structured destination management in Laravel.",
    highlights: [
      "Interactive Leaflet map rendering custom destination markers, clusters, and GeoJSON layers.",
      "PostGIS spatial queries powering proximity search, coordinate filtering, and category lookups.",
      "Structured Laravel admin workflows for managing destination metadata and map geometries.",
      "Responsive map and directory experience tailored for quick exploration on desktop and mobile.",
    ],
    metrics: [
      { value: "LEAFLET", label: "INTERACTIVE MAP UI" },
      { value: "GEOJSON", label: "SPATIAL LAYER PIPELINE" },
      { value: "POSTGIS", label: "PROXIMITY QUERIES" },
    ],
    tags: ["LARAVEL", "POSTGIS", "LEAFLET", "GEOJSON", "POSTGRESQL"],
    image: "/images/proj-tourism-gis.jpg",
  },
  {
    id: 11,
    code: "12",
    shortTitle: "12 — KNN ML & UNITY",
    fullTitle: "STOCK KNN & ECO GAME",
    subtitle: "Applied Machine Learning & 3D Educational Game",
    meta: "PYTHON • SCIKIT-LEARN • UNITY C# • BLENDER",
    category: "AI & GAME",
    role: "ML Researcher & 3D Game Developer",
    year: "2025",
    description:
      "Stock price prediction research using K-Nearest Neighbor (Pandas, NumPy, Matplotlib) alongside a 3D Educational Ecosystem Game built with Unity & Blender.",
    overview:
      "Two complementary academic engineering projects exploring applied data science and interactive 3D simulation: a Python KNN forecasting pipeline for historical stock prices, and a custom 3D environmental education game crafted in Unity with original Blender assets.",
    highlights: [
      "Implemented K-Nearest Neighbor regression/classification experiments in Python with Scikit-Learn.",
      "Built data preprocessing, feature scaling, and Matplotlib evaluation visualizations using Pandas & NumPy.",
      "Designed 3D environment assets in Blender and gameplay mechanics in Unity C# for ecosystem learning.",
      "Balanced model accuracy evaluation with interactive visual storytelling across both tracks.",
    ],
    metrics: [
      { value: "KNN ML", label: "SCIKIT-LEARN PIPELINE" },
      { value: "UNITY 3D", label: "C# GAMEPLAY ENGINE" },
      { value: "BLENDER", label: "CUSTOM 3D ASSETS" },
    ],
    tags: ["PYTHON", "SCIKIT-LEARN", "PANDAS", "UNITY", "C#", "BLENDER"],
    image: "/images/proj-knn-eco.jpg",
  },
];
