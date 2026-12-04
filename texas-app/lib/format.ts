const money = new Intl.NumberFormat("es-BO", { style: "currency", currency: "BOB" });

export const formatMoney = (value: number) => money.format(value);

/** Las columnas DATE de Postgres llegan como medianoche UTC. */
export const formatDate = (date: Date) =>
  date.toLocaleDateString("es-BO", { timeZone: "UTC" });

/** Valor para `<input type="date">` (yyyy-mm-dd). */
export const toDateInput = (date: Date) => date.toISOString().slice(0, 10);

export const fullName = (nombre?: string | null, apellido?: string | null) =>
  [nombre, apellido].filter(Boolean).join(" ");

export const round2 = (value: number) => Math.round(value * 100) / 100;
