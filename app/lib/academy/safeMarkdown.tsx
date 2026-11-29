import type { ReactNode } from "react";

const LATEX_SYMBOLS: Record<string, string> = {
  times: "×",
  cdot: "·",
  leq: "≤",
  le: "≤",
  geq: "≥",
  ge: "≥",
  approx: "≈",
  rightarrow: "→",
  to: "→",
  pm: "±",
  alpha: "α",
  beta: "β",
  sigma: "σ",
  Sigma: "Σ",
  quad: " ",
  qquad: " ",
};

/** Drop ** that were inserted inside a word, such as Meta**Trade**r. */
function repairIntraWordBold(text: string): string {
  let cur = text;
  const re = /(\p{L}|\p{N})\*\*(\p{L}|\p{N})/gu;
  for (let i = 0; i < 8; i++) {
    const next = cur.replace(re, "$1$2");
    if (next === cur) return cur;
    cur = next;
  }
  return cur;
}

function stripBoldMarkers(text: string): string {
  const repaired = repairIntraWordBold(text).replace(/\*\*([^*]*)\*\*/g, "$1");
  return repaired.replaceAll("**", "");
}

/** $R$, $1R$, and backslash math. A bare $15.18 stays currency. */
function isMathBody(body: string): boolean {
  if (!body || body.length > 220 || /[\n|]/.test(body)) return false;
  if (/^[+-]?\d+(?:\.\d+)?R$/.test(body)) return true;
  if (/^[A-Za-z]$/.test(body)) return true;
  return body.includes("\\");
}

function parseLatex(input: string, keyPrefix: string): ReactNode[] {
  const source = stripBoldMarkers(input);
  const nodes: ReactNode[] = [];
  let i = 0;
  let buf = "";
  let k = 0;
  const flush = () => {
    if (!buf) return;
    nodes.push(buf);
    buf = "";
  };
  const readGroup = (): string => {
    if (source[i] !== "{") return "";
    i += 1;
    let depth = 1;
    const start = i;
    while (i < source.length && depth > 0) {
      if (source[i] === "{") depth += 1;
      else if (source[i] === "}") depth -= 1;
      if (depth > 0) i += 1;
    }
    const inner = source.slice(start, i);
    if (source[i] === "}") i += 1;
    return inner;
  };
  while (i < source.length) {
    if (source[i] === "\\") {
      flush();
      const match = /^[A-Za-z]+/.exec(source.slice(i + 1));
      if (!match) {
        const esc = source[i + 1] ?? "";
        buf += esc === "%" ? "%" : esc === "," || esc === " " || esc === ";" ? " " : esc;
        i += esc ? 2 : 1;
        continue;
      }
      const name = match[0];
      i += 1 + name.length;
      const key = `${keyPrefix}-lx-${k++}`;
      if (name === "text") {
        nodes.push(<span key={key}>{inline(readGroup(), key)}</span>);
      } else if (name === "frac") {
        const num = readGroup();
        const den = readGroup();
        nodes.push(
          <span key={key}>
            {parseLatex(num, `${key}-n`)}/{parseLatex(den, `${key}-d`)}
          </span>,
        );
      } else if (name === "bar") {
        nodes.push(
          <span key={key} style={{ textDecoration: "overline" }}>
            {parseLatex(readGroup(), key)}
          </span>,
        );
      } else if (name === "sqrt") {
        nodes.push(<span key={key}>√({parseLatex(readGroup(), key)})</span>);
      } else if (name === "left" || name === "right") {
        const delim = source[i] ?? "";
        if (delim && "|()[]".includes(delim)) {
          buf += delim;
          i += 1;
        }
      } else {
        buf += LATEX_SYMBOLS[name] ?? name;
      }
      continue;
    }
    if (source[i] === "^" || source[i] === "_") {
      flush();
      const sup = source[i] === "^";
      i += 1;
      const inner = source[i] === "{" ? readGroup() : (source[i++] ?? "");
      const key = `${keyPrefix}-sc-${k++}`;
      nodes.push(
        sup ? (
          <sup key={key}>{parseLatex(inner, key)}</sup>
        ) : (
          <sub key={key}>{parseLatex(inner, key)}</sub>
        ),
      );
      continue;
    }
    buf += source[i];
    i += 1;
  }
  flush();
  return nodes;
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const source = repairIntraWordBold(text);
  const nodes: ReactNode[] = [];
  let buf = "";
  let i = 0;
  let n = 0;
  const flush = () => {
    if (!buf) return;
    nodes.push(buf);
    buf = "";
  };
  while (i < source.length) {
    if (source[i] === "`") {
      const end = source.indexOf("`", i + 1);
      if (end > i + 1) {
        flush();
        const key = `${keyPrefix}-c-${n++}`;
        nodes.push(
          <code key={key} className="font-mono text-gold-soft">
            {source.slice(i + 1, end)}
          </code>,
        );
        i = end + 1;
        continue;
      }
    }
    if (source.startsWith("**", i)) {
      const end = source.indexOf("**", i + 2);
      if (end > i + 2 && !source.slice(i + 2, end).includes("\n")) {
        flush();
        const key = `${keyPrefix}-b-${n++}`;
        nodes.push(<strong key={key}>{inline(source.slice(i + 2, end), key)}</strong>);
        i = end + 2;
        continue;
      }
      i += 2;
      continue;
    }
    if (source[i] === "$") {
      if (source[i + 1] === "$") {
        const end = source.indexOf("$$", i + 2);
        if (end > i + 2) {
          flush();
          const key = `${keyPrefix}-dm-${n++}`;
          nodes.push(
            <span key={key} dir="ltr">
              {parseLatex(source.slice(i + 2, end), key)}
            </span>,
          );
          i = end + 2;
          continue;
        }
      }
      const end = source.indexOf("$", i + 1);
      if (end > i + 1 && isMathBody(source.slice(i + 1, end))) {
        flush();
        const key = `${keyPrefix}-m-${n++}`;
        nodes.push(
          <span key={key} dir="ltr">
            {parseLatex(source.slice(i + 1, end), key)}
          </span>,
        );
        i = end + 1;
        continue;
      }
    }
    if (source[i] === "[") {
      const link = /^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/.exec(source.slice(i));
      if (link) {
        flush();
        const key = `${keyPrefix}-a-${n++}`;
        nodes.push(
          <a key={key} href={link[2]} rel="noreferrer noopener" target="_blank">
            {link[1]}
          </a>,
        );
        i += link[0].length;
        continue;
      }
    }
    buf += source[i];
    i += 1;
  }
  flush();
  return nodes;
}

