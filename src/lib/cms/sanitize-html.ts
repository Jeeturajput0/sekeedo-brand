import { parseFragment, serialize, type DefaultTreeAdapterTypes } from "parse5";

type Node = DefaultTreeAdapterTypes.ChildNode;
type Element = DefaultTreeAdapterTypes.Element;

const allowedTags = new Set([
  "p",
  "br",
  "h1",
  "h2",
  "h3",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "strike",
  "ul",
  "ol",
  "li",
  "blockquote",
  "hr",
  "a",
  "img",
  "span",
  "div",
]);
const removedTags = new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "svg",
  "math",
  "form",
  "template",
]);
const allowedSizes = new Set(["0.875em", "1em", "1.25em", "1.5em"]);

function safeUrl(value: string, image = false) {
  const url = value.trim();
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const parsed = new URL(url);
    if (
      parsed.protocol === "https:" ||
      (!image &&
        (parsed.protocol === "http:" ||
          parsed.protocol === "mailto:" ||
          parsed.protocol === "tel:"))
    )
      return url;
  } catch {
    return "";
  }
  return "";
}

function cleanStyle(value: string) {
  const declarations: string[] = [];
  for (const part of value.split(";")) {
    const separator = part.indexOf(":");
    if (separator < 0) continue;
    const property = part.slice(0, separator).trim().toLowerCase();
    const content = part
      .slice(separator + 1)
      .trim()
      .toLowerCase();
    if (
      (property === "color" || property === "background-color") &&
      /^#[\da-f]{3,8}$/.test(content)
    ) {
      declarations.push(`${property}: ${content}`);
    } else if (property === "font-size" && allowedSizes.has(content)) {
      declarations.push(`${property}: ${content}`);
    } else if (
      property === "text-align" &&
      ["left", "center", "right", "justify"].includes(content)
    ) {
      declarations.push(`${property}: ${content}`);
    }
  }
  return declarations.join("; ");
}

function cleanNode(node: Node): Node[] {
  if (node.nodeName.startsWith("#")) return node.nodeName === "#text" ? [node] : [];
  const element = node as Element;
  let tag = element.tagName.toLowerCase();
  if (removedTags.has(tag)) return [];
  if (tag === "font") {
    const size = element.attrs.find((attribute) => attribute.name === "size")?.value;
    const color = element.attrs.find((attribute) => attribute.name === "color")?.value;
    const sizeMap: Record<string, string> = {
      "2": "0.875em",
      "3": "1em",
      "5": "1.25em",
      "7": "1.5em",
    };
    const styles = [
      color && `color: ${color}`,
      size && sizeMap[size] && `font-size: ${sizeMap[size]}`,
    ].filter(Boolean);
    element.tagName = "span";
    element.nodeName = "span";
    element.attrs = styles.length ? [{ name: "style", value: styles.join("; ") }] : [];
    tag = "span";
  }
  element.childNodes = element.childNodes.flatMap(cleanNode);
  if (!allowedTags.has(tag)) return element.childNodes;

  const attributes: Element["attrs"] = [];
  for (const attr of element.attrs) {
    const name = attr.name.toLowerCase();
    const value = attr.value.trim();
    if (name === "style") {
      const style = cleanStyle(value);
      if (style) attributes.push({ name, value: style });
    } else if (tag === "a" && name === "href") {
      const href = safeUrl(value);
      if (href) attributes.push({ name, value: href });
    } else if (tag === "img" && name === "src") {
      const src = safeUrl(value, true);
      if (src) attributes.push({ name, value: src });
    } else if ((tag === "a" || tag === "img") && name === "title") {
      attributes.push({ name, value: value.slice(0, 300) });
    } else if (tag === "img" && name === "alt") {
      attributes.push({ name, value: value.slice(0, 300) });
    }
  }
  if (tag === "a" && attributes.some((attribute) => attribute.name === "href")) {
    attributes.push({ name: "rel", value: "noopener noreferrer" });
  }
  if (tag === "img") attributes.push({ name: "loading", value: "lazy" });
  element.attrs = attributes;
  return [element];
}

export function sanitizeHtml(html: string) {
  if (!html) return "";
  const fragment = parseFragment(html);
  fragment.childNodes = fragment.childNodes.flatMap(cleanNode);
  return serialize(fragment);
}

export function plainTextFromHtml(html: string) {
  return serialize(parseFragment(sanitizeHtml(html)))
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function legacyParagraphsToHtml(value: unknown) {
  const items = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
  return items
    .map((item) => String(item).trim())
    .filter(Boolean)
    .map(
      (item) =>
        `<p>${item.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!)}</p>`,
    )
    .join("");
}

export function normalizeBlogBody(value: unknown) {
  if (Array.isArray(value)) return legacyParagraphsToHtml(value);
  return typeof value === "string" ? value : "";
}
