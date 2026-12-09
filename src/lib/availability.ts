export type DayState = "available" | "limited" | "booked" | "past";

/**
 * DEMONSTRATION AVAILABILITY.
 *
 * There is no live booking system behind this calendar. Status is derived
 * deterministically from the hall slug and the date, so the demo looks stable
 * between reloads and across sessions, but it means nothing.
 *
 * When a real availability source exists, replace `stateFor` with a fetch.
 */
export function stateFor(venueSlug: string, iso: string): DayState {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(`${iso}T00:00:00`);
  if (d < today) return "past";

  let h = 0;
  const key = `${venueSlug}:${iso}`;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) % 100000;
  }
  const n = h % 100;
  if (n < 18) return "booked";
  if (n < 34) return "limited";
  return "available";
}

export const stateLabels: Record<DayState, string> = {
  available: "Available",
  limited: "Enquiry required",
  booked: "Booked",
  past: "Past date",
};

export function monthMatrix(year: number, month: number) {
  // month: 0-11. Weeks start Monday (common in India for printed calendars).
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: { date: Date | null; iso: string | null }[] = [];
  for (let i = 0; i < startOffset; i++) cells.push({ date: null, iso: null });
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ date, iso });
  }
  while (cells.length % 7 !== 0) cells.push({ date: null, iso: null });
  return cells;
}

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
