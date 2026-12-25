"use client";

import Image from "next/image";
import {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
  type WheelEvent,
} from "react";
import { createPortal } from "react-dom";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectPrint {
  id: number;
  code: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  meta: string;
  category: "BACKEND" | "BACKEND & GIS" | "FULLSTACK" | "AI & GAME";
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

interface ProjectsWebGalleryProps {
  onNotify?: (message: string, tone?: "success" | "error") => void;
}

const FILTERS = [
  "ALL",
  "BACKEND",
  "BACKEND & GIS",
  "FULLSTACK",
  "AI & GAME",
] as const;
type FilterType = (typeof FILTERS)[number];

const PROJECTS: ProjectPrint[] = [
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
      "A bespoke cinema-inspired portfolio web experience built with Next.js 16 and Tailwind CSS v4. Designed around a 5-chapter theatrical timeline with GPU-accelerated 3D transitions, a studio opening splash, interactive photo deck, accordion chapter rail, and a 3D perspective project gallery.",
    highlights: [
      "60fps circular spotlight mask reveal driven by requestAnimationFrame lerp interpolation.",
      "GPU-accelerated directional 3D chapter transitions with volumetric crimson light sweep.",
      "Scrollable accordion focus rail, bottom timeline scrubber, and keyboard chapter shortcuts (1-5).",
      "WCAG-conscious obsidian & crimson 60-30-10 design system across desktop and mobile.",
    ],
    metrics: [
      { value: "60 FPS", label: "SPOTLIGHT LENS ENGINE" },
      { value: "5 CHAPTERS", label: "3D STAGE TRANSITIONS" },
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

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function ProjectsWebGallery({
  onNotify: _onNotify,
}: ProjectsWebGalleryProps) {
  void _onNotify;
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<number, boolean>>({});
  const [detailProjectId, setDetailProjectId] = useState<number | null>(null);
  const wheelLockRef = useRef(0);

  const visibleProjects = useMemo(
    () =>
      filter === "ALL"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );
  const visibleCount = visibleProjects.length;

  const safeIdx =
    visibleCount === 0 ? 0 : Math.min(activeIdx, visibleCount - 1);
  const activeProject = visibleProjects[safeIdx] ?? null;

  const detailProjectIdx =
    detailProjectId === null
      ? -1
      : visibleProjects.findIndex((p) => p.id === detailProjectId);
  const detailProject =
    detailProjectIdx >= 0
      ? visibleProjects[detailProjectIdx]
      : detailProjectId !== null
        ? (PROJECTS.find((p) => p.id === detailProjectId) ?? null)
        : null;

  const handleFilterChange = useCallback((next: FilterType) => {
    setFilter(next);
    setActiveIdx(0);
  }, []);

  const stepProject = useCallback(
    (dir: 1 | -1) => {
      if (visibleCount <= 1) return;
      setActiveIdx((prev) => {
        const clamped = Math.min(prev, visibleCount - 1);
        return Math.max(0, Math.min(visibleCount - 1, clamped + dir));
      });
    },
    [visibleCount]
  );

  const stepDetailProject = useCallback(
    (dir: 1 | -1) => {
      if (visibleCount <= 1 || detailProjectIdx < 0) return;
      const nextIdx = Math.max(
        0,
        Math.min(visibleCount - 1, detailProjectIdx + dir)
      );
      const nextProject = visibleProjects[nextIdx];
      if (nextProject) {
        setActiveIdx(nextIdx);
        setDetailProjectId(nextProject.id);
      }
    },
    [detailProjectIdx, visibleCount, visibleProjects]
  );

  const openDetails = useCallback((project: ProjectPrint) => {
    setDetailProjectId(project.id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailProjectId(null);
  }, []);

  useEffect(() => {
    if (detailProjectId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDetails();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepDetailProject(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepDetailProject(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailProjectId, closeDetails, stepDetailProject]);

  const handleWheel = useCallback(
    (e: WheelEvent<HTMLDivElement>) => {
      if (detailProjectId !== null) return;
      if (visibleCount <= 1) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 260) return;
      if (Math.abs(e.deltaY) < 12) return;
      wheelLockRef.current = now;
      stepProject(e.deltaY > 0 ? 1 : -1);
    },
    [detailProjectId, stepProject, visibleCount]
  );

  const modalNode =
    detailProject && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            onWheel={(e) => e.stopPropagation()}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8"
          >
            {/* Dark Backdrop */}
            <div
              onClick={closeDetails}
              className="absolute inset-0 bg-[#080304]/90 md:bg-[#080304]/82 md:backdrop-blur-sm"
            />

            {/* Modal Sheet */}
            <div className="animate-chapter-in relative z-10 flex max-h-[90dvh] w-full max-w-[920px] flex-col overflow-hidden rounded-[8px] border border-white/15 bg-[#140B0D] shadow-[0_28px_80px_rgba(0,0,0,0.9)]">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/12 bg-[#181113]/95 px-4 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="rounded-[4px] bg-[#D93832] px-2 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#F4F1EE]">
                    PRINT {detailProject.code}
                  </span>
                  <span className="rounded-[4px] border border-white/15 bg-[#0E0708] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#FF8A85]">
                    {detailProject.category}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A69EA0]">
                    {detailProject.year}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeDetails}
                  aria-label="Close project details"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-white/15 bg-[#0E0708] text-[16px] font-bold text-[#C9C1C3] transition-colors hover:border-[#D93832] hover:bg-[#D93832]/15 hover:text-[#F4F1EE] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable Detail Content */}
              <div className="subtle-scroll flex-1 overflow-y-auto p-4 sm:p-6">
                {/* Full Uncropped Project Showcase Frame */}
                <div className="relative overflow-hidden rounded-[8px] border border-white/12 bg-[#090405]">
                  <div className="relative h-[220px] sm:h-[340px] md:h-[400px] w-full">
                    <Image
                      src={detailProject.image}
                      alt={detailProject.fullTitle}
                      fill
                      sizes="(max-width: 960px) 95vw, 860px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>

                {/* Title & Role Header */}
                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#F05650]">
                      {detailProject.meta}
                    </p>
                    <h2
                      id="project-detail-title"
                      className="mt-1 text-[22px] sm:text-[28px] font-extrabold leading-tight tracking-[0.02em] text-[#F4F1EE]"
                    >
                      {detailProject.fullTitle}
                    </h2>
                    <p className="mt-1 text-[13px] sm:text-[14px] font-medium text-[#D6CFD1]">
                      {detailProject.subtitle}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-[8px] border border-white/12 bg-[#181113] px-3.5 py-2">
                    <p className="text-[9.5px] font-bold tracking-[0.18em] text-[#A69EA0]">
                      ROLE
                    </p>
                    <p className="mt-0.5 text-[12px] font-semibold text-[#F4F1EE]">
                      {detailProject.role}
                    </p>
                  </div>
                </div>

                {/* Highlight Metrics Strip */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {detailProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[8px] border border-white/12 bg-[#181113]/90 px-4 py-3"
                    >
                      <p className="text-[16px] sm:text-[18px] font-extrabold tracking-[0.04em] text-[#F05650]">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#C9C1C3]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Overview */}
                <div className="mt-5">
                  <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#B8B0B2]">
                    PROJECT OVERVIEW
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#D6CFD1]">
                    {detailProject.overview}
                  </p>
                </div>

                {/* Key Features & Architecture */}
                <div className="mt-5 rounded-[8px] border border-white/12 bg-[#181113]/85 p-4 sm:p-5">
                  <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#F05650]">
                    KEY FEATURES &amp; ARCHITECTURE
                  </p>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {detailProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#E6E1E3]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[11px] font-bold text-[#F05650]"
                        >
                          ▸
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-5">
                  <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#B8B0B2]">
                    TECH STACK
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {detailProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-white/15 bg-[#0E0708] px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#E6E1E3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Controls (Browse Details Only — No External Open Project Button) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 bg-[#181113]/95 px-4 py-3 sm:px-6">
                {visibleCount > 1 && detailProjectIdx >= 0 ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepDetailProject(-1)}
                      disabled={detailProjectIdx === 0}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-white/20 bg-[#0E0708] px-3.5 text-[11px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:border-[#D93832] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                    >
                      ← PREV
                    </button>
                    <span className="px-1 text-[11px] font-bold tracking-[0.16em] text-[#A69EA0]">
                      {pad2(detailProjectIdx + 1)} / {pad2(visibleCount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepDetailProject(1)}
                      disabled={detailProjectIdx === visibleCount - 1}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-white/20 bg-[#0E0708] px-3.5 text-[11px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:border-[#D93832] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                    >
                      NEXT →
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A69EA0]">
                    PROJECT DOSSIER
                  </span>
                )}

                <button
                  type="button"
                  onClick={closeDetails}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[#D93832] px-5 text-[11px] font-bold tracking-[0.16em] text-[#F4F1EE] transition-colors hover:bg-[#E6453F] cursor-pointer"
                >
                  CLOSE DETAILS
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div
      onWheel={handleWheel}
      className="animate-chapter-in relative w-full md:h-full md:overflow-hidden"
    >
      {/* 60% Neutral Dark Gallery Wash & Crimson Backlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,7,8,0.88) 0%, rgba(16,7,9,0.66) 50%, rgba(14,7,8,0.82) 100%)",
        }}
      />
      <div
        className="pointer-events-none hidden md:block absolute right-[10%] top-[12%] h-[540px] w-[580px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,56,50,0.24) 0%, rgba(122,13,16,0.1) 50%, rgba(0,0,0,0) 75%)",
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-[29%] top-[-6px] text-[200px] xl:text-[220px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F1EE]/[0.035]"
      >
        05
      </span>

      {/* =========================================================
          MOBILE LAYOUT (< md): Vertical Scrollable Project Stack
         ========================================================= */}
      <div className="relative z-20 flex flex-col gap-5 px-4 pt-10 pb-12 md:hidden">
        <div className="css-scroll-reveal">
          <p className="text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
            05 &nbsp;/&nbsp; SELECTED WORKS
          </p>
          <h1 className="mt-1 text-[26px] sm:text-[28px] font-extrabold leading-tight text-[#F4F1EE]">
            FEATURED PROJECTS
          </h1>
          <p className="mt-1.5 text-[13px] leading-[1.5] text-[#C9C1C3]">
            Scroll to explore all works, or tap any project to view full
            details.
          </p>
        </div>

        {/* Category Filter Tabs (44px Touch Height) */}
        <div className="css-scroll-reveal flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isSel = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilterChange(f)}
                className={`min-h-[40px] rounded-[8px] border px-3 text-[10.5px] font-bold tracking-[0.1em] transition-colors cursor-pointer ${
                  isSel
                    ? "border-[#D93832] bg-[#D93832] text-[#F4F1EE]"
                    : "border-white/15 bg-[#181113] text-[#C9C1C3] hover:border-white/35"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Mobile Empty State vs Scrollable Cards List */}
        {visibleProjects.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-[8px] border border-white/15 bg-[#181113] p-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#241315] text-[20px] text-[#F05650]">
              ◌
            </span>
            <div>
              <p className="text-[16px] font-bold text-[#F4F1EE]">
                No {filter} projects published yet
              </p>
              <p className="mt-1 text-[14px] leading-[1.5] text-[#C9C1C3]">
                Case studies are currently in production. Reset the filter to
                view all projects.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleFilterChange("ALL")}
              className="min-h-[44px] rounded-[8px] bg-[#D93832] px-6 text-[12px] font-bold tracking-[0.14em] text-[#F4F1EE] cursor-pointer"
            >
              RESET FILTER
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className="css-scroll-reveal relative w-full min-w-0 overflow-hidden rounded-[8px] border border-white/14 bg-[#181113]/92 shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
              >
                {/* Clickable Image Preview */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    openDetails(project);
                  }}
                  aria-label={`View details for ${project.fullTitle}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#0E0708] text-left cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.fullTitle}
                    fill
                    sizes="(max-width: 768px) 92vw, 360px"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      project.imagePosition === "top"
                        ? "object-top"
                        : project.imagePosition === "left"
                          ? "object-left-top"
                          : "object-center"
                    }`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(14,7,8,0.12) 0%, rgba(14,7,8,0) 45%, rgba(14,7,8,0.82) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-[4px] bg-[#D93832] px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#F4F1EE]">
                      {pad2(idx + 1)} / {pad2(visibleProjects.length)}
                    </span>
                    <span className="rounded-[4px] border border-white/20 bg-[#0E0708]/80 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.12em] text-[#F4F1EE]">
                      {project.category}
                    </span>
                  </div>
                </button>

                {/* Project Info + Single Details Button */}
                <div className="min-w-0 p-4">
                  <p className="text-[10px] font-bold leading-snug tracking-[0.12em] text-[#F05650] break-words">
                    {project.meta}
                  </p>
                  <h2 className="mt-1 text-[18px] sm:text-[20px] font-extrabold leading-tight text-[#F4F1EE] break-words">
                    {project.fullTitle}
                  </h2>
                  <p className="mt-2 text-[13px] sm:text-[13.5px] leading-[1.55] text-[#C9C1C3] break-words">
                    {project.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-white/15 bg-[#0E0708] px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#D6CFD1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      openDetails(project);
                    }}
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#D93832] px-5 text-[11.5px] font-bold tracking-[0.14em] text-[#F4F1EE] shadow-[0_6px_18px_rgba(217,56,50,0.35)] transition-colors hover:bg-[#E6453F] cursor-pointer"
                  >
                    <span>VIEW PROJECT DETAILS</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* =========================================================
          DESKTOP LAYOUT (>= md): Left-Center Spotlight + Right 3D Web
         ========================================================= */}
      <section className="hidden md:flex flex-col absolute left-[256px] lg:left-[312px] xl:left-[368px] top-[24px] lg:top-[36px] xl:top-[44px] z-20 w-[330px] lg:w-[366px] xl:w-[392px]">
        <p className="text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
          05 &nbsp;/&nbsp; SELECTED WORKS
        </p>
        <p className="mt-1.5 text-[28px] lg:text-[32px] font-light leading-[1.12] tracking-[0.04em] text-[#F4F1EE]">
          FEATURED
        </p>
        <h1 className="text-[32px] lg:text-[38px] xl:text-[42px] font-extrabold leading-[1.08] tracking-[0.02em] text-[#F4F1EE]">
          PROJECTS
        </h1>
        <span className="mt-3 h-[3px] w-12 rounded-full bg-[#D93832]" />

        {/* Progressive Filter Pills (Minimal Cognitive Load, 8pt Spacing) */}
        <div className="mt-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isSel = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilterChange(f)}
                className={`rounded-[4px] border px-2.5 py-1.5 text-[10px] font-bold tracking-[0.14em] transition-colors cursor-pointer ${
                  isSel
                    ? "border-[#D93832] bg-[#D93832]/20 text-[#F4F1EE]"
                    : "border-white/15 bg-[#181113] text-[#B8B0B2] hover:border-white/35 hover:text-[#F4F1EE]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="my-4 h-px w-full bg-white/12" />

        {/* Empty State vs Active Project Spotlight */}
        {!activeProject ? (
          <div className="animate-chapter-in rounded-[8px] border border-white/15 bg-[#181113]/90 p-6">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#F05650]">
              ◌ &nbsp;EMPTY CATEGORY
            </p>
            <h2 className="mt-2 text-[20px] font-extrabold text-[#F4F1EE]">
              No {filter} builds yet
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#C9C1C3]">
              Case studies for this category are currently in progress. Reset
              the filter to explore all projects.
            </p>
            <button
              type="button"
              onClick={() => handleFilterChange("ALL")}
              className="mt-5 min-h-[44px] rounded-[8px] bg-[#D93832] px-5 text-[11px] font-bold tracking-[0.16em] text-[#F4F1EE] transition-colors hover:bg-[#E6453F] cursor-pointer"
            >
              RESET FILTER
            </button>
          </div>
        ) : (
          <div key={activeProject.id} className="animate-chapter-in">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#F05650]">
              PRINT {activeProject.code} &nbsp;/&nbsp;{" "}
              {pad2(visibleProjects.length)} &nbsp;•&nbsp; FOCUSED
            </p>
            <h2 className="mt-2 text-[22px] xl:text-[26px] font-extrabold leading-tight tracking-[0.02em] text-[#F4F1EE]">
              {activeProject.fullTitle}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-[1.6] text-[#C9C1C3]">
              {activeProject.description}
            </p>

            {/* Tech Stack Tags (4px Consistent Tag Radius) */}
            <div className="mt-4 flex flex-wrap gap-2">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-white/15 bg-[#181113] px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#D6CFD1]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Single Focused CTA: View Project Details Only */}
            <div className="mt-6 flex items-center">
              <button
                type="button"
                onClick={() => openDetails(activeProject)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[8px] bg-[#D93832] px-6 text-[11px] font-bold tracking-[0.18em] text-[#F4F1EE] shadow-[0_6px_18px_rgba(217,56,50,0.35)] transition-all duration-200 hover:bg-[#E6453F] cursor-pointer"
              >
                <span>VIEW PROJECT DETAILS</span>
                <span aria-hidden="true" className="text-[13px] leading-none">
                  →
                </span>
              </button>
            </div>
          </div>
        )}

        <p className="mt-6 xl:mt-8 text-[11px] font-medium tracking-[0.16em] text-[#A69EA0]">
          ↕ &nbsp;SCROLL OR CLICK 3D CARDS TO BROWSE
        </p>
      </section>

      {/* Desktop Right 3D Perspective Diagonal Spider-Web Hanging Sheets */}
      {visibleProjects.length > 0 && (
        <div
          className="hidden md:block absolute inset-y-0 right-0 z-20 w-[46%] lg:w-[44%] pointer-events-none"
          style={{
            perspective: "1100px",
            perspectiveOrigin: "30% 45%",
          }}
        >
          <div
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {visibleProjects.map((project, idx) => {
              const offset = idx - safeIdx;
              if (Math.abs(offset) > 3) return null;
              const isActive = offset === 0;
              const isHovered = hoveredId === project.id;
              const isLoaded = Boolean(loadedMap[project.id]);
              const hasError = Boolean(errorMap[project.id]);

              const translateX = offset * 102 + (isActive ? -28 : 0);
              const translateY = offset * 158;
              const translateZ = isActive
                ? isHovered
                  ? 95
                  : 70
                : -Math.abs(offset) * 95 + (isHovered ? 35 : 0);

              const rotateY = isActive
                ? isHovered
                  ? -14
                  : -24
                : isHovered
                  ? -22
                  : -34;
              const rotateX = isActive ? 3 : 6;
              const rotateZ = offset * -1.8 + (isActive ? 1.2 : 0);
              const scale = isActive
                ? 1.06
                : Math.max(0.76, 0.94 - Math.abs(offset) * 0.08);
              const opacity =
                Math.abs(offset) > 2
                  ? 0
                  : isActive
                    ? 1
                    : Math.max(0.42, 0.84 - Math.abs(offset) * 0.22);
              const zIndex = 30 - Math.abs(offset) * 5 + (isHovered ? 2 : 0);

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      openDetails(project);
                    } else {
                      setActiveIdx(idx);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  aria-label={
                    isActive
                      ? `View details for ${project.fullTitle}`
                      : `Focus project ${project.fullTitle}`
                  }
                  className="pointer-events-auto group absolute left-[18%] lg:left-[22%] top-[28%] w-[260px] lg:w-[300px] xl:w-[330px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D93832]"
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                    transition:
                      "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease, filter 400ms ease",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* 3D Matte Gallery Sheet */}
                  <div
                    className={`relative overflow-hidden rounded-[8px] p-2.5 lg:p-3 transition-all duration-500 ${
                      isActive
                        ? "bg-[#F4F1EE] ring-2 ring-[#D93832]/85 shadow-[-18px_24px_48px_rgba(0,0,0,0.85)]"
                        : "bg-[#DFDAD3] ring-1 ring-white/25 shadow-[-12px_16px_32px_rgba(0,0,0,0.72)] brightness-[0.82] group-hover:brightness-95"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#140B0C]">
                      {!isLoaded && !hasError && (
                        <div className="skeleton-shimmer absolute inset-0" />
                      )}
                      {hasError ? (
                        <div className="flex h-full w-full items-center justify-center text-[12px] font-semibold text-[#F87171]">
                          ✕ Preview unavailable
                        </div>
                      ) : (
                        <Image
                          src={project.image}
                          alt={project.fullTitle}
                          fill
                          sizes="340px"
                          onLoad={() =>
                            setLoadedMap((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          onError={() =>
                            setErrorMap((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                            project.imagePosition === "top"
                              ? "object-top"
                              : project.imagePosition === "left"
                                ? "object-left-top"
                                : "object-center"
                          } ${isLoaded ? "opacity-100" : "opacity-0"}`}
                        />
                      )}
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.22) 100%)",
                        }}
                      />
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between px-0.5">
                      <div>
                        <p className="text-[11px] xl:text-[12px] font-extrabold tracking-[0.06em] text-[#181113]">
                          {project.shortTitle}
                        </p>
                        <p
                          className={`mt-0.5 text-[8.5px] font-bold tracking-[0.14em] ${
                            isActive ? "text-[#C82E29]" : "text-[#5C5356]"
                          }`}
                        >
                          {project.meta}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Desktop Far-Right Vertical Scroll Indicator (Fitts 44x44px Buttons) */}
      {visibleProjects.length > 1 && (
        <div className="hidden md:flex absolute right-2 lg:right-4 top-1/2 z-30 -translate-y-1/2 flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => stepProject(-1)}
            disabled={safeIdx === 0}
            aria-label="Previous project print"
            className="flex h-11 w-11 items-center justify-center rounded-[8px] text-[14px] font-bold text-[#C9C1C3] transition-colors hover:bg-white/10 hover:text-[#F4F1EE] disabled:opacity-25 cursor-pointer disabled:cursor-default"
          >
            ↑
          </button>

          <div className="relative h-[144px] w-[2px] rounded-full bg-white/20">
            <div
              className="absolute left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-[#D93832] shadow-[0_0_10px_rgba(217,56,50,0.85)] transition-all duration-500 ease-out"
              style={{
                height: `${100 / visibleProjects.length}%`,
                top: `${(safeIdx / visibleProjects.length) * 100}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => stepProject(1)}
            disabled={safeIdx === visibleProjects.length - 1}
            aria-label="Next project print"
            className="flex h-11 w-11 items-center justify-center rounded-[8px] text-[14px] font-bold text-[#C9C1C3] transition-colors hover:bg-white/10 hover:text-[#F4F1EE] disabled:opacity-25 cursor-pointer disabled:cursor-default"
          >
            ↓
          </button>
        </div>
      )}

      {/* Project Detail Modal Portal */}
      {modalNode}
    </div>
  );
}
