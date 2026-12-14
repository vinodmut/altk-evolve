// Copy buttons for command blocks, and a light/dark toggle.
document.querySelectorAll(".cmd").forEach((block) => {
  const code = block.querySelector("pre code");
  const bar = document.createElement("div");
  bar.className = "bar";
  const label = document.createElement("span");
  label.className = "label";
  label.textContent = block.dataset.label || "Terminal";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy";
  button.addEventListener("click", async () => {
    // Comments are for the reader, so leave them out of the copy. zsh, the macOS default, doesn't
    // take "#" as a comment at its prompt unless interactivecomments is set: a pasted comment
    // becomes arguments, and an apostrophe in one opens a quote.
    const copy = code.cloneNode(true);
    copy.querySelectorAll(".c").forEach((comment) => comment.remove());
    const lines = code.textContent.replace(/\n$/, "").split("\n");
    const kept = copy.textContent.replace(/\n$/, "").split("\n");
    const text = kept
      .map((line) => line.trimEnd())
      .filter((line, i) => line !== "" || lines[i].trim() === "")
      .join("\n");
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied ✓";
    setTimeout(() => (button.textContent = "Copy"), 1400);
  });
  bar.append(label, button);
  block.prepend(bar);
});

const toggle = document.createElement("button");
toggle.className = "theme";
toggle.type = "button";
toggle.textContent = "◐ Theme";
toggle.addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
});
document.body.append(toggle);
