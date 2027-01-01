import { ExternalLink, Code2 } from "lucide-react";

const repo = (path) => ({
  label: "Repo",
  href: "https://github.com/MarcusBullock22/" + path,
  icon: Code2,
});
const demo = (href, label = "Live Demo") => ({
  label,
  href,
  icon: ExternalLink,
});

// Configure after Railway assigns the public domain. Omit the button until then.
const folioUrl = import.meta.env.VITE_FOLIO_URL?.trim();
const folioDemo = /^https:\/\/[^/\s]+\/?$/.test(folioUrl ?? "")
  ? [demo(new URL("/demo", folioUrl).href)]
  : [];

// Order determines which three projects appear first on wide screens.
export const projects = [
  {
    name: "MAI · AI Personal Assistant",
    preview: "/mai-preview.png",
    study:
      "A calendar assistant needs a way to catch a misheard request. MAI shows the proposed change before it writes to the calendar. Try moving a meeting in the demo and check the proposed time before confirming.",
    group: "AI",
    desc: "Talk to an animated assistant, find time between meetings and confirm a calendar change. The browser demo uses fictional data. The Windows edition adds optional AI replies.",
    links: [
      demo("/mai/index.html"),
      repo("mai-ai-assistant"),
      demo(
        "https://github.com/MarcusBullock22/mai-ai-assistant/blob/main/ARCHITECTURE.md",
        "Architecture",
      ),
    ],
    stack: ["Rust", "Tauri", "JavaScript", "Web Speech", "OpenAI"],
  },
  {
    name: "Retail Delta Lakehouse",
    preview: "/lakehouse.svg",
    study:
      "A bad load can change the daily revenue total. The pipeline checks orders before aggregation and keeps previous table versions in Delta Lake. The recovery exercise restores an earlier snapshot so you can compare the totals.",
    group: "Data",
    desc: "Trace retail orders from S3, PostgreSQL, and a product API through validation and daily revenue reporting. Restore a previous Delta snapshot after a bad load.",
    links: [repo("retail-delta-lakehouse")],
    stack: ["Databricks", "PySpark", "Delta Lake", "SQL"],
  },
  {
    name: "AI Data Quality Monitor",
    preview: "/monitor-preview.png",
    study:
      "I wanted to see how much review work a model creates. At the default cutoff in the sample, the model flags 20 transactions. Ten are false positives. Move the cutoff to see how many real anomalies a smaller review queue would miss.",
    review: "/demos/data-quality/index.html",
    group: "AI",
    desc: "Flag unusual prices, discounts, quantities, and shipping times with Isolation Forest. Review flagged records in a CSV upload or explore precision and recall on 510 synthetic transactions.",
    links: [
      demo("https://transaction-anomaly-monitor.streamlit.app/"),
      repo("transaction-anomaly-monitor"),
    ],
    stack: ["Python", "scikit-learn", "Pandas", "Streamlit"],
  },
  {
    name: "Folio · Scholarship Tracker",
    group: "Data",
    desc: "Explore scholarship matches, track deadlines and see how application decisions affect funding. Folio imports listings into PostgreSQL and ranks them by topic, deadline and award size.",
    links: [...folioDemo, repo("folio-scholarships")],
    stack: ["Python", "Flask", "PostgreSQL", "ETL", "Docker"],
  },
  {
    name: "Search & Rescue Candidate Locator",
    group: "Data",
    desc: "Filter animal shelter records by rescue specialty. A Python dashboard queries MongoDB to narrow the search for dogs suited to water, wilderness, or disaster response.",
    links: [repo("animal-rescue-analytics")],
    stack: ["MongoDB", "PyMongo", "Dash", "Pandas"],
  },
  {
    name: "Retail Margin & Cash Reporting",
    group: "Data",
    desc: "Reconcile sales, repairs, layaways, and cash drawer activity for a store’s local reporting period. The SQL report calculates gross margin and handles days with no sales.",
    links: [repo("retail-sql-analytics")],
    stack: ["SQL Server", "T-SQL", "Reporting"],
  },
  {
    name: "GE Ledger · OSRS Market Analyzer",
    group: "AI",
    desc: "Search for an Old School RuneScape item, forecast its price from Grand Exchange history, and estimate the potential return on a trade.",
    links: [demo("https://ge-ledger.streamlit.app/"), repo("ge-ledger")],
    stack: ["Streamlit", "TensorFlow", "LSTM", "Pandas"],
  },
  {
    name: "Treasure Maze Agent",
    group: "AI",
    desc: "Train an agent to find treasure in a maze using deep Q-learning. It learns from stored moves and rewards, then tests its route from different starting cells.",
    links: [repo("deep-q-learning-maze")],
    stack: ["Python", "Keras", "NumPy", "Reinforcement learning"],
  },
  {
    name: "The Swamp · Discord Bot",
    group: "Automation",
    desc: "Set up a guild server, let members choose their class and raid role, and give officers commands to schedule raids, set capacity, and check signups.",
    links: [repo("guild-raid-coordinator")],
    stack: ["Python", "discord.py", "Discord API"],
  },
  {
    name: "All Along the Jordans",
    group: "Games",
    desc: "Play the browser adaptation of our 2013 Flash RPG. Fight through the Dark Lord’s guards to recover Guy’s stolen red Jordans.",
    links: [
      demo("/games/jordans/index.html", "Play game"),
      repo("all-along-the-jordans"),
    ],
    stack: ["JavaScript", "Canvas", "Pixel art"],
  },
  {
    name: "Hot Potato Game Manager",
    group: "Games",
    desc: "Manage a multiplayer dice game in the browser. Track eliminations, recalculate payouts when players leave, and export the round history as JSON.",
    links: [
      demo("https://hot-potato-game-manager.streamlit.app/"),
      repo("hot-potato-game-manager"),
    ],
    stack: ["Python", "Streamlit", "Unit testing"],
  },
  {
    name: "FFXIV Hot Potato Plugin",
    group: "Games",
    desc: "Run a party dice game inside Final Fantasy XIV. The plugin reads rolls, tracks turn order, announces eliminations, and adds new losing numbers each round.",
    links: [repo("ffxiv-hot-potato")],
    stack: ["C#", "Dalamud", "Event handling"],
  },
];
