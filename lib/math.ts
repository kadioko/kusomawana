import katex from "katex";

function renderMathExpression(expression: string): string {
  return katex.renderToString(expression, {
    throwOnError: false,
    displayMode: false,
    output: "html",
  });
}

function renderBlockExpression(expression: string): string {
  return katex.renderToString(expression, {
    throwOnError: false,
    displayMode: true,
    output: "html",
  });
}

interface Segment {
  html: string;
  block: boolean;
}

function splitMathSegments(text: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ html: text.slice(lastIndex, match.index), block: false });
    }
    const token = match[0];
    if (token.startsWith("$$")) {
      segments.push({
        html: renderBlockExpression(token.slice(2, -2)),
        block: true,
      });
    } else {
      segments.push({
        html: renderMathExpression(token.slice(1, -1)),
        block: false,
      });
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    segments.push({ html: text.slice(lastIndex), block: false });
  }

  return segments;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderMathText(text: string): string {
  const segments = splitMathSegments(text);
  const rendered = segments.map((seg) => {
    if (seg.block) return seg.html;
    const escaped = escapeHtml(seg.html);
    return escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  });
  return rendered.join("");
}
