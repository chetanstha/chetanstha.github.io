// Minimal, safe Markdown renderer for chat replies. Builds React elements
// (never innerHTML), so model output can't inject markup.
import { Fragment } from "react";

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]+|\*[^*\s][^*]*\*)/g;

function safeHref(href) {
  try {
    const u = new URL(href, "https://x.invalid");
    if (["http:", "https:", "mailto:"].includes(u.protocol)) return href;
  } catch {}
  return null;
}

function inline(text, keyBase) {
  const parts = text.split(INLINE).filter((p) => p !== "");
  return parts.map((p, i) => {
    const key = `${keyBase}-${i}`;
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={key}>{inline(p.slice(2, -2), key)}</strong>;
    if (p.startsWith("`") && p.endsWith("`")) return <code key={key}>{p.slice(1, -1)}</code>;
    const link = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const href = safeHref(link[2]);
      return href ? (
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      ) : (
        <Fragment key={key}>{link[1]}</Fragment>
      );
    }
    if (/^https?:\/\//.test(p)) {
      const trimmed = p.replace(/[.,;:!?]+$/, "");
      const rest = p.slice(trimmed.length);
      return (
        <Fragment key={key}>
          <a href={trimmed} target="_blank" rel="noopener noreferrer">
            {trimmed.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
          {rest}
        </Fragment>
      );
    }
    if (p.length > 2 && p.startsWith("*") && p.endsWith("*")) return <em key={key}>{inline(p.slice(1, -1), key)}</em>;
    return <Fragment key={key}>{p}</Fragment>;
  });
}

export default function Markdown({ text }) {
  const lines = text.replace(/\r/g, "").split("\n");
  const blocks = [];
  let list = null;
  let para = [];

  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    const ul = line.match(/^[-*•]\s+(.*)$/);
    const ol = line.match(/^\d+[.)]\s+(.*)$/);
    const h = line.match(/^#{1,6}\s+(.*)$/);
    if (ul || ol) {
      flushPara();
      const type = ul ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push((ul || ol)[1]);
    } else if (h) {
      flushPara();
      flushList();
      blocks.push({ type: "h", text: h[1] });
    } else if (!line) {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  return (
    <div className="prose-chat">
      {blocks.map((b, i) => {
        if (b.type === "p") return <p key={i}>{inline(b.text, i)}</p>;
        if (b.type === "h")
          return (
            <p key={i} className="font-semibold">
              {inline(b.text, i)}
            </p>
          );
        const Tag = b.type;
        return (
          <Tag key={i}>
            {b.items.map((it, j) => (
              <li key={j}>{inline(it, `${i}-${j}`)}</li>
            ))}
          </Tag>
        );
      })}
    </div>
  );
}
