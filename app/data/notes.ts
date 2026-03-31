export let notes: string[] = [];

export function addNote(note: string) {
  if (note.trim().length === 0) return;
  notes.unshift(note.trim());
}

export function getNotes() {
  return notes;
}
