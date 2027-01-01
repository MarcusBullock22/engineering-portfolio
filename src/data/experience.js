export const experience = [
  {
    company: "Maximus",
    role: "Principal Data Engineer",
    period: "Apr 2026 – Present",
    blurb:
      "I lead the design of a shared data platform for defense teams, from the first import to the APIs that applications query.",
    bullets: [
      "Work with analysts and application teams to decide which system owns each field. I build those rules into the shared data model so applications resolve conflicting records consistently.",
      "Cut airfield lookup time to about 400 milliseconds by moving repeated calculations out of the Go API. DuckDB prepares the data in advance and writes it to Parquet.",
      "Build repeatable migrations into PostgreSQL and check for missing records, duplicate identifiers and broken relationships before release.",
      "Plan releases with application and infrastructure teams. I walk engineers through the data dependencies and the checks we use to catch migration errors.",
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
    ],
  },
  {
    company: "Halvik (Prime) & GDIT (Sub)",
    role: "Senior Data Engineer & Data Scientist",
    period: "Aug 2024 – Apr 2026",
    blurb:
      "I led data engineering and applied AI work for U.S. Army Special Operations Command. Analysts and command teams used our APIs and dashboards to access operational data.",
    bullets: [
      "Built machine learning pipelines and reporting APIs with Azure Databricks and SQL Server.",
      "Used language models to sort documents and draft intelligence briefs, reducing manual effort by more than 60%.",
      "Connected Vantage, SharePoint and SQL data to mission dashboards. Analysts could trace the reports back to their sources using Power BI and Collibra.",
      "Worked with military and civilian teams to agree on data definitions and reuse the same APIs across projects.",
    ],
    tags: ["Azure Databricks", "Python", "SQL", "LLMs", "Power BI", "Collibra"],
  },
  {
    company: "AgAmerica Lending",
    role: "Data Engineer",
    period: "Mar 2024 – Aug 2024",
    blurb:
      "I built the pipelines and reports that lending teams used to assess land values and borrower risk.",
    bullets: [
      "Combined Salesforce, Yardi and third-party data in Azure Data Factory for Power BI reports and financial models.",
      "Optimized database structures and rewrote SQL stored procedures, reducing report latency by 35%.",
      "Automated Data Factory deployments through development, QA and production with Azure DevOps.",
    ],
    tags: ["Azure Data Factory", "Azure DevOps", "SQL", "Power BI", "Python"],
  },
  {
    company: "Data Age Business Systems",
    role: "Software Engineer",
    period: "Nov 2017 – Feb 2024",
    blurb:
      "I worked on PawnMaster, building software and reports for more than 600 retail and financial customers.",
    bullets: [
      "Built barcode scanning tools and internal messaging services with .NET Core and Azure Service Bus.",
      "Wrote SQL Server reports and debugged how transaction data reached customer reports.",
      "Refactored legacy FoxPro code and added features in C# and SSRS.",
    ],
    tags: [".NET", "SQL Server", "SSRS", "Azure", "C#", "FoxPro"],
  },
  {
    company: "Kingston Healthcare",
    role: "Help Desk Technician",
    period: "May 2015 – Oct 2017",
    blurb:
      "I supported staff across more than 30 healthcare facilities and automated parts of employee onboarding.",
    bullets: [
      "Cut onboarding time in half by automating Active Directory account creation with PowerShell.",
      "Resolved Tier 2 issues with Windows Server, SCCM and Cisco networks. Managed user access through Group Policy.",
    ],
    tags: ["PowerShell", "Active Directory", "Windows Server", "SCCM", "Cisco"],
  },
];