function splitCells(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function isSeparator(line: string): boolean {
  const cells = splitCells(line);
  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|") && splitCells(trimmed).length >= 2;
}

/** One line of chapter text. No block wrappers. */
export function SafeInline({ source }: { source: string }) {
  return <>{inline(source, "inline")}</>;
}

/** Render a small Markdown subset as React nodes. Never injects raw HTML. */
export function SafeMarkdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n").slice(0, 400);
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let n = 0;
  const flush = () => {
    if (list.length === 0) return;
    const key = `list-${n++}`;
    blocks.push(
      <ul key={key} className="list-disc space-y-1 ps-5">
        {list.map((item, idx) => (
          <li key={idx}>{inline(item, `${key}-${idx}`)}</li>
        ))}
      </ul>,
    );
    list = [];
  };
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx] ?? "";
    const next = lines[idx + 1] ?? "";
    if (isTableRow(line) && isSeparator(next)) {
      flush();
      const header = splitCells(line);
      const rows: string[][] = [];
      idx += 2;
      while (idx < lines.length && isTableRow(lines[idx] ?? "") && !isSeparator(lines[idx] ?? "")) {
        rows.push(splitCells(lines[idx] ?? ""));
        idx += 1;
      }
      idx -= 1;
      const key = `table-${n++}`;
      blocks.push(
        <div key={key} className="overflow-x-auto">
          <table className="w-full border-collapse text-sm text-fog">
            <thead>
              <tr>
                {header.map((cell, cellIdx) => (
                  <th key={cellIdx} className="border border-line px-2 py-1 text-start font-semibold text-paper">
                    {inline(cell, `${key}-h-${cellIdx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {row.map((cell, cellIdx) => (
                    <td key={cellIdx} className="border border-line px-2 py-1 align-top">
                      {inline(cell, `${key}-${rowIdx}-${cellIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    const bullet = /^(?:[-*]|\d+\.)\s+(.*)$/.exec(line);
    if (bullet) {
      list.push(bullet[1] ?? "");
      continue;
    }
    flush();
    if (!line.trim()) continue;
    const key = `b-${n++}`;
    if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={key} className="font-display text-lg text-paper">
          {inline(line.slice(4), key)}
        </h3>,
      );
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={key} className="font-display text-xl text-paper">
          {inline(line.slice(3), key)}
        </h2>,
      );
    } else if (line.startsWith("# ")) {
      blocks.push(
        <h2 key={key} className="font-display text-2xl text-paper">
          {inline(line.slice(2), key)}
        </h2>,
      );
    } else {
      blocks.push(
        <p key={key} className="text-sm text-fog">
          {inline(line, key)}
        </p>,
      );
    }
  }
  flush();
  return <div className="space-y-2">{blocks}</div>;
}
