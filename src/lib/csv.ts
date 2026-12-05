export function csvEscape(value: string | number | boolean | null | undefined) {
  const text = value == null ? "" : String(value);
  if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

export function toCsv(rows: Array<Array<string | number | boolean | null | undefined>>) {
  return rows.map((row) => row.map((cell) => csvEscape(cell)).join(",")).join("\r\n");
}

export function daysCsv(rows: Array<{ date: string; moodWord: string }>) {
  return toCsv([["date", "mood word"], ...rows.map((row) => [row.date, row.moodWord])]);
}
