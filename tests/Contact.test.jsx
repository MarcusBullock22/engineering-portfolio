import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Contact from "../src/sections/Contact";
import { profile } from "../src/data/profile";

afterEach(cleanup);

it("shows a direct email address without a contact form", () => {
  const { container } = render(<Contact />);
  const email = screen.getByRole("link", { name: profile.email });
  expect(email.href).toBe("mailto:" + profile.email);
  expect(container.querySelector("form")).toBeNull();
});

it.each([
  ["GitHub", profile.socials.github],
  ["LinkedIn", profile.socials.linkedin],
])("opens %s in an isolated tab", (name, url) => {
  render(<Contact />);
  const link = screen.getByRole("link", { name });
  expect(link.href).toBe(url);
  expect(link.target).toBe("_blank");
  expect(link.rel).toBe("noopener noreferrer");
});
