/** Three cookies for each guest. */
export function cookiesNeeded(guests) {
  return guests * 3;
}

/** Splits guests into tables of at most `seats`. */
export function splitTables(guests, seats) {
  const tables = [];
  for (let left = guests; left > 0; left -= seats) tables.push(Math.min(left, seats));
  return tables;
}

/** "Ivy, Noel and Star" */
export function guestList(names) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/** Whole days until the party. */
export function daysUntil(today, party) {
  return Math.floor((party - today) / 86_400_000);
}
