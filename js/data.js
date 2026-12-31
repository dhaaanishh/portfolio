/**
 * Single source of truth for Daanish Abdul Azeez's Data Analyst Portfolio.
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: "Daanish Abdul Azeez",
    shortName: "Daanish Azeez",
    initials: "DA",
    title: "Data Analyst",
    location: "Kozhikode, Kerala, India",
    email: "daanishazeez@outlook.com",
    linkedin: "https://www.linkedin.com/in/daanish-abdulazeez",
    github: "https://github.com/dhaaanishh",
    availability: "Open to Work",
    resumeUrl: "./assets/Daanish_Abdul_Azeez_Resume.pdf",
    resumeFilename: "Daanish_Abdul_Azeez_Resume.pdf",
    heroHeadline: "Transforming Data into Actionable Business Insights.",
    heroDescription:
      "Data Analyst with a B.Sc. Computer Science background and hands-on experience in Python, SQL, Excel, Power BI, and Tableau.",
    contactHeadline: "Let's turn data into impact.",
    formspreeEndpoint: ""
  },

  verifiedResults: [
    {
      metric: "1.55M+",
      title: "Records Analyzed",
      detail: "Relational e-commerce transactions & event logs integrated across 9 Olist tables in PostgreSQL."
    },
    {
      metric: "R$13.22M+",
      title: "Sales Evaluated",
      detail: "Revenue, payment, and retention patterns distilled into 18 structured SQL analytical reports."
    },
    {
      metric: "91.89%",
      title: "On-Time Delivery",
      detail: "Fulfillment SLA reliability measured alongside a 3% repeat-customer retention opportunity."
    }
  ],

  capabilities: [
    {
      num: "01",
      title: "BI & KPI Dashboards",
      desc: "Executive-ready Power BI, Tableau, and Excel dashboards built with DAX, Power Query, and clean visual storytelling.",
      chips: ["Power BI", "Tableau", "DAX", "Power Query", "Excel", "KPI Reporting"],
      hotChip: "Power BI",
      chartMode: "verified"
    },
    {
      num: "02",
      title: "SQL & Relational Analytics",
      desc: "Multi-table joins, CTEs, subqueries, and window functions across PostgreSQL and MySQL to turn raw schemas into answers.",
      chips: ["SQL", "PostgreSQL", "MySQL", "CTEs", "Window Functions"],
      hotChip: "PostgreSQL",
      chartMode: "delivery"
    },
    {
      num: "03",
      title: "Python, EDA & Wrangling",
      desc: "Automated cleaning, transformation, and exploratory analysis using Pandas and NumPy to validate data quality fast.",
      chips: ["Python", "Pandas", "NumPy", "ETL", "EDA"],
      hotChip: "Python",
      chartMode: "retention"
    },
    {
      num: "04",
      title: "Applied ML & Vision",
      desc: "Practical statistical reasoning, image preprocessing, and deep learning classification pipelines for real-world data.",
      chips: ["Machine Learning", "Deep Learning", "Statistics", "Image Processing"],
      hotChip: "Deep Learning",
      chartMode: "sample"
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Ingest & Audit",
      flap: "FIRST",
      desc: "Connect relational tables, CSV exports, and operational logs; inspect nulls, duplicates, and schema joins."
    },
    {
      num: "02",
      title: "Clean & Model",
      flap: "NEXT",
      desc: "Standardize types, build Power Query / Python ETL steps, and define clean KPI measures in SQL or DAX."
    },
    {
      num: "03",
      title: "Explore & Query",
      flap: "THEN",
      desc: "Run exploratory analysis, cohort checks, CTEs, and window functions to surface real business drivers."
    },
    {
      num: "04",
      title: "Visualize & Ship",
      flap: "LAST",
      desc: "Deliver interactive dashboards and concise findings stakeholders can filter and act on immediately."
    }
  ],

  toolBoard: [
    {
      title: "BI & Analytics",
      tagStyle: "tag-white",
      items: [
        { name: "Microsoft Excel", cat: "Spreadsheets" },
        { name: "Power BI", cat: "BI Suite" },
        { name: "Tableau", cat: "Visuals" },
        { name: "DAX", cat: "Modeling" },
        { name: "Power Query", cat: "ETL" },
        { name: "Data Storytelling", cat: "Narrative" },
        { name: "KPI Reporting", cat: "Metrics" },
        { name: "Exploratory Analysis", cat: "EDA" }
      ]
    },
    {
      title: "Python & Databases",
      tagStyle: "tag-ink",
      items: [
        { name: "Python", cat: "Language" },
        { name: "SQL", cat: "Querying" },
        { name: "PostgreSQL", cat: "RDBMS" },
        { name: "MySQL", cat: "RDBMS" },
        { name: "Pandas", cat: "DataFrames" },
        { name: "NumPy", cat: "Arrays" },
        { name: "ETL Pipelines", cat: "Workflow" },
        { name: "Data Cleaning", cat: "Quality" }
      ]
    },
    {
      title: "ML, AI & Dev Tools",
      tagStyle: "tag-acc",
      items: [
        { name: "Machine Learning", cat: "Modeling" },
        { name: "Deep Learning", cat: "Neural Nets" },
        { name: "Statistics & Prob.", cat: "Math" },
        { name: "Image Processing", cat: "Vision" },
        { name: "Git", cat: "Version Ctrl" },
        { name: "GitHub", cat: "Repos" },
        { name: "Prompt Engineering", cat: "AI Tools" }
      ]
    }
  ],

  projects: [
    {
      id: "olist",
      number: "01",
      frameCode: "01A DA 400TX",
      title: "Olist E-Commerce Business Analytics",
      subtitle: "End-to-end SQL & Python analysis across 9 relational datasets.",
      category: "SQL · PostgreSQL · Python",
      technologies: ["Python", "SQL", "PostgreSQL", "Advanced Data Analytics"],
      summary:
        "Analyzed 1.55M+ Brazilian e-commerce records across 9 integrated relational tables to evaluate sales performance, delivery SLA reliability, and customer retention—producing 18 analytical reports.",
      metrics: [
        { label: "Records Analyzed", value: "1.55M+" },
        { label: "Datasets Integrated", value: "9" },
        { label: "Reports Generated", value: "18" },
        { label: "Sales Analyzed", value: "R$13.22M+" },
        { label: "On-Time Delivery", value: "91.89%" },
        { label: "Repeat Customers", value: "3%" }
      ],
      workflow: [
        "Integrated 9 relational datasets (orders, customers, items, payments, reviews, sellers, products, geolocation) in PostgreSQL.",
        "Built multi-table JOINs, CTEs, subqueries, aggregations, and window functions for cohort and delivery SLA analysis.",
        "Validated data quality and distributions in Python before generating 18 structured analytical reports."
      ],
      keyFindings: [
        "R$13.22M+ in sales analyzed across 1.55M+ records.",
        "91.89% on-time delivery rate, leaving 8.11% outside target SLA.",
        "3% repeat customer rate—highlighting retention as a major growth lever."
      ],
      screenshotPlaceholder: null
    },
    {
      id: "student-dashboard",
      number: "02",
      frameCode: "02A DA 400TX",
      title: "Student Analytics Dashboard",
      subtitle: "Interactive Power BI attendance & KPI monitoring dashboard.",
      category: "Power BI · DAX · Excel",
      technologies: ["Microsoft Excel", "Power BI", "DAX", "Power Query"],
      summary:
        "Developed an interactive student attendance dashboard tracking 5 core attendance KPIs with cleaned, transformed data and responsive slicer filtering.",
      metrics: [
        { label: "Attendance KPIs", value: "5" },
        { label: "ETL Layer", value: "Power Query" },
        { label: "Calculations", value: "DAX" }
      ],
      workflow: [
        "Cleaned and standardized attendance datasets using Microsoft Excel and Power Query.",
        "Created DAX measures for 5 core student attendance KPIs.",
        "Designed interactive filters and KPI reporting visuals for fast stakeholder slicing."
      ],
      keyFindings: [
        "Unified 5 key student attendance KPIs into a single interactive view.",
        "Eliminated manual spreadsheet filtering through dynamic Power BI slicers."
      ],
      screenshotPlaceholder:
        "Placeholder: Drop your actual Power BI Student Attendance Dashboard screenshot at ./assets/student-dashboard.png."
    },
    {
      id: "fracture-detection",
      number: "03",
      frameCode: "03A DA 400TX",
      title: "AI-Powered Fracture Detection System",
      subtitle: "Deep learning classification pipeline for medical X-ray images.",
      category: "Python · ML · Vision",
      technologies: ["Python", "Machine Learning", "Deep Learning", "Image Processing"],
      summary:
        "Built an AI-powered fracture detection system that preprocesses medical X-ray imagery and classifies bone fracture presence using deep learning techniques.",
      metrics: [
        { label: "Input Modality", value: "X-Ray" },
        { label: "Pipeline", value: "Preprocess → Train → Classify" },
        { label: "Stack", value: "Python / DL" }
      ],
      workflow: [
        "Implemented image preprocessing on medical X-ray scans in Python.",
        "Trained machine learning / deep learning models for visual fracture feature extraction.",
        "Built classification inference to assist in identifying bone fractures."
      ],
      keyFindings: [
        "Demonstrated end-to-end applied ML workflow from image preprocessing to classification.",
        "Model accuracy, dataset size, and clinical validation are intentionally omitted until verified."
      ],
      screenshotPlaceholder:
        "Placeholder: Add a verified architecture diagram or sample image here. No fabricated accuracy or clinical claims are shown."
    }
  ],

  experience: [
    {
      role: "Data Analyst Intern",
      company: "Febno Technologies",
      period: "July 2026 – Present",
      location: "Kinfra, Kakkanchery",
      details:
        "Data cleaning & transformation · Exploratory Data Analysis (EDA) · Interactive dashboard development · KPI reporting · Business intelligence & visualization with Python, Excel, Power BI, and Tableau."
    },
    {
      role: "Junior Software Engineer",
      company: "Regional Technologies",
      period: "August 2025 – March 2026",
      location: "Kozhikode, Kerala",
      details:
        "8 months practical software engineering · Coding, testing, debugging, application maintenance & cross-functional problem-solving."
    }
  ],

  education: [
    {
      degree: "Skill Diploma in Data Analytics",
      institution: "Techno Dot Academy of R&D&I",
      period: "July 2026 – January 2027 (Expected)",
      status: "In Progress"
    },
    {
      degree: "B.Sc. Computer Science",
      institution: "Calicut University",
      period: "June 2023 – March 2026",
      status: "Completed"
    }
  ],

  faqs: [
    {
      q: "What roles are you currently targeting?",
      a: "I am actively open to full-time Data Analyst, Business Intelligence (BI) Analyst, and Junior Data Analyst opportunities—on-site in Kerala, across India, or remote."
    },
    {
      q: "What is your strongest technical stack for day-one impact?",
      a: "Python (Pandas, NumPy), SQL (PostgreSQL, MySQL), Microsoft Excel, Power BI (DAX, Power Query), and Tableau—backed by a B.Sc. in Computer Science."
    },
    {
      q: "How does your Software Engineering experience help as a Data Analyst?",
      a: "Working 8 months as a Junior Software Engineer taught me clean code structure, debugging discipline, and how production databases and applications generate data—making my ETL and SQL work much more reliable."
    },
    {
      q: "Are the Olist E-Commerce numbers on this site real?",
      a: "Yes. All KPIs shown for Olist (1.55M+ records, 9 datasets, 18 analytical reports, R$13.22M+ sales, 91.89% on-time delivery, 3% repeat customers) are directly from my project. Any illustrative chart view is explicitly labeled Sample Demo."
    }
  ]
};
