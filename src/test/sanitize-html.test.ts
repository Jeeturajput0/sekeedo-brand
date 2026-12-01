import { describe, expect, it } from "vitest";

import { legacyParagraphsToHtml, plainTextFromHtml, sanitizeHtml } from "@/lib/cms/sanitize-html";

describe("blog rich text sanitization", () => {
  it("keeps supported formatting and removes scripts, handlers, unsafe links and CSS", () => {
    const html = sanitizeHtml(
      '<h2 style="text-align:center;position:fixed">Title</h2><script>alert(1)</script><p><a href="javascript:alert(1)">bad</a><strong style="color:#ff0000; background-image:url(https://bad.test)">safe</strong></p><img src="https://images.example/photo.webp" onerror="alert(1)">',
    );

    expect(html).toContain('<h2 style="text-align: center">Title</h2>');
    expect(html).toContain('<strong style="color: #ff0000">safe</strong>');
    expect(html).toContain('src="https://images.example/photo.webp"');
    expect(html).not.toContain("<script");
    expect(html).not.toContain("javascript:");
    expect(html).not.toContain("onerror");
    expect(html).not.toContain("background-image");
  });

  it("escapes legacy paragraph arrays and extracts readable text", () => {
    const html = legacyParagraphsToHtml(["<script>unsafe</script>", "safe & sound"]);
    expect(html).not.toContain("<script>");
    expect(plainTextFromHtml(html)).toContain("safe");
  });
});
