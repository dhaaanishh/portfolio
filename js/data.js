/**
 * Single source of truth for Daanish Abdul Azeez's Data Analyst Portfolio.
 * Update projects, skills, certifications, or form config here without touching UI logic.
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: "Daanish Abdul Azeez",
    initials: "DA",
    title: "Data Analyst",
    rotatingTitles: [
      "Data Analyst",
      "BI & Dashboard Developer",
      "SQL & Python Analyst",
      "Data Storyteller"
    ],
    location: "Kozhikode, Kerala, India",
    email: "daanishazeez@outlook.com",
    linkedin: "https://www.linkedin.com/in/daanish-abdulazeez",
    availability: "Open to Work",
    availabilityNote: "Available for Data Analyst and Business Intelligence opportunities.",
    resumeUrl: "./assets/Daanish_Abdul_Azeez_Resume.pdf",
    resumeFilename: "Daanish_Abdul_Azeez_Resume.pdf",
    /** Optional: add your photo to ./assets/profile.jpg and set hasPhoto: true */
    photoUrl: "./assets/profile.jpg",
    hasPhoto: false,
    heroHeadline: "Transforming Data into Actionable Business Insights.",
    heroDescription:
      "Data Analyst with a B.Sc. Computer Science background and hands-on experience in Python, SQL, Excel, Power BI, and Tableau. Passionate about transforming complex datasets into meaningful insights through analytics, visualization, and interactive dashboards.",
    contactHeadline: "Let's Turn Data into Impact.",
    /**
     * Optional Formspree endpoint to submit the contact form directly without opening an email client.
     * Example: "https://formspree.io/f/yourFormId"
     * Leave empty ("") to keep honest mailto draft handoff (no fake success message).
     */
    formspreeEndpoint: ""
  },

  verifiedKpis: [
    {
      id: "records",
      label: "Records Analyzed",
      value: 1.55,
      decimals: 2,
      suffix: "M+",
      source: "Olist E-Commerce Project",
      detail: "Relational e-commerce transactions & event logs"
    },
    {
      id: "sales",
      label: "Sales Analyzed",
      value: 13.22,
      decimals: 2,
      prefix: "R$",
      suffix: "M+",
      source: "Olist E-Commerce Project",
      detail: "Brazilian e-commerce revenue evaluated"
    },
    {
      id: "ontime",
      label: "On-Time Delivery",
      value: 91.89,
      decimals: 2,
      suffix: "%",
      source: "Olist E-Commerce Project",
      detail: "Orders delivered within promised SLA"
    },
    {
      id: "datasets",
      label: "Relational Datasets",
      value: 9,
      decimals: 0,
      suffix: "",
      source: "Olist E-Commerce Project",
      detail: "Integrated into a unified SQL schema"
    },
    {
      id: "reports",
      label: "Analytical Reports",
      value: 18,
      decimals: 0,
      suffix: "",
      source: "Olist E-Commerce Project",
      detail: "Business intelligence SQL outputs generated"
    },
    {
      id: "repeat",
      label: "Repeat Customers",
      value: 3,
      decimals: 0,
      suffix: "%",
      source: "Olist E-Commerce Project",
      detail: "Key retention opportunity identified"
    }
  ],

  about: {
    lead: "I turn raw, multi-source data into clear narratives that help teams make faster, smarter decisions.",
    paragraphs: [
      "I'm a Data Analyst based in Kozhikode, Kerala, grounded in a B.Sc. in Computer Science from Calicut University. My focus sits at the intersection of analytical thinking, structured problem-solving, and clear visual communication.",
      "Across internships and hands-on projects, I work with Python, SQL, PostgreSQL, Excel, Power BI, and Tableau to clean messy datasets, uncover patterns through exploratory analysis, and build KPI-driven dashboards stakeholders can actually act on.",
      "My earlier software engineering foundation helps me write clean, maintainable queries and understand how data flows through real applications—while keeping my career squarely focused on Data Analytics and Business Intelligence."
    ],
    highlights: [
      { label: "Primary Focus", value: "Data Analytics & BI" },
      { label: "Core Stack", value: "Python, SQL, Excel, Power BI, Tableau" },
      { label: "Academic Base", value: "B.Sc. Computer Science" },
      { label: "Location", value: "Kozhikode, Kerala, India" }
    ]
  },

  skillCategories: [
    {
      id: "bi",
      title: "Data Analytics & Business Intelligence",
      icon: "bar-chart-3",
      accent: "cyan",
      description: "Turning structured metrics into executive-ready dashboards and KPI stories.",
      skills: [
        "Microsoft Excel",
        "Power BI",
        "Tableau",
        "DAX",
        "Power Query",
        "Data Storytelling",
        "KPI Reporting",
        "Exploratory Data Analysis"
      ]
    },
    {
      id: "prog",
      title: "Programming & Databases",
      icon: "database",
      accent: "blue",
      description: "Querying, cleaning, transforming, and automating multi-table datasets.",
      skills: [
        "Python",
        "SQL",
        "PostgreSQL",
        "MySQL",
        "Pandas",
        "NumPy",
        "ETL",
        "Data Cleaning & Transformation"
      ]
    },
    {
      id: "ml",
      title: "Machine Learning & AI",
      icon: "brain-circuit",
      accent: "emerald",
      description: "Applying statistical reasoning and vision models to real-world problems.",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Statistics and Probability",
        "Image Processing"
      ]
    },
    {
      id: "tools",
      title: "Developer Tools",
      icon: "wrench",
      accent: "indigo",
      description: "Version control, collaboration, and modern AI-assisted workflows.",
      skills: [
        "Git",
        "GitHub",
        "Prompt Engineering"
      ]
    }
  ],

  experience: [
    {
      id: "febno",
      role: "Data Analyst Intern",
      company: "Febno Technologies",
      period: "July 2026 – Present",
      location: "Kinfra, Kakkanchery",
      primary: true,
      badge: "Current · Data Analytics",
      summary:
        "Focused on end-to-end data analysis workflows—from raw dataset preparation to stakeholder-ready interactive dashboards.",
      bullets: [
        "Data cleaning and transformation to improve accuracy and consistency.",
        "Exploratory Data Analysis (EDA) to uncover trends, anomalies, and business drivers.",
        "Interactive dashboard development and visual storytelling.",
        "KPI reporting aligned with operational and business goals.",
        "Business intelligence and data visualization across reporting tools.",
        "Hands-on analytics using Python, Excel, Power BI, and Tableau."
      ],
      tools: ["Python", "Excel", "Power BI", "Tableau", "EDA", "KPI Reporting"]
    },
    {
      id: "regional",
      role: "Junior Software Engineer",
      company: "Regional Technologies",
      period: "August 2025 – March 2026",
      location: "Kozhikode, Kerala",
      primary: false,
      badge: "8 Months · Software Foundation",
      summary:
        "Built practical engineering discipline that supports clean analytical scripting and collaborative technical delivery.",
      bullets: [
        "Coding, testing, debugging, and ongoing application maintenance.",
        "Cross-functional collaboration and structured technical problem-solving."
      ],
      tools: ["Software Engineering", "Testing", "Debugging", "Collaboration"]
    }
  ],

  projects: [
    {
      id: "olist",
      number: "01",
      title: "Olist E-Commerce Business Analytics",
      subtitle: "End-to-end SQL & Python analysis across 9 integrated relational datasets.",
      category: "Data Analytics · SQL · BI",
      featured: true,
      gridClass: "lg:col-span-7 lg:row-span-2",
      theme: "olist",
      technologies: ["Python", "SQL", "PostgreSQL", "Advanced Data Analytics"],
      summary:
        "Analyzed 1.55M+ Brazilian e-commerce records across 9 relational tables to evaluate sales performance, delivery SLA reliability, and customer retention—producing 18 actionable analytical reports.",
      metrics: [
        { label: "Records Analyzed", value: "1.55M+" },
        { label: "Datasets Integrated", value: "9" },
        { label: "Reports Generated", value: "18" },
        { label: "Sales Analyzed", value: "R$13.22M+" },
        { label: "On-Time Delivery", value: "91.89%" },
        { label: "Repeat Customers", value: "3%" }
      ],
      workflow: [
        "Data integration: unified 9 relational datasets (orders, customers, items, payments, reviews, sellers, products, and geolocation) in PostgreSQL.",
        "Advanced SQL querying: built multi-table JOINs, CTEs, subqueries, aggregations, and window functions for cohort and SLA analysis.",
        "Exploratory analysis in Python to validate data quality, check nulls/duplicates, and summarize distributions.",
        "Generated 18 structured analytical reports covering revenue drivers, delivery efficiency, and repeat-purchase behavior."
      ],
      keyFindings: [
        "R$13.22M+ in total sales analyzed across 1.55M+ operational records.",
        "Strong fulfillment reliability with 91.89% on-time delivery, leaving 8.11% of orders outside target SLA.",
        "Only 3% repeat customers, highlighting customer retention as a major lever for sustainable growth."
      ],
      businessFocus: [
        "Customer retention strategy & cohort opportunity",
        "Sales optimization across orders and payment behavior",
        "Operational efficiency & on-time delivery monitoring"
      ],
      screenshotPlaceholder: null
    },
    {
      id: "student-dashboard",
      number: "02",
      title: "Student Analytics Dashboard",
      subtitle: "Interactive Power BI attendance & KPI monitoring dashboard.",
      category: "Business Intelligence · Power BI",
      featured: false,
      gridClass: "lg:col-span-5 lg:row-span-1",
      theme: "powerbi",
      technologies: ["Microsoft Excel", "Power BI", "DAX", "Power Query"],
      summary:
        "Built an interactive student attendance dashboard tracking 5 core attendance KPIs with cleaned, transformed data and responsive slicer filtering.",
      metrics: [
        { label: "Attendance KPIs", value: "5" },
        { label: "ETL Layer", value: "Power Query" },
        { label: "Calculations", value: "DAX" }
      ],
      workflow: [
        "Performed data cleaning, standardization, and transformation in Microsoft Excel and Power Query.",
        "Modeled attendance measures and KPI logic using DAX.",
        "Designed interactive filters and drill-ready visual layouts for clear KPI reporting."
      ],
      keyFindings: [
        "Centralized 5 key student attendance KPIs into a single interactive view.",
        "Enabled rapid slice-and-dice filtering across attendance records without manual spreadsheet rework.",
        "Demonstrated practical end-to-end BI delivery using Excel, Power Query, DAX, and Power BI."
      ],
      businessFocus: [
        "Attendance monitoring & reporting clarity",
        "Self-service filtering & stakeholder usability"
      ],
      screenshotPlaceholder:
        "Placeholder: Drop your actual Power BI Student Attendance Dashboard screenshot at ./assets/student-dashboard.png and wire it in js/data.js."
    },
    {
      id: "fracture-detection",
      number: "03",
      title: "AI-Powered Fracture Detection System",
      subtitle: "Deep learning classification pipeline for medical X-ray imagery.",
      category: "Machine Learning · Computer Vision",
      featured: false,
      gridClass: "lg:col-span-5 lg:row-span-1",
      theme: "healthcare",
      technologies: ["Python", "Machine Learning", "Deep Learning", "Image Processing"],
      summary:
        "Developed an AI-powered fracture detection system that preprocesses medical X-ray images and classifies fracture presence using deep learning techniques.",
      metrics: [
        { label: "Input Modality", value: "X-Ray" },
        { label: "Pipeline", value: "Preprocess → Train → Classify" },
        { label: "Stack", value: "Python / DL" }
      ],
      workflow: [
        "Image preprocessing: prepared medical X-ray imagery for consistent model ingestion.",
        "Model training: trained machine learning / deep learning models in Python for visual feature extraction.",
        "Fracture classification: built the inference flow to assist in identifying bone fractures from X-ray scans."
      ],
      keyFindings: [
        "Demonstrated end-to-end applied ML workflow from raw image preprocessing through classification.",
        "Strengthened practical foundations in Python, computer vision, and analytical problem-solving.",
        "Note: Model accuracy, dataset size, and clinical validation metrics are intentionally omitted until verified."
      ],
      businessFocus: [
        "Applied healthcare AI exploration",
        "Structured computer vision preprocessing & classification"
      ],
      screenshotPlaceholder:
        "Placeholder: Add a verified architecture diagram or sanitized sample screenshot if desired. No fabricated accuracy or clinical claims are shown."
    }
  ],

  education: [
    {
      id: "diploma",
      degree: "Skill Diploma in Data Analytics",
      institution: "Techno Dot Academy of R&D&I",
      period: "July 2026 – January 2027 (Expected)",
      status: "In Progress",
      icon: "award",
      tags: ["Data Analytics", "Power BI", "SQL", "Python", "Tableau"]
    },
    {
      id: "bsc",
      degree: "B.Sc. Computer Science",
      institution: "Calicut University",
      period: "June 2023 – March 2026",
      status: "Completed",
      icon: "graduation-cap",
      tags: ["Computer Science", "Databases", "Programming", "Problem Solving"]
    }
  ]
};
