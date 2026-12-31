'use strict';
// Approved organizational taxonomy. All memberships refer to existing live course IDs.
window.MAIC_ACADEMIC_STRUCTURE = {
  "sourceRevision": 66,
  "sourceUpdatedAt": "2026-12-28T23:35:26.333Z",
  "visibleCourseCount": 426,
  "sourceRecords": 430,
  "studentClub": {
    "en": "Digital Student Club",
    "ar": "النادي الطلابي الرقمي"
  },
  "colleges": [
    {
      "id": "engineering",
      "en": "College of Engineering",
      "ar": "كلية الهندسة",
      "order": 1,
      "departments": [
        {
          "id": "computer-networks",
          "en": "Computer and Network Engineering",
          "ar": "هندسة الحاسبات والشبكات",
          "order": 1,
          "courseIds": [
            "computer-network-engineering",
            "it-support",
            "cloud-computing",
            "devops-automation",
            "network-administration-routing-switching",
            "network-automation-with-python"
          ],
          "localized": {
            "es": "Ingeniería informática y de redes",
            "ru": "Компьютерная и сетевая инженерия",
            "tr": "Bilgisayar ve Ağ Mühendisliği"
          },
          "kind": "department"
        },
        {
          "id": "cyber-engineering",
          "en": "Cybersecurity Engineering",
          "ar": "هندسة الأمن السيبراني",
          "order": 2,
          "courseIds": [
            "cybersecurity",
            "digital-forensics-incident-response",
            "network-security-firewalls",
            "soc-operations-siem",
            "cloud-security",
            "identity-access-management"
          ],
          "localized": {
            "es": "Ingeniería de ciberseguridad",
            "ru": "Инженерия кибербезопасности",
            "tr": "Siber Güvenlik Mühendisliği"
          },
          "kind": "department"
        },
        {
          "id": "telecommunications",
          "en": "Telecommunications Engineering",
          "ar": "هندسة الاتصالات",
          "order": 3,
          "courseIds": [
            "telecommunications-engineering-fundamentals",
            "rf-antenna-engineering",
            "fiber-optic-networks",
            "4g-5g-mobile-networks",
            "voip-ip-telephony",
            "microwave-satellite-communications"
          ],
          "localized": {
            "es": "Ingeniería de telecomunicaciones",
            "ru": "Телекоммуникационная инженерия",
            "tr": "Telekomünikasyon Mühendisliği"
          },
          "kind": "department"
        },
        {
          "id": "construction",
          "en": "Construction, Roads and Bridges Engineering",
          "ar": "هندسة البناء والطرق والجسور",
          "order": 4,
          "courseIds": [
            "bim-fundamentals-building-design",
            "construction-management",
            "occupational-health-safety",
            "sustainable-cities",
            "structural-analysis-concrete-design",
            "highway-bridge-engineering"
          ],
          "localized": {
            "es": "Ingeniería de construcción, carreteras y puentes",
            "ru": "Строительство, дороги и мосты",
            "tr": "İnşaat, Yol ve Köprü Mühendisliği"
          },
          "kind": "department"
        },
        {
          "id": "architecture",
          "en": "Architectural Engineering",
          "ar": "هندسة العمارة",
          "order": 5,
          "courseIds": [
            "autocad-3d-modeling-visualization",
            "blueprint-to-brilliance-interior-design",
            "sketchup-interior-space-planning",
            "autocad-architecture-residential-planning",
            "bim-fundamentals-building-design",
            "sketchup-landscape-garden-design",
            "sustainable-cities"
          ],
          "localized": {
            "es": "Ingeniería arquitectónica",
            "ru": "Архитектурная инженерия",
            "tr": "Mimarlık Mühendisliği"
          },
          "kind": "department"
        },
        {
          "id": "electrical",
          "en": "Electrical Engineering",
          "ar": "هندسة الكهرباء",
          "order": 6,
          "courseIds": [
            "electrical-engineering-fundamentals",
            "electrical-power-systems",
            "electrical-installation-design",
            "industrial-control-plc-programming",
            "solar-pv-system-design",
            "electrical-protection-earthing"
          ],
          "localized": {
            "es": "Ingeniería eléctrica",
            "ru": "Электротехника",
            "tr": "Elektrik Mühendisliği"
          },
          "kind": "department"
        },
        {
          "id": "mechanical",
          "en": "Mechanical Engineering",
          "ar": "هندسة الميكانيك",
          "order": 7,
          "courseIds": [
            "sustainable-product-design-for-engineers",
            "engineering-thermodynamics",
            "hvac-engineering",
            "mechanical-design-with-solidworks",
            "hydraulics-pneumatics",
            "industrial-machinery-maintenance"
          ],
          "localized": {
            "es": "Ingeniería mecánica",
            "ru": "Машиностроение",
            "tr": "Makine Mühendisliği"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Ingeniería",
        "ru": "Инженерный факультет",
        "tr": "Mühendislik Fakültesi"
      }
    },
    {
      "id": "science-technology",
      "en": "College of Science and Technology",
      "ar": "كلية العلوم والتكنولوجيا",
      "order": 2,
      "departments": [
        {
          "id": "ai-cloud",
          "en": "Artificial Intelligence and Cloud Computing",
          "ar": "الذكاء الاصطناعي والحوسبة السحابية",
          "order": 1,
          "courseIds": [
            "ai-product-management",
            "data-science",
            "generative-ai-engineering",
            "ai-agents-development",
            "azure-ai-healthcare",
            "cloud-computing",
            "ai-governance-ethics",
            "devops-automation"
          ],
          "localized": {
            "es": "Inteligencia artificial y computación en la nube",
            "ru": "Искусственный интеллект и облачные вычисления",
            "tr": "Yapay Zekâ ve Bulut Bilişim"
          },
          "kind": "department"
        },
        {
          "id": "it",
          "en": "Information Technology",
          "ar": "تكنولوجيا المعلومات",
          "order": 2,
          "courseIds": [
            "it-service-management",
            "digital-project-delivery",
            "ui-ux-design",
            "ui-ux-figma-modern-interfaces",
            "dynamic-website-ui-design",
            "product-design-ux-ui-fundamentals",
            "introduction-to-game-design",
            "3d-models-for-virtual-reality",
            "itil-5-service-design-transition-delivery",
            "it-support",
            "full-stack-development",
            "data-science",
            "data-analysis",
            "excel-skills",
            "python-development",
            "computer-network-engineering",
            "cloud-computing",
            "database-management",
            "devops-automation"
          ],
          "localized": {
            "es": "Tecnologías de la información",
            "ru": "Информационные технологии",
            "tr": "Bilgi Teknolojileri"
          },
          "kind": "department"
        },
        {
          "id": "software-data",
          "en": "Software and Data Science",
          "ar": "علوم البرمجيات والبيانات",
          "order": 3,
          "courseIds": [
            "full-stack-development",
            "data-science",
            "data-analysis",
            "python-development",
            "database-management",
            "devops-automation"
          ],
          "localized": {
            "es": "Ciencias del software y de los datos",
            "ru": "Наука о программном обеспечении и данных",
            "tr": "Yazılım ve Veri Bilimi"
          },
          "kind": "department"
        },
        {
          "id": "cyber",
          "en": "Cybersecurity",
          "ar": "الأمن السيبراني",
          "order": 4,
          "courseIds": [
            "cybersecurity",
            "computer-network-engineering",
            "digital-forensics-incident-response",
            "ai-governance-ethics",
            "network-security-firewalls",
            "soc-operations-siem"
          ],
          "localized": {
            "es": "Ciberseguridad",
            "ru": "Кибербезопасность",
            "tr": "Siber Güvenlik"
          },
          "kind": "department"
        },
        {
          "id": "math",
          "en": "Mathematics",
          "ar": "الرياضيات",
          "order": 5,
          "courseIds": [
            "college-algebra",
            "calculus",
            "linear-algebra",
            "probability-statistics",
            "discrete-mathematics",
            "numerical-analysis"
          ],
          "localized": {
            "es": "Matemáticas",
            "ru": "Математика",
            "tr": "Matematik"
          },
          "kind": "department"
        },
        {
          "id": "life",
          "en": "Life Sciences",
          "ar": "علوم الحياة",
          "order": 6,
          "courseIds": [
            "biology-fundamentals",
            "cell-molecular-biology",
            "genetics",
            "microbiology",
            "human-anatomy-physiology",
            "ecology-biodiversity"
          ],
          "localized": {
            "es": "Ciencias de la vida",
            "ru": "Науки о жизни",
            "tr": "Yaşam Bilimleri"
          },
          "kind": "department"
        },
        {
          "id": "chemistry",
          "en": "Chemistry",
          "ar": "الكيمياء",
          "order": 7,
          "courseIds": [
            "general-chemistry",
            "organic-chemistry",
            "inorganic-chemistry",
            "analytical-chemistry",
            "physical-chemistry",
            "environmental-chemistry"
          ],
          "localized": {
            "es": "Química",
            "ru": "Химия",
            "tr": "Kimya"
          },
          "kind": "department"
        },
        {
          "id": "geology",
          "en": "Geology",
          "ar": "الجيولوجيا",
          "order": 8,
          "courseIds": [
            "physical-geology",
            "mineralogy-petrology",
            "structural-geology",
            "sedimentology-stratigraphy",
            "hydrogeology",
            "gis-geological-mapping"
          ],
          "localized": {
            "es": "Geología",
            "ru": "Геология",
            "tr": "Jeoloji"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Ciencia y Tecnología",
        "ru": "Факультет науки и технологий",
        "tr": "Bilim ve Teknoloji Fakültesi"
      }
    },
    {
      "id": "business",
      "en": "College of Management and Business",
      "ar": "كلية الإدارة والأعمال",
      "order": 3,
      "departments": [
        {
          "id": "mba",
          "en": "Master of Business Administration (MBA)",
          "ar": "ماجستير إدارة الأعمال (MBA)",
          "order": 1,
          "courseIds": [],
          "localized": {
            "es": "Máster en Administración de Empresas (MBA)",
            "ru": "Магистр делового администрирования (MBA)",
            "tr": "İşletme Yüksek Lisansı (MBA)"
          },
          "kind": "program"
        },
        {
          "id": "dba",
          "en": "Doctor of Business Administration (DBA)",
          "ar": "دكتوراه إدارة الأعمال (DBA)",
          "order": 2,
          "courseIds": [],
          "localized": {
            "es": "Doctorado en Administración de Empresas (DBA)",
            "ru": "Доктор делового администрирования (DBA)",
            "tr": "İşletme Doktorası (DBA)"
          },
          "kind": "program"
        },
        {
          "id": "management-projects",
          "en": "Business Administration and Project Management",
          "ar": "إدارة الأعمال وإدارة المشاريع",
          "order": 1,
          "courseIds": [
            "project-management",
            "management-foundations",
            "project-coaching",
            "career-coaching",
            "business-strategy",
            "operations-strategy",
            "organizational-leadership",
            "innovation-leadership",
            "organizational-change",
            "collaborative-leadership",
            "risk-for-managers",
            "digital-project-delivery",
            "applied-problem-solving",
            "time-workload-management",
            "digital-transformation",
            "strategic-planning",
            "competitive-advantage",
            "professional-communication-practice",
            "workplace-team-collaboration",
            "real-estate-agent",
            "construction-management",
            "business-foundations",
            "ai-product-management",
            "business-analysis",
            "data-analysis",
            "excel-skills",
            "crisis-management-business-continuity",
            "total-quality-management",
            "negotiation-conflict-management",
            "healthcare-hospital-administration",
            "event-conference-management"
          ],
          "localized": {
            "es": "Administración de empresas y gestión de proyectos",
            "ru": "Управление бизнесом и проектами",
            "tr": "İşletme Yönetimi ve Proje Yönetimi"
          },
          "kind": "department"
        },
        {
          "id": "entrepreneurship",
          "en": "Entrepreneurship and Innovation",
          "ar": "ريادة الأعمال والابتكار",
          "order": 2,
          "courseIds": [
            "business-strategy",
            "innovation-management",
            "innovation-go-to-market",
            "digital-transformation",
            "strategic-planning",
            "competitive-advantage",
            "design-thinking-for-innovation",
            "business-foundations",
            "ai-product-management",
            "business-analysis"
          ],
          "localized": {
            "es": "Emprendimiento e innovación",
            "ru": "Предпринимательство и инновации",
            "tr": "Girişimcilik ve İnovasyon"
          },
          "kind": "department"
        },
        {
          "id": "finance",
          "en": "Finance and Accounting",
          "ar": "المالية والمحاسبة",
          "order": 3,
          "courseIds": [
            "business-finance-accounting",
            "international-business-economics",
            "economics-for-decisions",
            "investment-evaluation",
            "managerial-accounting",
            "financial-decision-making",
            "data-analysis",
            "basic-financial-accounting"
          ],
          "localized": {
            "es": "Finanzas y contabilidad",
            "ru": "Финансы и бухгалтерский учёт",
            "tr": "Finans ve Muhasebe"
          },
          "kind": "department"
        },
        {
          "id": "marketing",
          "en": "Marketing and Direct Sales",
          "ar": "التسويق والمبيعات المباشرة",
          "order": 4,
          "courseIds": [
            "digital-marketing",
            "marketing-communications",
            "innovation-go-to-market",
            "brand-new-brand",
            "marketing-specialist",
            "b2b-sales-key-account-management"
          ],
          "localized": {
            "es": "Marketing y ventas directas",
            "ru": "Маркетинг и прямые продажи",
            "tr": "Pazarlama ve Doğrudan Satış"
          },
          "kind": "department"
        },
        {
          "id": "digital-commerce",
          "en": "Digital Marketing and E-Commerce",
          "ar": "التسويق الإلكتروني والتجارة الإلكترونية",
          "order": 5,
          "courseIds": [
            "diploma-in-social-media-marketing-and-strategy",
            "marketing-specialist",
            "digital-content-creation",
            "ecommerce-store-management",
            "search-engine-optimization-seo",
            "performance-marketing-digital-advertising-analytics"
          ],
          "localized": {
            "es": "Marketing digital y comercio electrónico",
            "ru": "Цифровой маркетинг и электронная коммерция",
            "tr": "Dijital Pazarlama ve E-Ticaret"
          },
          "kind": "department"
        },
        {
          "id": "human-resources",
          "en": "Human Resources",
          "ar": "الموارد البشرية",
          "order": 6,
          "courseIds": [
            "human-resources",
            "career-coaching",
            "organizational-leadership",
            "innovation-leadership",
            "organizational-change",
            "collaborative-leadership",
            "risk-for-managers",
            "applied-problem-solving",
            "time-workload-management",
            "professional-communication-practice",
            "workplace-team-collaboration",
            "negotiation-conflict-management"
          ],
          "localized": {
            "es": "Recursos humanos",
            "ru": "Управление персоналом",
            "tr": "İnsan Kaynakları"
          },
          "kind": "department"
        },
        {
          "id": "supply-chain",
          "en": "Supply Chain",
          "ar": "سلاسل الإمداد",
          "order": 7,
          "courseIds": [
            "operations-strategy",
            "supply-chain-foundations",
            "inventory-transport-planning",
            "procurement-sourcing",
            "supply-chain-analytics",
            "sustainable-supply-chains",
            "total-quality-management"
          ],
          "localized": {
            "es": "Cadena de suministro",
            "ru": "Цепочки поставок",
            "tr": "Tedarik Zinciri"
          },
          "kind": "department"
        },
        {
          "id": "logistics",
          "en": "Logistics and Procurement",
          "ar": "اللوجستيات والمشتريات",
          "order": 8,
          "courseIds": [
            "supply-chain-foundations",
            "inventory-transport-planning",
            "procurement-sourcing",
            "supply-chain-analytics",
            "sustainable-supply-chains",
            "contracts-tender-management"
          ],
          "localized": {
            "es": "Logística y compras",
            "ru": "Логистика и закупки",
            "tr": "Lojistik ve Satın Alma"
          },
          "kind": "department"
        },
        {
          "id": "mini-mba",
          "en": "Mini MBA",
          "ar": "Mini MBA",
          "order": 9,
          "courseIds": [
            "management-foundations",
            "strategic-planning",
            "human-resources",
            "business-finance-accounting",
            "digital-marketing",
            "operations-strategy"
          ],
          "localized": {
            "es": "Mini MBA",
            "ru": "Mini MBA",
            "tr": "Mini MBA"
          },
          "kind": "program"
        }
      ],
      "localized": {
        "es": "Facultad de Administración y Negocios",
        "ru": "Факультет управления и бизнеса",
        "tr": "Yönetim ve İşletme Fakültesi"
      }
    },
    {
      "id": "security",
      "en": "College of Security Studies",
      "ar": "كلية الدراسات الأمنية",
      "order": 4,
      "departments": [
        {
          "id": "cyber",
          "en": "Cybersecurity",
          "ar": "الأمن السيبراني",
          "order": 1,
          "courseIds": [
            "cybersecurity",
            "computer-network-engineering",
            "digital-forensics-incident-response",
            "ai-governance-ethics",
            "network-security-firewalls",
            "soc-operations-siem"
          ],
          "localized": {
            "es": "Ciberseguridad",
            "ru": "Кибербезопасность",
            "tr": "Siber Güvenlik"
          },
          "kind": "department"
        },
        {
          "id": "digital-forensics",
          "en": "Digital Forensics",
          "ar": "الأدلة الجنائية الرقمية",
          "order": 2,
          "courseIds": [
            "digital-forensics-incident-response",
            "digital-evidence-preservation-chain-custody",
            "file-system-forensics",
            "mobile-device-forensics",
            "network-forensics",
            "digital-forensic-reporting-evidence-integrity"
          ],
          "localized": {
            "es": "Informática forense",
            "ru": "Цифровая криминалистика",
            "tr": "Dijital Adli Bilişim"
          },
          "kind": "department"
        },
        {
          "id": "investigations",
          "en": "Investigations",
          "ar": "التحقيقات",
          "order": 3,
          "courseIds": [
            "digital-forensics-incident-response",
            "digital-evidence-preservation-chain-custody",
            "digital-forensic-reporting-evidence-integrity",
            "investigative-interviewing-ethics",
            "incident-investigation-timeline-analysis",
            "open-source-research-source-verification"
          ],
          "localized": {
            "es": "Investigaciones",
            "ru": "Расследования",
            "tr": "Soruşturmalar"
          },
          "kind": "department"
        },
        {
          "id": "human-rights",
          "en": "Human Rights",
          "ar": "حقوق الإنسان",
          "order": 4,
          "courseIds": [
            "public-law",
            "international-law",
            "human-rights-fundamentals",
            "international-human-rights-instruments",
            "human-rights-law-enforcement-due-process",
            "human-rights-monitoring-reporting"
          ],
          "localized": {
            "es": "Derechos humanos",
            "ru": "Права человека",
            "tr": "İnsan Hakları"
          },
          "kind": "department"
        },
        {
          "id": "guarding",
          "en": "Guarding",
          "ar": "الحراسات",
          "order": 5,
          "courseIds": [
            "occupational-health-safety",
            "crisis-management-business-continuity",
            "negotiation-conflict-management",
            "security-guarding-fundamentals",
            "access-control-visitor-management",
            "security-incident-reporting-management"
          ],
          "localized": {
            "es": "Servicios de vigilancia",
            "ru": "Охранная деятельность",
            "tr": "Koruma ve Güvenlik Hizmetleri"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Estudios de Seguridad",
        "ru": "Факультет исследований безопасности",
        "tr": "Güvenlik Araştırmaları Fakültesi"
      }
    },
    {
      "id": "law-politics",
      "en": "College of Political Science and Law",
      "ar": "كلية العلوم السياسية والقانون",
      "order": 5,
      "departments": [
        {
          "id": "public-law",
          "en": "Public Law",
          "ar": "القانون العام",
          "order": 1,
          "courseIds": [
            "public-law",
            "ai-governance-ethics",
            "contracts-tender-management",
            "constitutional-law",
            "administrative-law",
            "human-rights-law-enforcement-due-process"
          ],
          "localized": {
            "es": "Derecho público",
            "ru": "Публичное право",
            "tr": "Kamu Hukuku"
          },
          "kind": "department"
        },
        {
          "id": "international-law",
          "en": "International Law",
          "ar": "القانون الدولي",
          "order": 2,
          "courseIds": [
            "international-law",
            "legal-translation",
            "law-of-treaties",
            "international-dispute-resolution",
            "international-human-rights-instruments",
            "global-institutions"
          ],
          "localized": {
            "es": "Derecho internacional",
            "ru": "Международное право",
            "tr": "Uluslararası Hukuk"
          },
          "kind": "department"
        },
        {
          "id": "politics",
          "en": "Political Science",
          "ar": "العلوم السياسية",
          "order": 3,
          "courseIds": [
            "global-institutions",
            "international-relations",
            "political-science",
            "comparative-political-systems",
            "public-policy-analysis",
            "political-economy"
          ],
          "localized": {
            "es": "Ciencias políticas",
            "ru": "Политология",
            "tr": "Siyaset Bilimi"
          },
          "kind": "department"
        },
        {
          "id": "international-relations",
          "en": "International Relations and Protocol",
          "ar": "العلاقات الدولية والبروتوكول",
          "order": 4,
          "courseIds": [
            "global-institutions",
            "international-law",
            "international-relations",
            "negotiation-conflict-management",
            "event-conference-management",
            "diplomacy-ceremonial-international-protocol"
          ],
          "localized": {
            "es": "Relaciones internacionales y protocolo",
            "ru": "Международные отношения и протокол",
            "tr": "Uluslararası İlişkiler ve Protokol"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Ciencias Políticas y Derecho",
        "ru": "Факультет политических наук и права",
        "tr": "Siyaset Bilimi ve Hukuk Fakültesi"
      }
    },
    {
      "id": "languages",
      "en": "College of Languages and Translation",
      "ar": "كلية اللغات والترجمة",
      "order": 6,
      "departments": [
        {
          "id": "english",
          "en": "English Language",
          "ar": "اللغة الإنجليزية",
          "order": 1,
          "courseIds": [
            "business-english",
            "professional-communication-practice",
            "arabic-english-medical-translation",
            "legal-translation",
            "english-beginner-a1-a2",
            "english-intermediate-b1-b2"
          ],
          "localized": {
            "es": "Inglés",
            "ru": "Английский язык",
            "tr": "İngilizce"
          },
          "kind": "department"
        },
        {
          "id": "arabic",
          "en": "Arabic Language",
          "ar": "اللغة العربية",
          "order": 2,
          "courseIds": [
            "arabic-english-medical-translation",
            "legal-translation",
            "arabic-for-non-native-speakers",
            "arabic-grammar-morphology",
            "arabic-writing-editing",
            "arabic-rhetoric-style"
          ],
          "localized": {
            "es": "Árabe",
            "ru": "Арабский язык",
            "tr": "Arapça"
          },
          "kind": "department"
        },
        {
          "id": "french",
          "en": "French Language",
          "ar": "اللغة الفرنسية",
          "order": 3,
          "courseIds": [
            "french-a1",
            "french-a2",
            "french-b1",
            "french-b2",
            "french-c1",
            "french-c2"
          ],
          "localized": {
            "es": "Francés",
            "ru": "Французский язык",
            "tr": "Fransızca"
          },
          "kind": "department"
        },
        {
          "id": "spanish",
          "en": "Spanish Language",
          "ar": "اللغة الإسبانية",
          "order": 4,
          "courseIds": [
            "spanish-a1",
            "spanish-a2",
            "spanish-b1",
            "spanish-b2",
            "spanish-c1",
            "spanish-c2"
          ],
          "localized": {
            "es": "Español",
            "ru": "Испанский язык",
            "tr": "İspanyolca"
          },
          "kind": "department"
        },
        {
          "id": "russian",
          "en": "Russian Language",
          "ar": "اللغة الروسية",
          "order": 5,
          "courseIds": [
            "russian-a1",
            "russian-a2",
            "russian-b1",
            "russian-b2",
            "russian-c1",
            "russian-c2"
          ],
          "localized": {
            "es": "Ruso",
            "ru": "Русский язык",
            "tr": "Rusça"
          },
          "kind": "department"
        },
        {
          "id": "chinese",
          "en": "Chinese Language",
          "ar": "اللغة الصينية",
          "order": 6,
          "courseIds": [
            "chinese-beginner-1",
            "chinese-beginner-2",
            "chinese-intermediate-1",
            "chinese-intermediate-2",
            "chinese-advanced-1",
            "chinese-advanced-2"
          ],
          "localized": {
            "es": "Chino",
            "ru": "Китайский язык",
            "tr": "Çince"
          },
          "kind": "department"
        },
        {
          "id": "turkish",
          "en": "Turkish Language",
          "ar": "اللغة التركية",
          "order": 7,
          "courseIds": [
            "turkish-a1",
            "turkish-a2",
            "turkish-b1",
            "turkish-b2",
            "turkish-c1",
            "turkish-c2"
          ],
          "localized": {
            "es": "Turco",
            "ru": "Турецкий язык",
            "tr": "Türkçe"
          },
          "kind": "department"
        },
        {
          "id": "legal-translation",
          "en": "Legal Translation",
          "ar": "الترجمة القانونية",
          "order": 8,
          "courseIds": [
            "legal-translation",
            "comparative-legal-terminology",
            "contract-agreement-translation",
            "judicial-document-translation",
            "legal-interpreting",
            "legal-translation-quality-assurance"
          ],
          "localized": {
            "es": "Traducción jurídica",
            "ru": "Юридический перевод",
            "tr": "Hukuki Çeviri"
          },
          "kind": "department"
        },
        {
          "id": "medical-general-translation",
          "en": "General and Medical Translation",
          "ar": "الترجمة العامة والطبية",
          "order": 9,
          "courseIds": [
            "arabic-english-medical-translation",
            "general-translation-fundamentals",
            "medical-terminology-translators",
            "medical-report-translation",
            "consecutive-interpreting",
            "translation-tools-quality-assurance"
          ],
          "localized": {
            "es": "Traducción general y médica",
            "ru": "Общий и медицинский перевод",
            "tr": "Genel ve Tıbbi Çeviri"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Idiomas y Traducción",
        "ru": "Факультет языков и перевода",
        "tr": "Diller ve Çeviri Fakültesi"
      }
    },
    {
      "id": "media",
      "en": "College of Journalism and Media",
      "ar": "كلية الصحافة والإعلام",
      "order": 7,
      "departments": [
        {
          "id": "journalism",
          "en": "Journalism",
          "ar": "الصحافة",
          "order": 1,
          "courseIds": [
            "diploma-in-journalism",
            "fundamentals-of-journalism",
            "understanding-digital-journalism",
            "news-reporting-editing",
            "investigative-journalism-media-ethics",
            "open-source-research-source-verification"
          ],
          "localized": {
            "es": "Periodismo",
            "ru": "Журналистика",
            "tr": "Gazetecilik"
          },
          "kind": "department"
        },
        {
          "id": "media",
          "en": "Media",
          "ar": "الإعلام",
          "order": 2,
          "courseIds": [
            "essentials-of-video-production",
            "video-editing-imovie-davinci-resolve",
            "entertainment-and-broadcast-media",
            "music-production",
            "professional-photography",
            "radio-television-presenting"
          ],
          "localized": {
            "es": "Medios de comunicación",
            "ru": "Медиа",
            "tr": "Medya"
          },
          "kind": "department"
        },
        {
          "id": "digital-media",
          "en": "Digital Media",
          "ar": "الإعلام الرقمي",
          "order": 3,
          "courseIds": [
            "understanding-digital-journalism",
            "essentials-of-video-production",
            "video-editing-imovie-davinci-resolve",
            "diploma-in-social-media-marketing-and-strategy",
            "adobe-indesign-tables-effects",
            "design-and-make-infographics",
            "after-effects-motion-graphics",
            "masterclass-in-animation",
            "digital-content-creation",
            "professional-photography"
          ],
          "localized": {
            "es": "Medios digitales",
            "ru": "Цифровые медиа",
            "tr": "Dijital Medya"
          },
          "kind": "department"
        },
        {
          "id": "public-relations",
          "en": "Public Relations",
          "ar": "العلاقات العامة",
          "order": 4,
          "courseIds": [
            "marketing-communications",
            "professional-communication-practice",
            "negotiation-conflict-management",
            "event-conference-management",
            "strategic-public-relations",
            "crisis-communication-reputation-management"
          ],
          "localized": {
            "es": "Relaciones públicas",
            "ru": "Связи с общественностью",
            "tr": "Halkla İlişkiler"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Periodismo y Comunicación",
        "ru": "Факультет журналистики и медиа",
        "tr": "Gazetecilik ve Medya Fakültesi"
      }
    },
    {
      "id": "creative",
      "en": "College of Creative Arts",
      "ar": "كلية الفنون الإبداعية",
      "order": 8,
      "departments": [
        {
          "id": "visual-design",
          "en": "Graphic and Digital Design",
          "ar": "التصميم الجرافيكي والرقمي",
          "order": 1,
          "courseIds": [
            "graphic-design-fundamentals",
            "brand-new-brand",
            "introduction-to-typography",
            "adobe-indesign-tables-effects",
            "design-and-make-infographics",
            "packaging-design-circular-economy",
            "ui-ux-design",
            "ui-ux-figma-modern-interfaces",
            "dynamic-website-ui-design",
            "product-design-ux-ui-fundamentals",
            "fashion-design-craft-sustainability",
            "after-effects-motion-graphics",
            "masterclass-in-animation",
            "introduction-to-game-design",
            "video-game-character-design",
            "3d-models-for-virtual-reality"
          ],
          "localized": {
            "es": "Diseño gráfico y digital",
            "ru": "Графический и цифровой дизайн",
            "tr": "Grafik ve Dijital Tasarım"
          },
          "kind": "department"
        },
        {
          "id": "digital-production",
          "en": "Digital Production",
          "ar": "الإنتاج الرقمي",
          "order": 2,
          "courseIds": [
            "ui-ux-design",
            "ui-ux-figma-modern-interfaces",
            "dynamic-website-ui-design",
            "product-design-ux-ui-fundamentals",
            "after-effects-motion-graphics",
            "masterclass-in-animation",
            "introduction-to-game-design",
            "video-game-character-design",
            "3d-models-for-virtual-reality",
            "digital-content-creation"
          ],
          "localized": {
            "es": "Producción digital",
            "ru": "Цифровое производство",
            "tr": "Dijital Prodüksiyon"
          },
          "kind": "department"
        },
        {
          "id": "interior",
          "en": "Interior Design",
          "ar": "التصميم الداخلي",
          "order": 3,
          "courseIds": [
            "autocad-3d-modeling-visualization",
            "blueprint-to-brilliance-interior-design",
            "sketchup-interior-space-planning",
            "autocad-architecture-residential-planning",
            "sketchup-landscape-garden-design",
            "interior-lighting-materials-color"
          ],
          "localized": {
            "es": "Diseño de interiores",
            "ru": "Дизайн интерьера",
            "tr": "İç Mekân Tasarımı"
          },
          "kind": "department"
        },
        {
          "id": "print",
          "en": "Print Design",
          "ar": "التصميم الطباعي",
          "order": 4,
          "courseIds": [
            "graphic-design-fundamentals",
            "brand-new-brand",
            "introduction-to-typography",
            "adobe-indesign-tables-effects",
            "design-and-make-infographics",
            "packaging-design-circular-economy"
          ],
          "localized": {
            "es": "Diseño editorial e impreso",
            "ru": "Полиграфический дизайн",
            "tr": "Baskı Tasarımı"
          },
          "kind": "department"
        },
        {
          "id": "fine-arts",
          "en": "Fine Arts",
          "ar": "الفنون التشكيلية",
          "order": 5,
          "courseIds": [
            "graphic-design-fundamentals",
            "sustainable-product-design-for-engineers",
            "fashion-design-craft-sustainability",
            "video-game-character-design",
            "drawing-painting-fundamentals",
            "sculpture-mixed-media"
          ],
          "localized": {
            "es": "Bellas artes",
            "ru": "Изобразительные искусства",
            "tr": "Güzel Sanatlar"
          },
          "kind": "department"
        },
        {
          "id": "cinema",
          "en": "Cinema",
          "ar": "السينما",
          "order": 6,
          "courseIds": [
            "essentials-of-video-production",
            "video-editing-imovie-davinci-resolve",
            "cinematic-makeup",
            "cinematography",
            "screenwriting",
            "film-directing"
          ],
          "localized": {
            "es": "Cine",
            "ru": "Кино",
            "tr": "Sinema"
          },
          "kind": "department"
        },
        {
          "id": "television",
          "en": "Television",
          "ar": "التلفزيون",
          "order": 7,
          "courseIds": [
            "essentials-of-video-production",
            "video-editing-imovie-davinci-resolve",
            "entertainment-and-broadcast-media",
            "cinematic-makeup",
            "radio-television-presenting",
            "television-studio-production-direction"
          ],
          "localized": {
            "es": "Televisión",
            "ru": "Телевидение",
            "tr": "Televizyon"
          },
          "kind": "department"
        },
        {
          "id": "photography",
          "en": "Photography",
          "ar": "التصوير",
          "order": 8,
          "courseIds": [
            "professional-photography",
            "photographic-composition",
            "studio-lighting-photography",
            "portrait-photography",
            "product-commercial-photography",
            "photo-editing-retouching"
          ],
          "localized": {
            "es": "Fotografía",
            "ru": "Фотография",
            "tr": "Fotoğrafçılık"
          },
          "kind": "department"
        },
        {
          "id": "music",
          "en": "Music",
          "ar": "الموسيقى",
          "order": 9,
          "courseIds": [
            "music-production",
            "music-theory-ear-training",
            "music-performance-fundamentals",
            "mixing-mastering",
            "songwriting-composition",
            "music-business-fundamentals"
          ],
          "localized": {
            "es": "Música",
            "ru": "Музыка",
            "tr": "Müzik"
          },
          "kind": "department"
        },
        {
          "id": "theater",
          "en": "Theater",
          "ar": "المسرح",
          "order": 10,
          "courseIds": [
            "cinematic-makeup",
            "acting-stage-performance",
            "theatre-directing",
            "stage-design-lighting",
            "playwriting",
            "voice-movement-theatre"
          ],
          "localized": {
            "es": "Teatro",
            "ru": "Театр",
            "tr": "Tiyatro"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Artes Creativas",
        "ru": "Факультет творческих искусств",
        "tr": "Yaratıcı Sanatlar Fakültesi"
      }
    },
    {
      "id": "education",
      "en": "College of Basic Education",
      "ar": "كلية التربية الأساسية",
      "order": 9,
      "departments": [
        {
          "id": "psychology",
          "en": "Psychology",
          "ar": "علم النفس",
          "order": 1,
          "courseIds": [
            "introduction-psychology",
            "cognitive-psychology",
            "developmental-psychology",
            "social-psychology",
            "educational-psychology",
            "behavioral-psychology"
          ],
          "localized": {
            "es": "Psicología",
            "ru": "Психология",
            "tr": "Psikoloji"
          },
          "kind": "department"
        },
        {
          "id": "research-education",
          "en": "Curricula, Instruction and Scientific Research",
          "ar": "المناهج والبحث العلمي",
          "order": 2,
          "courseIds": [
            "instructional-design-foundations-applications",
            "scientific-research-academic-methodology",
            "curriculum-design-development",
            "teaching-strategies-classroom-management",
            "educational-assessment-evaluation",
            "educational-technology-digital-learning"
          ],
          "localized": {
            "es": "Currículo, enseñanza e investigación científica",
            "ru": "Учебные программы, обучение и научные исследования",
            "tr": "Öğretim Programları, Eğitim ve Bilimsel Araştırma"
          },
          "kind": "department"
        },
        {
          "id": "kindergarten",
          "en": "Kindergarten Education",
          "ar": "رياض الأطفال",
          "order": 3,
          "courseIds": [
            "early-childhood-education-foundations",
            "play-based-learning",
            "preschool-classroom-management",
            "child-safety-wellbeing",
            "developmental-psychology",
            "educational-psychology"
          ],
          "localized": {
            "es": "Educación infantil",
            "ru": "Дошкольное образование",
            "tr": "Okul Öncesi Eğitim"
          },
          "kind": "department"
        },
        {
          "id": "history",
          "en": "History",
          "ar": "التاريخ",
          "order": 4,
          "courseIds": [
            "ancient-world-civilizations",
            "history-of-mesopotamia",
            "medieval-early-modern-world-history",
            "modern-contemporary-world-history",
            "history-islamic-civilization",
            "historical-research-sources"
          ],
          "localized": {
            "es": "Historia",
            "ru": "История",
            "tr": "Tarih"
          },
          "kind": "department"
        },
        {
          "id": "geography",
          "en": "Geography",
          "ar": "الجغرافيا",
          "order": 5,
          "courseIds": [
            "physical-geography",
            "human-geography",
            "economic-geography",
            "environmental-geography",
            "cartography-map-reading",
            "gis-geological-mapping"
          ],
          "localized": {
            "es": "Geografía",
            "ru": "География",
            "tr": "Coğrafya"
          },
          "kind": "department"
        },
        {
          "id": "cultures-religions",
          "en": "Cultures and Religions",
          "ar": "الثقافات والأديان",
          "order": 6,
          "courseIds": [
            "world-cultures-societies",
            "comparative-study-religions",
            "cultural-anthropology",
            "intercultural-communication",
            "cultural-heritage-preservation",
            "history-islamic-civilization"
          ],
          "localized": {
            "es": "Culturas y religiones",
            "ru": "Культуры и религии",
            "tr": "Kültürler ve Dinler"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Educación Básica",
        "ru": "Факультет базового образования",
        "tr": "Temel Eğitim Fakültesi"
      }
    },
    {
      "id": "vocational",
      "en": "Open Vocational College",
      "ar": "الكلية المهنية المفتوحة",
      "order": 10,
      "departments": [
        {
          "id": "health-administration",
          "en": "Healthcare Administration and Occupational Safety",
          "ar": "الإدارة الصحية والسلامة المهنية",
          "order": 1,
          "courseIds": [
            "azure-ai-healthcare",
            "occupational-health-safety",
            "healthcare-hospital-administration",
            "patient-safety-healthcare-quality",
            "health-records-information-management",
            "healthcare-emergency-preparedness"
          ],
          "localized": {
            "es": "Administración sanitaria y seguridad laboral",
            "ru": "Управление здравоохранением и охрана труда",
            "tr": "Sağlık Yönetimi ve İş Güvenliği"
          },
          "kind": "department"
        },
        {
          "id": "physical-therapy",
          "en": "Physical Therapy",
          "ar": "العلاج الفيزيائي",
          "order": 2,
          "courseIds": [
            "musculoskeletal-rehabilitation-fundamentals",
            "therapeutic-exercise-principles",
            "physiotherapy-modalities-safety",
            "rehabilitation-planning-functional-assessment",
            "mobility-ergonomics-assistive-devices",
            "human-anatomy-physiology"
          ],
          "localized": {
            "es": "Fisioterapia",
            "ru": "Физиотерапия",
            "tr": "Fizyoterapi"
          },
          "kind": "department"
        },
        {
          "id": "psychological-rehabilitation",
          "en": "Psychological Rehabilitation",
          "ar": "التأهيل النفسي",
          "order": 3,
          "courseIds": [
            "psychological-rehabilitation-foundations",
            "psychosocial-support-communication",
            "stress-management-resilience",
            "introduction-psychology",
            "developmental-psychology",
            "behavioral-psychology"
          ],
          "localized": {
            "es": "Rehabilitación psicológica",
            "ru": "Психологическая реабилитация",
            "tr": "Psikolojik Rehabilitasyon"
          },
          "kind": "department"
        },
        {
          "id": "beauty",
          "en": "Skin Care and Beauty",
          "ar": "العناية بالبشرة والتجميل",
          "order": 4,
          "courseIds": [
            "dermatology-skin-health",
            "cosmetic-makeup",
            "cinematic-makeup",
            "skincare-cosmetic-ingredients",
            "professional-beauty-hygiene-safety",
            "hair-scalp-care-fundamentals"
          ],
          "localized": {
            "es": "Cuidado de la piel y belleza",
            "ru": "Уход за кожей и красота",
            "tr": "Cilt Bakımı ve Güzellik"
          },
          "kind": "department"
        },
        {
          "id": "alternative-medicine",
          "en": "Alternative Medicine",
          "ar": "الطب البديل",
          "order": 5,
          "courseIds": [
            "alternative-medicine",
            "complementary-health-evidence",
            "herbal-products-safety",
            "mind-body-wellbeing",
            "nutrition-wellbeing-fundamentals",
            "integrative-health-safety-ethics"
          ],
          "localized": {
            "es": "Medicina alternativa",
            "ru": "Альтернативная медицина",
            "tr": "Alternatif Tıp"
          },
          "kind": "department"
        },
        {
          "id": "energy",
          "en": "Energy Studies",
          "ar": "علوم الطاقة",
          "order": 6,
          "courseIds": [
            "renewable-energy-fundamentals",
            "energy-efficiency-management",
            "energy-storage-technologies",
            "solar-pv-system-design",
            "electrical-power-systems",
            "engineering-thermodynamics"
          ],
          "localized": {
            "es": "Estudios energéticos",
            "ru": "Исследования энергии",
            "tr": "Enerji Araştırmaları"
          },
          "kind": "department"
        },
        {
          "id": "crafts",
          "en": "Handicrafts Institute",
          "ar": "معهد الحرف اليدوية",
          "order": 7,
          "courseIds": [
            "fashion-design-craft-sustainability",
            "ceramics-pottery-fundamentals",
            "woodworking-handcraft-fundamentals",
            "jewelry-accessory-handcraft",
            "textile-weaving-embroidery",
            "leathercraft-fundamentals"
          ],
          "localized": {
            "es": "Instituto de artesanía",
            "ru": "Институт ремёсел",
            "tr": "El Sanatları Enstitüsü"
          },
          "kind": "institute"
        },
        {
          "id": "driving-theory",
          "en": "Theoretical Driving Fundamentals Institute",
          "ar": "معهد تعليم أساسيات السياقة النظرية",
          "order": 8,
          "courseIds": [
            "road-signs-traffic-rules",
            "defensive-driving-theory",
            "vehicle-fundamentals-pretrip-checks",
            "hazard-perception-road-safety",
            "parking-maneuver-theory",
            "road-emergency-response-theory"
          ],
          "localized": {
            "es": "Instituto de formación teórica básica en conducción",
            "ru": "Институт теоретических основ вождения",
            "tr": "Sürüş Teorisi Temel Eğitimi Enstitüsü"
          },
          "kind": "institute"
        }
      ],
      "localized": {
        "es": "Facultad Abierta de Formación Profesional",
        "ru": "Открытый факультет профессионального обучения",
        "tr": "Açık Mesleki Eğitim Fakültesi"
      }
    },
    {
      "id": "sports",
      "en": "College of Sports Sciences",
      "ar": "كلية علوم الرياضة",
      "order": 11,
      "departments": [
        {
          "id": "sports-medicine",
          "en": "Sports Medicine",
          "ar": "الطب الرياضي",
          "order": 1,
          "courseIds": [
            "exercise-physiology",
            "sports-injury-prevention",
            "sports-rehabilitation-fundamentals",
            "sports-nutrition-fundamentals",
            "sports-first-aid-emergency-awareness",
            "human-anatomy-physiology"
          ],
          "localized": {
            "es": "Medicina deportiva",
            "ru": "Спортивная медицина",
            "tr": "Spor Hekimliği"
          },
          "kind": "department"
        },
        {
          "id": "football",
          "en": "Football",
          "ar": "كرة القدم",
          "order": 2,
          "courseIds": [
            "sports-coaching-fundamentals",
            "sports-strength-conditioning",
            "sports-performance-analysis",
            "football-fundamentals",
            "football-tactics-team-strategy",
            "football-goalkeeping"
          ],
          "localized": {
            "es": "Fútbol",
            "ru": "Футбол",
            "tr": "Futbol"
          },
          "kind": "department"
        },
        {
          "id": "basketball",
          "en": "Basketball",
          "ar": "كرة السلة",
          "order": 3,
          "courseIds": [
            "sports-coaching-fundamentals",
            "sports-strength-conditioning",
            "sports-performance-analysis",
            "basketball-fundamentals",
            "basketball-tactics-team-play",
            "basketball-shooting-dribbling"
          ],
          "localized": {
            "es": "Baloncesto",
            "ru": "Баскетбол",
            "tr": "Basketbol"
          },
          "kind": "department"
        },
        {
          "id": "volleyball",
          "en": "Volleyball",
          "ar": "كرة الطائرة",
          "order": 4,
          "courseIds": [
            "sports-coaching-fundamentals",
            "sports-strength-conditioning",
            "sports-performance-analysis",
            "volleyball-fundamentals",
            "volleyball-serving-reception-setting",
            "volleyball-tactical-systems"
          ],
          "localized": {
            "es": "Voleibol",
            "ru": "Волейбол",
            "tr": "Voleybol"
          },
          "kind": "department"
        },
        {
          "id": "handball",
          "en": "Handball",
          "ar": "كرة اليد",
          "order": 5,
          "courseIds": [
            "sports-coaching-fundamentals",
            "sports-strength-conditioning",
            "sports-performance-analysis",
            "handball-fundamentals",
            "handball-attack-defense",
            "handball-goalkeeping"
          ],
          "localized": {
            "es": "Balonmano",
            "ru": "Гандбол",
            "tr": "Hentbol"
          },
          "kind": "department"
        },
        {
          "id": "individual-sports",
          "en": "Individual Sports",
          "ar": "الألعاب الفردية",
          "order": 6,
          "courseIds": [
            "sports-coaching-fundamentals",
            "sports-strength-conditioning",
            "sports-performance-analysis",
            "track-field-fundamentals",
            "swimming-technique-fundamentals",
            "tennis-fundamentals"
          ],
          "localized": {
            "es": "Deportes individuales",
            "ru": "Индивидуальные виды спорта",
            "tr": "Bireysel Sporlar"
          },
          "kind": "department"
        }
      ],
      "localized": {
        "es": "Facultad de Ciencias del Deporte",
        "ru": "Факультет спортивных наук",
        "tr": "Spor Bilimleri Fakültesi"
      }
    },
    {
      "id": "aerospace",
      "en": "Aerospace College",
      "ar": "كلية علوم وهندسة الطيران والفضاء",
      "order": 12,
      "localized": {
        "es": "Facultad de Aeronáutica y Espacio",
        "ru": "Аэрокосмический факультет",
        "tr": "Havacılık ve Uzay Fakültesi"
      },
      "departments": [
        {
          "id": "aeronautical-engineering",
          "en": "Aeronautical Engineering",
          "ar": "هندسة الطيران",
          "order": 1,
          "localized": {
            "es": "Ingeniería aeronáutica",
            "ru": "Авиационная инженерия",
            "tr": "Uçak Mühendisliği"
          },
          "kind": "department",
          "courseIds": [
            "fundamentals-aeronautical-engineering",
            "aerodynamics-principles",
            "aircraft-structures-materials",
            "civil-aircraft-engine-principles",
            "civil-aircraft-performance-flight-mechanics",
            "engineering-thermodynamics"
          ]
        },
        {
          "id": "space-satellite-engineering",
          "en": "Space and Satellite Engineering",
          "ar": "هندسة الفضاء والأقمار الصناعية",
          "order": 2,
          "localized": {
            "es": "Ingeniería espacial y de satélites",
            "ru": "Космическая инженерия и спутниковые системы",
            "tr": "Uzay ve Uydu Mühendisliği"
          },
          "kind": "department",
          "courseIds": [
            "introduction-space-science",
            "civil-satellite-systems-fundamentals",
            "earth-observation-remote-sensing",
            "space-weather",
            "civil-space-project-management",
            "microwave-satellite-communications"
          ]
        },
        {
          "id": "avionics",
          "en": "Avionics",
          "ar": "إلكترونيات الطيران",
          "order": 3,
          "localized": {
            "es": "Aviónica",
            "ru": "Авиационная электроника",
            "tr": "Aviyonik"
          },
          "kind": "department",
          "courseIds": [
            "civil-avionics-fundamentals",
            "aircraft-electrical-and-electronic-systems",
            "cockpit-instruments-and-displays",
            "civil-aviation-navigation-and-communication-principles",
            "avionics-documentation-and-quality-assurance",
            "electrical-engineering-fundamentals"
          ]
        },
        {
          "id": "aircraft-maintenance",
          "en": "Aircraft Maintenance",
          "ar": "صيانة الطائرات",
          "order": 4,
          "localized": {
            "es": "Mantenimiento de aeronaves",
            "ru": "Техническое обслуживание воздушных судов",
            "tr": "Uçak Bakımı"
          },
          "kind": "department",
          "courseIds": [
            "foundations-of-civil-aircraft-maintenance",
            "maintenance-documentation-and-technical-records",
            "airworthiness-awareness",
            "civil-aircraft-structural-inspection-principles",
            "civil-aircraft-mechanical-systems-overview",
            "human-factors-in-aircraft-maintenance"
          ]
        },
        {
          "id": "aviation-airport-management",
          "en": "Aviation and Airport Management",
          "ar": "إدارة الطيران والمطارات",
          "order": 5,
          "localized": {
            "es": "Gestión aeronáutica y aeroportuaria",
            "ru": "Управление авиацией и аэропортами",
            "tr": "Havacılık ve Havalimanı Yönetimi"
          },
          "kind": "department",
          "courseIds": [
            "airport-operations-management",
            "airline-management",
            "aviation-customer-service",
            "airport-ground-handling",
            "air-cargo-logistics",
            "aviation-economics-sustainable-transport"
          ]
        },
        {
          "id": "aviation-safety",
          "en": "Aviation Safety",
          "ar": "السلامة الجوية",
          "order": 6,
          "localized": {
            "es": "Seguridad operacional de la aviación",
            "ru": "Безопасность полётов",
            "tr": "Havacılık Emniyeti"
          },
          "kind": "department",
          "courseIds": [
            "aviation-safety-management-systems-sms",
            "human-factors-aviation",
            "aviation-risk-management",
            "airport-emergency-preparedness",
            "aviation-accident-investigation-reporting-principles",
            "occupational-health-safety"
          ]
        },
        {
          "id": "civil-unmanned-aircraft",
          "en": "Civil Unmanned Aircraft",
          "ar": "الطائرات المسيّرة",
          "order": 7,
          "localized": {
            "es": "Aeronaves civiles no tripuladas",
            "ru": "Гражданские беспилотные летательные аппараты",
            "tr": "Sivil İnsansız Hava Araçları"
          },
          "kind": "department",
          "courseIds": [
            "civil-drone-fundamentals",
            "safe-civil-drone-operations",
            "aerial-photography-with-drones",
            "aerial-survey-and-mapping",
            "civil-drone-applications-agriculture-environmental-monitoring",
            "drone-data-privacy-and-ethics"
          ]
        },
        {
          "id": "air-traffic-control",
          "en": "Air Traffic Control",
          "ar": "السيطرة الجوية",
          "order": 8,
          "localized": {
            "es": "Control del tráfico aéreo",
            "ru": "Управление воздушным движением",
            "tr": "Hava Trafik Kontrolü"
          },
          "kind": "department",
          "courseIds": [
            "air-traffic-control-fundamentals",
            "civil-airspace-and-flight-rules",
            "air-traffic-radio-communication",
            "airport-tower-operations-fundamentals",
            "aviation-meteorology",
            "air-traffic-flow-management"
          ]
        }
      ]
    },
    {
      "id": "tourism-hospitality",
      "en": "College of Tourism and Hospitality",
      "ar": "كلية السياحة والفندقة",
      "order": 13,
      "departments": [
        {
          "id": "tourism-travel-guiding",
          "en": "Tourism, Travel & Tour Guiding",
          "ar": "السياحة والسفر والإرشاد السياحي",
          "order": 1,
          "kind": "department",
          "courseIds": [
            "tourism-travel-fundamentals",
            "travel-agency-management",
            "tour-itinerary-planning",
            "professional-tour-guiding",
            "travel-reservations-ticketing",
            "cultural-heritage-preservation"
          ],
          "localized": {
            "es": "Turismo, viajes y guía turística",
            "ru": "Туризм, путешествия и экскурсионное дело",
            "tr": "Turizm, Seyahat ve Turist Rehberliği"
          }
        },
        {
          "id": "cabin-crew-air-hospitality",
          "en": "Cabin Crew & Air Hospitality",
          "ar": "الضيافة الجوية",
          "order": 2,
          "kind": "department",
          "courseIds": [
            "cabin-crew-foundations",
            "inflight-hospitality-service",
            "cabin-safety-emergency-awareness",
            "aviation-customer-service",
            "aviation-english-passenger-communication",
            "passenger-conflict-management"
          ],
          "localized": {
            "es": "Tripulación de cabina y hospitalidad aérea",
            "ru": "Бортпроводники и авиационное гостеприимство",
            "tr": "Kabin Hizmetleri ve Havacılık Misafirperverliği"
          }
        },
        {
          "id": "hotel-management-front-office",
          "en": "Hotel Management & Front Office",
          "ar": "إدارة الفنادق والاستقبال",
          "order": 3,
          "kind": "department",
          "courseIds": [
            "hotel-management-fundamentals",
            "hotel-front-office-reception",
            "hotel-pms-reservations",
            "hotel-housekeeping-supervision",
            "hotel-guest-experience",
            "hotel-revenue-management"
          ],
          "localized": {
            "es": "Gestión hotelera y recepción",
            "ru": "Гостиничный менеджмент и служба приёма",
            "tr": "Otel Yönetimi ve Resepsiyon"
          }
        },
        {
          "id": "restaurant-management-guest-service",
          "en": "Restaurant Management & Guest Service",
          "ar": "إدارة المطاعم وخدمة الضيوف",
          "order": 4,
          "kind": "department",
          "courseIds": [
            "restaurant-operations-management",
            "food-beverage-service",
            "restaurant-captain-team-supervision",
            "restaurant-menu-cost-control",
            "restaurant-guest-relations",
            "food-safety-hygiene"
          ],
          "localized": {
            "es": "Gestión de restaurantes y atención al huésped",
            "ru": "Ресторанный менеджмент и обслуживание гостей",
            "tr": "Restoran Yönetimi ve Misafir Hizmetleri"
          }
        },
        {
          "id": "culinary-arts",
          "en": "Culinary Arts",
          "ar": "فنون الطهي",
          "order": 5,
          "kind": "department",
          "courseIds": [
            "culinary-arts-foundations",
            "international-cuisine",
            "pastry-bakery",
            "professional-kitchen-organization",
            "food-plating-dish-development",
            "food-safety-hygiene"
          ],
          "localized": {
            "es": "Artes culinarias",
            "ru": "Кулинарное искусство",
            "tr": "Mutfak Sanatları"
          }
        },
        {
          "id": "events-conferences-management",
          "en": "Event & Conference Management",
          "ar": "إدارة الفعاليات والمؤتمرات",
          "order": 6,
          "kind": "department",
          "courseIds": [
            "event-conference-management",
            "diplomacy-ceremonial-international-protocol",
            "event-budgeting-sponsorship",
            "event-venue-logistics",
            "trade-exhibition-management",
            "event-marketing-promotion"
          ],
          "localized": {
            "es": "Gestión de eventos y congresos",
            "ru": "Управление мероприятиями и конференциями",
            "tr": "Etkinlik ve Konferans Yönetimi"
          }
        }
      ],
      "localized": {
        "es": "Facultad de Turismo y Hospitalidad",
        "ru": "Факультет туризма и гостиничного дела",
        "tr": "Turizm ve Otelcilik Fakültesi"
      }
    }
  ]
};
