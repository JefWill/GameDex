export const statusLabels = {
  want_to_play: "Quero Jogar",
  playing: "Jogando",
  completed: "Zerado",
} as const;

export type BacklogStatus = keyof typeof statusLabels;

export type BacklogActionResult = { status: "success" | "error" | "notice"; message: string };

export function isBacklogStatus(value: unknown): value is BacklogStatus {
  return typeof value === "string" && Object.hasOwn(statusLabels, value);
}

export function isBacklogEntryId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);
}
