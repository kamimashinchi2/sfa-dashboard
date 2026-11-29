/** @vitest-environment jsdom */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { act } from "react";
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { SafeInline, SafeMarkdown } from "./safeMarkdown";

const repo = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const chapters = [
  "MCFX-L00-C01",
  "MCFX-L01-C02",
  "MCFX-L01-C05",
  "MCFX-L01-C06",
  "MCFX-L03-C05",
  "MCFX-L04-C06",
  "MCFX-L05-C04",
  "MCFX-L06-C04",
  "MCFX-L06-C05",
  "MCFX-L06-C06",
];

function chapter(id: string): { body: { en: string; fa: string }; title: { en: string; fa: string } } {
  return JSON.parse(readFileSync(join(repo, `content/v3/chapters/${id}.json`), "utf8"));
}

function render(source: string): { text: string; root: HTMLElement } {
  const host = document.createElement("div");
  document.body.appendChild(host);
  const root: Root = createRoot(host);
  act(() => {
    root.render(<SafeMarkdown source={source} />);
  });
  return { text: host.textContent ?? "", root: host };
}

describe("student chapter text", () => {
  const hosts: HTMLElement[] = [];
  afterEach(() => {
    for (const host of hosts) host.remove();
    hosts.length = 0;
  });

  it("does not inject HTML", () => {
    const source = readFileSync(join(repo, "app/lib/academy/safeMarkdown.tsx"), "utf8");
    expect(source).not.toMatch(/dangerouslySetInnerHTML/);
  });

  it("renders the real broken M1 and L00 strings", () => {
    const meta = chapter("MCFX-L01-C02");
    expect(meta.title.en).toContain("**Meta**Trade**r 5**");
    const title = document.createElement("div");
    hosts.push(title);
    const titleRoot = createRoot(title);
    act(() => {
      titleRoot.render(<SafeInline source={meta.title.en} />);
    });
    expect(title.textContent).toContain("MetaTrader 5");
    expect(title.textContent).not.toContain("**");
    expect(title.querySelector("strong")?.textContent).toBe("MetaTrader 5");

    const gold = chapter("MCFX-L01-C06");
    expect(gold.body.en).toContain("**GOLD-B**");
    const goldView = render(gold.body.en);
    hosts.push(goldView.root);
    expect(goldView.text).toContain("GOLD-B");
    expect(goldView.text).not.toContain("**");
    const strongs = [...goldView.root.querySelectorAll("strong")].map((node) => node.textContent);
    expect(strongs).toContain("GOLD-B");

    const journal = chapter("MCFX-L01-C05");
    expect(journal.body.en).toContain("$R$");
    expect(journal.body.fa).toContain("$R$");
    const journalView = render(journal.body.en);
    hosts.push(journalView.root);
    expect(journalView.text).not.toContain("$R$");
    expect(journalView.text).not.toContain("$$");
    expect(journalView.text).not.toContain("\\text");
    expect(journalView.text).toContain("R Multiple");
    expect(journalView.text).toContain("15.18");

    const readiness = chapter("MCFX-L00-C01");
    expect(readiness.body.en).toContain("| --- |");
    expect(readiness.body.fa).toContain("| --- |");
    const table = render(readiness.body.en);
    hosts.push(table.root);
    expect(table.root.querySelector("table")).toBeTruthy();
    expect(table.text).not.toContain("| --- |");
    expect(table.text).not.toContain("**");
  });

  it("strips the same markup from the audited chapters", () => {
    for (const id of chapters) {
      const row = chapter(id);
      for (const source of [row.body.en, row.body.fa]) {
        const view = render(source);
        hosts.push(view.root);
        expect(view.text, id).not.toContain("**");
        expect(view.text, id).not.toContain("| --- |");
        expect(view.text, id).not.toContain("$R$");
        expect(view.text, id).not.toContain("$$");
        expect(view.text, id).not.toContain("\\alpha");
        expect(view.text, id).not.toContain("\\text");
      }
    }
    const math = chapter("MCFX-L06-C04");
    const view = render(math.body.en);
    hosts.push(view.root);
    expect(view.text).toContain("α");
    expect(view.root.querySelector("table")).toBeTruthy();
  });
});
