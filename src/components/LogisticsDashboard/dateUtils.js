export function normalizeCPD(value) {
  if (!value) return "";

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return "";

    return value.toISOString().slice(0, 10);
  }

  return String(value).trim().slice(0, 10);
}
