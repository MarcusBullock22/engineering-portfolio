export const experience = [
  {
    company: "Maximus",
    role: "Data Engineer SME",
    period: "Apr 2026 – Present",
    blurb:
      "I help defense teams build a shared data platform. My work spans the data model, the pipelines that populate it, and the APIs that applications use to query it.",
    bullets: [
      "Design shared schemas and define which system owns each field so teams can reconcile conflicting records across applications.",
      "Build repeatable migrations from legacy systems into PostgreSQL, with checks for missing records, duplicate identifiers, and broken relationships.",
      "Develop Go APIs for geospatial searches and use DuckDB and Parquet to prepare frequently requested data ahead of time.",
      "Cut response time for an airfield lookup from about 7.8 seconds to 400 milliseconds by moving repeated calculations out of the request path.",
      "Work with application and infrastructure engineers to document data dependencies, test migrations, and plan releases.",
    ],
    tags: [
      "Go",
      "Python",
      "SQL",
      "PostgreSQL",
      "DuckDB",
      "Parquet",
      "S3",
      "Docker",
      "Data Modeling",
      "Geospatial APIs",
    ],
  },
  {
    company: "Halvik (Prime) & GDIT (Sub)",
    role: "Senior Data Engineer & Data Scientist",
    period: "Aug 2023 – Apr 2026",
    blurb:
      "Led data engineering and AI efforts across the U.S. Army’s Special Operations Command, delivering secure, scalable pipelines and operational analytics.",
    bullets: [
      "Architected and deployed end-to-end ML pipelines and reporting APIs in Azure Databricks and SQL Server, accelerating decision cycles for analysts and command teams.",
      "Built governed self-service analytics with Power BI and Collibra, improving data quality, usability, and lineage across classified and unclassified environments.",
      "Productionized LLM-powered workflows for document triage and intelligence brief generation in ADE (All-Domain Environment), reducing manual effort by 60%+.",
      "Automated integration between Vantage, SharePoint, and internal SQL data sources, enabling seamless ingestion for mission dashboards.",
      "Partnered with military and civilian stakeholders to gather requirements, ship enhancements, and reduce time-to-insight with reusable data contracts and APIs.",
    ],
    tags: [
      "Azure",
      "Databricks",
      "Python",
      "SQL",
      "LLMs",
      "Power BI",
      "Collibra",
      "APIs",
      "DevOps",
    ],
  },
  {
    company: "AgAmerica Lending",
    role: "Data Engineer",
    period: "Mar 2023 – Aug 2023",
    blurb:
      "Modernized data infrastructure and automated cloud workflows to support financial analytics and lending operations.",
    bullets: [
      "Built and automated Azure Data Factory ELT pipelines to unify Salesforce, Yardi, and third-party sources into governed analytics models.",
      "Implemented CI/CD pipelines across Development, QA, and Production environments using Azure DevOps, enabling safe and repeatable ADF deployments.",
      "Optimized database structures and rewritten SQL stored procedures, reducing report latency by 35% and improving operational SLA compliance.",
      "Developed Power BI dashboards and financial models that increased visibility into land value analytics and borrower risk scoring.",
    ],
    tags: [
      "Azure",
      "ADF",
      "Azure DevOps",
      "SQL",
      "CI/CD",
      "Power BI",
      "Python",
    ],
  },
  {
    company: "Data Age Business Systems",
    role: "Software Engineer → Mid-Level Developer",
    period: "Nov 2017 – Feb 2024",
    blurb:
      "Led modernization of .NET systems, SSRS reporting, and real-time data tools for 600+ retail and financial customers.",
    bullets: [
      "Built internal .NET Core messaging services and barcode scanning tools integrated with Azure Service Bus.",
      "Owned SQL Server report development, debugging, and customer-facing data workflows for transactional systems.",
      "Refactored legacy FoxPro functionality while engineering high-value enhancements in C#/.NET and SSRS.",
    ],
    tags: [".NET", "SQL Server", "SSRS", "Azure", "C#", "Legacy Support"],
  },
  {
    company: "Kingston Healthcare",
    role: "Help Desk Specialist",
    period: "Apr 2015 – Oct 2017",
    blurb:
      "Delivered enterprise-level IT support and automation for a multi-location healthcare provider network.",
    bullets: [
      "Automated Active Directory account provisioning using PowerShell, reducing onboarding time by 50% across 30+ facilities.",
      "Provided Tier 2 support for SCCM, Cisco networking, and Windows Server-based systems across the enterprise.",
      "Implemented identity and access controls with Group Policy Objects (GPOs), improving audit compliance and role accuracy.",
    ],
    tags: [
      "PowerShell",
      "Active Directory",
      "Windows Server",
      "SCCM",
      "Networking",
    ],
  },
];
