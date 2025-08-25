import { placeholderMap } from "./data/settings";

// reverse map: number → label
export const idToPlaceholder: Record<number, string> = Object.fromEntries(
  Object.entries(placeholderMap).map(([label, id]) => [id, label])
);

// 🔄 Backend → UI: numbers → labels
export const convertIdsToPlaceholders = (text: string): string => {
  let newText = text;
  for (const [id, label] of Object.entries(idToPlaceholder)) {
    newText = newText?.replace(new RegExp(`\\{${id}\\}`, "g"), label);
  }
  return newText;
};

// 🔄 UI → Backend: labels → numbers
export const convertPlaceholdersToIds = (text: string): string => {
  let newText = text;
  for (const [label, id] of Object.entries(placeholderMap)) {
    newText = newText.replace(
      new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
      `{${id}}`
    );
  }
  return newText;
};
