import { it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Projects from "../src/sections/Projects";
import Notes from "../src/sections/Notes";
import PortfolioSite from "../src/PortfolioSite";
afterEach(cleanup);
it("filters projects and restores all cards", async () => {
  render(<Projects />);
  const user = userEvent.setup();
  const count = screen.getAllByRole("heading", { level: 3 }).length;
  await user.click(screen.getByRole("button", { name: "AI" }));
  expect(screen.queryByText("All Along the Jordans")).toBeNull();
  expect(screen.getByText("GE Ledger · OSRS Market Analyzer")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "All" }));
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(count);
});
it("opens and closes an inline note", async () => {
  // jsdom lacks the native dialog methods.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  render(<Notes />);
  const user = userEvent.setup();
  await user.click(screen.getByText("Read about cold starts and sign-in"));
  expect(screen.getByRole("dialog")).toBeTruthy();
  await user.click(screen.getByText("Close"));
  expect(screen.queryByRole("dialog")).toBeNull();
});
it("links each navigation entry to a unique section and closes the menu", async () => {
  const { container } = render(<PortfolioSite />);
  const links = container.querySelectorAll("nav li a");
  expect(links.length).toBe(container.querySelectorAll("main section").length);
  for (const link of links)
    expect(container.querySelectorAll("section" + link.hash)).toHaveLength(1);
  expect(container.querySelector('a[href=""]')).toBeNull();
  const user = userEvent.setup();
  const menu = screen.getByText("Menu");
  await user.click(menu);
  expect(menu.getAttribute("aria-expanded")).toBe("true");
  await user.click(links[2]);
  expect(menu.getAttribute("aria-expanded")).toBe("false");
});

it("opens every project destination in an isolated tab", () => {
  render(<Projects />);
  for (const name of ["Repo", "Play game", "Live Demo"]) {
    for (const link of screen.getAllByRole("link", { name })) {
      expect(link.target).toBe("_blank");
      expect(link.rel).toBe("noopener noreferrer");
    }
  }
});
it("opens the credit risk paper in a separate tab", () => {
  render(<Notes />);
  const link = screen.getByRole("link", { name: "Read the capstone (PDF)" });
  expect(link.target).toBe("_blank");
  expect(link.pathname).toBe("/documents/Bullock_Credit_Risk_Capstone.pdf");
});

it("links the featured engineering projects to their standalone repositories", () => {
  render(<Projects />);
  const links = screen
    .getAllByRole("link", { name: "Repo" })
    .map((link) => link.href);
  for (const name of [
    "retail-delta-lakehouse",
    "transaction-anomaly-monitor",
    "folio-scholarships",
    "ge-ledger",
    "retail-sql-analytics",
    "guild-raid-coordinator",
    "animal-rescue-analytics",
    "deep-q-learning-maze",
    "ffxiv-hot-potato",
    "all-along-the-jordans",
  ]) {
    expect(links).toContain("https://github.com/MarcusBullock22/" + name);
  }
});

it("keeps featured case studies and the full index available", async () => {
  const { container } = render(<Projects />);
  expect(container.querySelectorAll("article")).toHaveLength(12);
  const studies = screen.getAllByText("Case study");
  expect(studies).toHaveLength(3);
  await userEvent.click(studies[2]);
  expect(studies[2].parentElement.open).toBe(true);
  expect(screen.getByRole("link", { name: "Try the cutoff" }).pathname).toBe(
    "/demos/data-quality/index.html",
  );
});

it("opens the current job by default and lets readers expand earlier roles", async () => {
  const { container } = render(<PortfolioSite />);
  const jobs = container.querySelectorAll("#experience details");
  expect(jobs[0].open).toBe(true);
  expect(jobs[1].open).toBe(false);
  await userEvent.click(jobs[1].querySelector("summary"));
  expect(jobs[1].open).toBe(true);
});

it("links the personal story directly to the same game as Projects", () => {
  render(<PortfolioSite />);
  const story = screen.getByRole("link", { name: "All Along the Jordans" });
  expect(story.pathname).toBe("/games/jordans/index.html");
  expect(story.href).toBe(screen.getByRole("link", { name: "Play game" }).href);
  expect(story.target).toBe("_blank");
  expect(story.rel).toBe("noopener noreferrer");
});

it("shows the verified employment timeline in reverse chronological order", () => {
  const { container } = render(<PortfolioSite />);
  const rows = Array.from(
    container.querySelectorAll("#experience summary"),
    (row) => [
      row.lastElementChild.textContent,
      row.firstElementChild.textContent,
    ],
  );
  expect(rows).toEqual([
    ["Maximus", "Apr 2026 – Present"],
    ["Halvik (Prime) & GDIT (Sub)", "Aug 2024 – Apr 2026"],
    ["AgAmerica Lending", "Mar 2024 – Aug 2024"],
    ["Data Age Business Systems", "Nov 2017 – Feb 2024"],
    ["Kingston Healthcare", "May 2015 – Oct 2017"],
  ]);
});

it("explains each featured decision, sample result and next step", async () => {
  render(<Projects />);
  const user = userEvent.setup();
  for (const summary of screen.getAllByText("Case study")) {
    await user.click(summary);
    const study = summary.parentElement;
    expect(
      Array.from(study.querySelectorAll("dt"), (el) => el.textContent),
    ).toEqual([
      "Problem",
      "Design decision",
      "Sample result",
      "What I’d change",
    ]);
    expect(study.querySelectorAll("dd")).toHaveLength(4);
    await user.click(summary);
    expect(study.open).toBe(false);
  }
});
