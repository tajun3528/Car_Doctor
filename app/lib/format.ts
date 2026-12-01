export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

/** 2022-10-22T… → 22-10-2022 (the format used in the designs). */
export function formatDate(iso: string) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}-${mm}-${d.getFullYear()}`;
}
