export const corkGuideHref = "/golf-green-fees-ireland#price-band-guide";

export function isCorkPilot(country: string | null | undefined, region: string | null | undefined) {
  return country?.trim().toLowerCase() === "ireland" && region?.trim().toLowerCase() === "cork";
}

type Rate = {
  label: string;
  amount: number;
  from?: string;
  to?: string;
  weekdays?: number[];
  months?: number[];
  member?: boolean;
  publicHoliday?: boolean;
  tier?: "2026" | "undated" | "published" | "estimate";
};
type CourseTariff = {
  source: string; booking?: string; par?: number;
  closed?: readonly [string, string]; rates: Rate[];
  observed?: { standard: number; late: number; checked: string };
  shortWinterRound?: { holes: number; amount: number; monthLabel: string };
  publishedBands?: { rows: { label: string; amount: number }[]; note: string; sourceLabel?: string };
};
const fotaObserved = { standard: 180, late: 95, checked: "2026-12-11" };
const weekday = [1, 2, 3, 4, 5];
const weekend = [6, 0];
// Republic of Ireland public holidays for the editions covered by the pilot.
const publicHolidays = new Set([
  "2026-01-01", "2026-02-02", "2026-03-17", "2026-04-06", "2026-05-04", "2026-06-01", "2026-08-03", "2026-10-26", "2026-12-25", "2026-12-26",
  "2027-01-01", "2027-02-01", "2027-03-17", "2027-03-29", "2027-05-03", "2027-06-07", "2027-08-02", "2027-10-25", "2027-12-25", "2027-12-26",
]);
export const corkTariffs: Record<number, CourseTariff> = {
  103: {
    source: "https://www.oldhead.com/rates-reservations/",
    booking: "https://www.oldhead.com/rates-reservations/",
    par: 72,
    closed: ["2026-11-01", "2027-04-13"],
    rates: [
      { label: "High season · 14 Apr–10 Oct 2027", amount: 550, from: "2027-04-14", to: "2027-10-10", tier: "published" },
      { label: "Low season · 11–31 Oct 2027", amount: 275, from: "2027-10-11", to: "2027-10-31", tier: "published" },
    ],
  },
  104: {
    source: "https://www.chronogolf.com/club/17624/widget?medium=widget&source=club",
    booking: "https://www.fotaisland.ie/online-golf-booking/",
    // April estimate uses the observed 18-hole standard rate, not the late offer.
    rates: [
      { label: "April standard estimate", amount: fotaObserved.standard, from: "2027-04-01", to: "2027-04-30", tier: "estimate" },
    ],
    observed: fotaObserved,
  },
  111: {
    source: "https://www.kinsalegolf.ie/visitors",
    booking: "https://visitors.brsgolf.com/kinsale",
    rates: [
      { label: "Visitor weekdays", amount: 70, weekdays: weekday, publicHoliday: false, tier: "undated" },
      { label: "Visitor weekends and bank holidays", amount: 80, weekdays: weekend, publicHoliday: true, tier: "undated" },
      { label: "Golf Ireland member weekdays", amount: 50, weekdays: weekday, publicHoliday: false, member: true, tier: "undated" },
      { label: "Golf Ireland member weekends and bank holidays", amount: 60, weekdays: weekend, publicHoliday: true, member: true, tier: "undated" },
    ],
  },
  108: {
    source: "https://www.corkgolfclub.ie/green-fees",
    rates: [
      { label: "Visitor · all week", amount: 195, tier: "2026" },
      { label: "Golf Ireland member", amount: 115, member: true, tier: "2026" },
    ],
  },
  182: {
    source: "https://www.mahongolfcourse.ie/visitors/rates/",
    booking: "https://visitors.brsgolf.com/mahon",
    par: 70,
    rates: [
      { label: "Winter · Jan–Feb", amount: 15, from: "2026-01-01", to: "2026-02-28", tier: "2026" },
      { label: "Weekday peak · Mon–Thu", amount: 25, weekdays: [1, 2, 3, 4], tier: "2026" },
      { label: "Weekday evening · Mon–Thu", amount: 20, weekdays: [1, 2, 3, 4], tier: "2026" },
      { label: "Weekend · Fri–Sun", amount: 30, weekdays: [5, 6, 0], tier: "2026" },
    ],
  },
  109: { source: "https://www.castlemartyrresort.ie/golf/green-fees/", booking: "https://www.castlemartyrresort.ie/book-a-tee-time/", rates: [
    { label: "International visitor", amount: 180, tier: "2026" },
  ] },
  143: {
    source: "https://bandongolfclub.com/green-fees/",
    booking: "https://visitors.brsgolf.com/bandon",
    par: 71,
    rates: [
      { label: "Visitor · 18 holes · 2027", amount: 125, from: "2027-01-01", to: "2027-12-31", tier: "published" },
      { label: "Golf Ireland member · 18 holes · 2027", amount: 70, from: "2027-01-01", to: "2027-12-31", member: true, tier: "published" },
    ],
  },
  149: {
    source: "https://visitors.brsgolf.com/cobh",
    booking: "https://visitors.brsgolf.com/cobh",
    rates: [],
    // The December tee sheet specified only 12 holes in play.
    shortWinterRound: { holes: 12, amount: 30, monthLabel: "December 2026" },
  },
  185: {
    source: "https://app.flightline.golf/16/clubbooking",
    booking: "https://app.flightline.golf/16/clubbooking",
    rates: [],
    // The club's visitor booking notice specified a 14-hole winter setup.
    shortWinterRound: { holes: 14, amount: 25, monthLabel: "December 2026" },
  },
  176: {
    source: "https://charlevillegolf.com/course-information/",
    booking: "https://charlevillegolf.com/bookings/",
    par: 71,
    rates: [
      { label: "Visitor weekdays", amount: 35, weekdays: weekday, publicHoliday: false, tier: "undated" },
      { label: "Visitor weekends and holidays", amount: 45, weekdays: weekend, publicHoliday: true, tier: "undated" },
    ],
  },
  142: { source: "https://macroomgolfclub.com/visitors/green-fees/", rates: [
    { label: "18 holes · Mon–Fri", amount: 40, weekdays: weekday, tier: "undated" },
    { label: "18 holes · Sat–Sun", amount: 50, weekdays: weekend, tier: "undated" },
  ] },
  147: { source: "https://douglasgolf.ie/visitors/green-fees/", rates: [
    { label: "18 holes · Mon–Thu", amount: 65, weekdays: [1, 2, 3, 4], tier: "undated" },
    { label: "18 holes · Fri–Sun", amount: 75, weekdays: [5, 6, 0], tier: "undated" },
  ] },
  157: { source: "https://monkstowngolfclub.com/dev/green-fees/", rates: [
    { label: "Individual visitor · midweek", amount: 80, weekdays: weekday, tier: "2026" },
    { label: "Individual visitor · weekend", amount: 95, weekdays: weekend, tier: "2026" },
  ] },
  210: { source: "https://berehavengolf.com/visitors/", rates: [
    { label: "9 holes · Apr–Sep", amount: 25, months: [4, 5, 6, 7, 8, 9], tier: "undated" },
    { label: "9 holes · Oct–Mar", amount: 20, months: [10, 11, 12, 1, 2, 3], tier: "undated" },
  ] },
  188: { source: "https://mitchelstown-golf.com/greenfees", rates: [
    { label: "Visitor weekdays", amount: 35, weekdays: weekday, publicHoliday: false, tier: "undated" },
    { label: "Visitor weekends and bank holidays", amount: 40, weekdays: weekend, publicHoliday: true, tier: "undated" },
  ] },
  208: { source: "https://clonakiltygolfclub.ie/green-fees/", rates: [
    { label: "Adult visitor", amount: 30, tier: "2026" },
  ] },
  180: {
    source: "https://www.eastcorkgc.ie/green-fee-rates",
    booking: "https://visitors.brsgolf.com/eastcork",
    rates: [],
    publishedBands: { note: "The club’s published tariff does not specify a year. Confirm availability and prices when booking.", rows: [
      { label: "18 holes · weekdays", amount: 35 },
      { label: "18 holes · weekends", amount: 50 },
      { label: "18 holes · after 6:30 pm", amount: 20 },
    ] },
  },
  189: {
    source: "https://visitors.brsgolf.com/kanturk",
    booking: "https://visitors.brsgolf.com/kanturk",
    rates: [],
    publishedBands: { note: "Starting band seen for midweek and weekend tee times in December 2026. Other dates aren’t verified.", sourceLabel: "Check your date on the club’s booking site", rows: [
      { label: "December visitor band", amount: 40 },
    ] },
  },
  110: {
    source: "https://visitors.brsgolf.com/leevalleygolf#/course/1",
    booking: "https://visitors.brsgolf.com/leevalleygolf#/course/1",
    par: 72,
    rates: [],
    publishedBands: { note: "Starting band seen on midweek and weekend tee times in December 2026. Other dates aren’t verified.", sourceLabel: "Check your date on the club’s booking site", rows: [
      { label: "December visitor band", amount: 50 },
    ] },
  },
  183: {
    source: "https://www.mallowgolfclub.net/green-fees",
    booking: "https://www.mallowgolfclub.net/visitor-bookings",
    par: 72,
    rates: [],
    publishedBands: { note: "Indicative 2026 pricing. The club hasn’t published its 2027 tariff yet.", rows: [
      { label: "18 holes · published starting band", amount: 25 },
    ] },
  },
  286: {
    source: "https://visitors.brsgolf.com/raffeencreek#/course/1",
    booking: "https://visitors.brsgolf.com/raffeencreek#/course/1",
    rates: [],
    publishedBands: { note: "Starting band seen for 9-hole bookings in December 2026. Other dates aren’t verified.", sourceLabel: "Check your date on the club’s booking site", rows: [
      { label: "December visitor band · 9 holes", amount: 20 },
    ] },
  },
  187: {
    source: "https://visitors.brsgolf.com/skibbereen#/course/1",
    booking: "https://visitors.brsgolf.com/skibbereen#/course/1",
    rates: [],
    publishedBands: { note: "Starting band seen for 18-hole weekday and weekend tee times in December 2026. Other dates aren’t verified.", sourceLabel: "Check your date on the club’s booking site", rows: [
      { label: "December visitor band · 18 holes", amount: 30 },
    ] },
  },
  181: {
    source: "https://www.muskerrygolfclub.com/green-fees.html",
    booking: "https://www.muskerrygolfclub.com/book-now.html",
    rates: [],
    publishedBands: { note: "2026/27 club tariff. The club doesn’t list the summer and winter dates.", rows: [
      { label: "Winter · midweek", amount: 48 },
      { label: "Winter · weekend", amount: 58 },
      { label: "Summer · midweek", amount: 63 },
      { label: "Summer · weekend", amount: 78 },
      { label: "Shortened winter round · 12 or 14 holes", amount: 32 },
    ] },
  },
  186: {
    source: "https://visitors.brsgolf.com/bantrybay#/course/1",
    booking: "https://visitors.brsgolf.com/bantrybay#/course/1",
    rates: [],
    publishedBands: { note: "Seen on the booking site in December 2026. Other dates and the off-season end date aren’t verified.", sourceLabel: "Check your date on the club’s booking site", rows: [
      { label: "Visitor · December booking band", amount: 60 },
      { label: "Golf Ireland member · off-season offer", amount: 30 },
    ] },
  },
  184: {
    source: "https://fermoygolfclub.ie/green-fees/",
    booking: "https://www.brsgolf.com/fermoy/visitor_home.php",
    rates: [],
    publishedBands: { note: "Indicative 2026 pricing. The club lists a separate non-Golf Ireland rate; check which applies when booking.", rows: [
      { label: "Visitor weekdays", amount: 30 },
      { label: "Visitor weekends", amount: 40 },
      { label: "Overseas / non-Golf Ireland", amount: 80 },
      { label: "9 holes", amount: 20 },
    ] },
  },
  209: {
    source: "https://www.donerailegolfclub.com/visitors",
    rates: [],
    publishedBands: { note: "The club quotes 18 holes, playing the 9-hole course twice. No separate 9-hole rate.", rows: [
      { label: "Visitor · 18 holes", amount: 30 },
    ] },
  },
  211: {
    source: "https://glengarriffgolfclub.com/visitors/",
    rates: [],
    publishedBands: { note: "Indicative summer 2026 pricing. The club doesn’t list exact season dates.", rows: [
      { label: "Summer · 9 holes", amount: 30 },
      { label: "Summer · 18 holes", amount: 40 },
    ] },
  },
  148: {
    source: "https://www.blarneygolfclub.ie/visitors",
    booking: "https://www.blarneygolfclub.ie/book-a-tee-time",
    par: 70,
    rates: [
      { label: "Summer weekdays", amount: 50, weekdays: weekday, from: "2026-03-20", to: "2026-09-20", tier: "published" },
      { label: "Summer weekends", amount: 55, weekdays: weekend, from: "2026-03-20", to: "2026-09-20", tier: "published" },
    ],
    publishedBands: { note: "Indicative 2026 pricing. The published summer window was 20 March to 20 September.", rows: [
      { label: "Summer weekdays", amount: 50 },
      { label: "Summer weekends", amount: 55 },
      { label: "Weekday twilight · after 6 pm", amount: 40 },
      { label: "Weekend twilight · after 6 pm", amount: 45 },
    ] },
  },
};

