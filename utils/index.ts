export function formatDate(d: string | number | Date) {
  const dt = new Date(d);
  return dt.toISOString();
}
