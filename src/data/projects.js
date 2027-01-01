export const gameUrl = "/games/jordans/index.html";

const repo = (path) => ({
  label: "Repo",
  href: "https://github.com/MarcusBullock22/" + path,
});
const demo = (href, label = "Live Demo") => ({
  label,
  href,
});

// Only expose the demo when a public origin is configured.
const folioUrl = import.meta.env.VITE_FOLIO_URL?.trim();
const folioDemo = /^https:\/\/[^/\s]+\/?$/.test(folioUrl ?? "")
  ? [demo(new URL("/demo", folioUrl).href)]
  : [];

// Order determines which three projects appear first on wide screens.
export const projects = [
  {
    name: "MAI · AI Personal Assistant",
    preview: "/mai-preview.png",
    study: {
      problem:
        "What happens when the microphone picks up the wrong meeting length?",
      design:
        "I separated finding a time from booking it. The browser uses a small set of commands and shows the proposed change for approval. That costs an extra click, but a misheard request can’t silently change the calendar.",
      result:
        "Ask for 45 minutes on the sample day. MAI finds 9:30 to 10:15 a.m. between existing meetings. The calendar stays at three events until you confirm the fourth.",
      next: "I’d test more ways of asking for the same time slot and track how often people correct the proposed duration.",
    },
    group: "AI",
    desc: "MAI finds time between meetings and asks before booking. The browser demo uses fictional data. The Windows app adds optional AI replies.",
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
    study: {
      problem:
        "A missing customer can make a sale disappear from a report. A duplicate customer can count it twice.",
      design:
        "I used left joins to keep unmatched orders for investigation and stopped publication on duplicate lookup keys. Rebuilding the full snapshot handles corrections and deletions, but it also rereads unchanged orders.",
      result:
        "Of seven sample orders, three paid orders totaled $107.50. One was canceled and three failed validation. The recovery test restored the $107.50 total after a bad load left only $60.",
      next: "Before switching to incremental loads, I’d require a reliable ordering of changes and an explicit way to identify deleted orders.",
    },
    group: "Data",
    desc: "A daily sales report combines S3 orders, PostgreSQL customer records and a product API. Each rejected order keeps its reason.",
    links: [repo("retail-delta-lakehouse")],
    stack: ["Databricks", "PySpark", "Delta Lake", "SQL"],
  },
  {
    name: "AI Data Quality Monitor",
    preview: "/monitor-preview.png",
    study: {
      problem:
        "How many ordinary transactions would a reviewer have to check to catch ten unusual ones?",
      design:
        "I trained an Isolation Forest on 500 synthetic transactions and added ten anomalies for scoring. Raising the cutoff shortens the review queue, with the risk of missing unusual orders.",
      result:
        "At zero, the model flagged 20 records, including all ten anomalies. At 0.030, it flagged just the ten anomalies. The sample reuses training rows, so these numbers only describe this demo.",
      next: "I’d choose the cutoff on a separate validation set, then measure missed cases and daily review volume on unseen transactions.",
    },
    review: "/demos/data-quality/index.html",
    group: "AI",
    desc: "An interactive review queue for unusual prices, quantities, discounts and shipping times. Upload a CSV or try the 510 sample transactions.",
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
    links: [demo(gameUrl, "Play game"), repo("all-along-the-jordans")],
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