export function corkBand(amount: number) {
  return "€".repeat(amount <= 50 ? 1 : amount <= 100 ? 2 : amount <= 200 ? 3 : amount <= 300 ? 4 : 5);
}

export function corkSummaryBand(id: number, fallback?: string) {
  const standard = corkTariffs[id]?.observed?.standard;
  return standard === undefined ? fallback : corkBand(standard);
}

export function corkDate(input: unknown) {
  if (typeof input !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(input)) return "";
  const day = new Date(input + "T00:00:00Z");
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === input ? input : "";
}

export function corkDayLabel(date: string) {
  return new Intl.DateTimeFormat("en-IE", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}

export function matchCorkRate(id: number, date: string, member: boolean) {
  const valid = corkDate(date);
  const tariff = corkTariffs[id];
  if (!valid || !tariff) return { rates: [] as Rate[], closed: false };
  if (tariff.closed && date >= tariff.closed[0] && date <= tariff.closed[1]) return { rates: [] as Rate[], closed: true };
  const day = new Date(valid + "T00:00:00Z").getUTCDay();
  const candidates = tariff.rates.filter(rate => {
    if (rate.publicHoliday !== undefined && !valid.startsWith("2026-") && !valid.startsWith("2027-")) return false;
    if (rate.tier === "2026" && !valid.startsWith("2026-") && !valid.startsWith("2027-")) return false;
    const comparableDate = rate.tier === "2026" ? `2026-${valid.slice(5)}` : valid;
    return (!rate.months || rate.months.includes(Number(valid.slice(5, 7)))) && (!rate.from || rate.from <= comparableDate) && (!rate.to || rate.to >= comparableDate) && (!rate.weekdays || (rate.publicHoliday !== undefined && publicHolidays.has(valid) ? rate.publicHoliday : rate.weekdays.includes(day)));
  });
  const special = candidates.filter(rate => rate.from && rate.to);
  const bySeason = special.length ? special : candidates;
  const memberOffers = member ? bySeason.filter(rate => rate.member) : [];
  return { rates: memberOffers.length ? memberOffers : bySeason.filter(rate => !rate.member), closed: false };
}

export function corkBandDisplay(id: number, date: string, member: boolean) {
  const { rates, closed } = matchCorkRate(id, date, member);
  const bands = [...new Set(rates.map(rate => corkBand(rate.amount)))].sort((a, b) => a.length - b.length);
  const band = bands.length > 1 ? `${bands[0]}–${bands.at(-1)}` : bands[0];
  return { band, bands, closed, note: closed ? "Closed on selected date" : !band ? "Price band unavailable for this date" : rates.some(r => r.tier === "estimate") ? "Indicative · April rate not confirmed." : rates.some(r => r.tier === "2026") ? "Indicative 2026 pricing." : rates.some(r => r.tier === "undated") ? "Club rate; tariff year not stated." : "" };
}
