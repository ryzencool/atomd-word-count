// Word Count: an atomd sample plugin. It counts the open note when it
// changes, when the user presses Refresh, or runs the command.
import { notify, onCommand, onNoteChanged, onViewEvent, readNote, renderSidebar } from "./atomd";

function stats(markdown: string) {
  const text = markdown
    .replace(/^---\n[\s\S]*?\n---\n/, "") // front matter
    .replace(/```[\s\S]*?```/g, " ") // code blocks
    .replace(/[#>*_`~\-\[\]()!|]/g, " ");
  const cjk = (text.match(/[㐀-鿿豈-﫿]/g) ?? []).length;
  const latin = (text.replace(/[㐀-鿿豈-﫿]/g, " ").match(/[A-Za-z0-9'’]+/g) ?? []).length;
  const words = cjk + latin;
  const chars = text.replace(/\s/g, "").length;
  return { words, chars, minutes: Math.max(1, Math.round(cjk / 400 + latin / 220)) };
}

function row(label: string, value: string) {
  return {
    type: "row" as const,
    justify: "between" as const,
    children: [
      { type: "text" as const, text: label, tone: "muted" as const },
      { type: "text" as const, text: value, weight: "semibold" as const },
    ],
  };
}

async function refresh() {
  const note = await readNote();
  if (!note) {
    renderSidebar({ body: [{ type: "empty", icon: "note", title: "No note open" }] });
    return;
  }
  const s = stats(note.markdown);
  renderSidebar({
    actions: [{ id: "refresh", icon: "rotate", label: "Refresh" }],
    body: [
      { type: "text", text: note.title, size: "lg", weight: "semibold" },
      {
        type: "card",
        children: [
          row("Words", s.words.toLocaleString()),
          row("Characters", s.chars.toLocaleString()),
          row("Reading time", `${s.minutes} min`),
        ],
      },
      { type: "text", text: "Counts what the editor shows, unsaved typing included.", tone: "faint", size: "xs" },
    ],
  });
  return s;
}

onNoteChanged(() => void refresh());
onViewEvent((e) => {
  if (e.id === "refresh") void refresh();
});
onCommand(async (id) => {
  if (id !== "word-count.refresh") return;
  const s = await refresh();
  if (s) notify(`${s.words} words · ${s.minutes} min read`);
});
