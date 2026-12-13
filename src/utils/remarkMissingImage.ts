import { visit } from "unist-util-visit";
import type { Root } from "mdast";

/**
 * Some 2013-2015 articles pointed at images on a Dropbox public folder that no
 * longer exists. The migration rewrote those URLs to `missing://<old-url>` so
 * they are findable; this turns each into a visible placeholder instead of a
 * broken <img>.
 */
export function remarkMissingImage() {
  return (tree: Root) => {
    visit(tree, "image", (node, index, parent) => {
      if (!node.url.startsWith("missing://") || !parent || index === undefined)
        return;
      const alt = node.alt ? `: ${node.alt}` : "";
      parent.children.splice(index, 1, {
        type: "html",
        value: `<span class="missing-image" role="img" aria-label="Gambar tidak tersedia">Gambar tidak tersedia${alt.replace(/[<>&"]/g, "")}</span>`,
      });
    });
  };
}
