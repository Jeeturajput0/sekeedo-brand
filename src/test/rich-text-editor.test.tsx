import { fireEvent, render, screen } from "@testing-library/react";
import { useState, type FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { RichTextEditor } from "@/components/admin/RichTextEditor";

function ControlledEditor() {
  const [value, setValue] = useState("<p>Saved <strong>formatting</strong></p>");
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <RichTextEditor value={value} onChange={setValue} />
    </form>
  );
}

describe("RichTextEditor", () => {
  it("preserves content between visual, HTML and preview modes and sanitizes the preview", () => {
    render(<ControlledEditor />);
    fireEvent.click(screen.getByRole("tab", { name: "HTML Code" }));
    const source = screen.getByRole("textbox", { name: "HTML source" });
    expect(source).toHaveValue("<p>Saved <strong>formatting</strong></p>");

    fireEvent.change(source, {
      target: { value: "<h2>Edited title</h2><script>alert(1)</script><p>New paragraph</p>" },
    });
    fireEvent.click(screen.getByRole("tab", { name: "Preview" }));
    expect(screen.getByText("Edited title").tagName).toBe("H2");
    expect(screen.getByText("New paragraph")).toBeInTheDocument();
    expect(document.querySelector("script")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Visual Editor" }));
    expect(screen.getByRole("textbox", { name: "Article text" })).toHaveTextContent("Edited title");
  });

  it("uses non-submit toolbar buttons inside a parent form", () => {
    const submit = vi.fn((event: FormEvent<HTMLFormElement>) => event.preventDefault());
    document.execCommand = vi.fn();
    render(
      <form onSubmit={submit}>
        <RichTextEditor value="<p>Text</p>" onChange={vi.fn()} />
      </form>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect(submit).not.toHaveBeenCalled();
  });
});
