import { visit } from "unist-util-visit";
import type { Root } from "mdast";

/**
 * Some 2013-2015 articles pointed at images on a Dropbox public folder that no
 * longer exists. The migration rewrote those URLs to `missing://<old-url>` so
 * they are findable; this turns each into a visible placeholder instead of a
 * broken <img>. It covers Markdown images and raw <img> tags (the latter sit
 * inside <figure> blocks, where Markdown is not parsed).
 */
function placeholder(alt: string): string {
  const text = alt ? `: ${alt.replace(/[<>&"]/g, "")}` : "";
  return `<span class="missing-image" role="img" aria-label="Gambar tidak tersedia">Gambar tidak tersedia${text}</span>`;
}

const RAW_IMG = /<img\b[^>]*\bsrc=["']missing:\/\/[^"']*["'][^>]*>/gi;

export function remarkMissingImage() {
  return (tree: Root) => {
    visit(tree, "image", (node, index, parent) => {
      if (!node.url.startsWith("missing://") || !parent || index === undefined)
        return;
      parent.children.splice(index, 1, {
        type: "html",
        value: placeholder(node.alt ?? ""),
      });
    });

    visit(tree, "html", node => {
      if (!node.value.includes("missing://")) return;
      node.value = node.value.replace(RAW_IMG, tag => {
        const alt = /\balt=["']([^"']*)["']/i.exec(tag)?.[1] ?? "";
        return placeholder(alt);
      });
    });
  };
}
