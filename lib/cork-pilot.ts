export const cork2026Label = "2026 rates.";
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
  publishedBands?: { rows: { label: string; amount: number }[]; note?: string; sourceLabel?: string; year?: 2026 | 2027 };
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
  109: {
    source: "https://www.castlemartyrresort.ie/book-a-tee-time/",
    booking: "https://www.castlemartyrresort.ie/book-a-tee-time/",
    rates: [
      // Public Pay & Play, 18 holes. Observed across Jan/Feb/Mar, including Mar 31.
      { label: "Winter Pay & Play", amount: 80, from: "2027-01-01", to: "2027-03-31", tier: "published" },
      // Apr 1 transition verified; same rate observed on weekday and weekend through June.
      { label: "Warm-season Pay & Play", amount: 180, from: "2027-04-01", to: "2027-06-30", tier: "published" },
    ],
  },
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
    publishedBands: { year: 2026, rows: [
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
    publishedBands: { year: 2026, note: "Check with the club which visitor rate applies.", rows: [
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
    booking: "https://visitors.brsgolf.com/glengarriffgc",
    rates: [],
    publishedBands: { year: 2026, note: "Summer dates not listed by the club.", rows: [
      { label: "Summer · 9 holes", amount: 30 },
      { label: "Summer · 18 holes", amount: 40 },
      { label: "December booking band · 9 holes", amount: 25 },
    ] },
  },
  148: {
    source: "https://www.blarneygolfclub.ie/visitors",
    booking: "https://www.blarneygolfclub.ie/book-a-tee-time",
    par: 70,
    rates: [
      // Official BRS 18-hole weekday/weekend pricing checked across April–October 2027.
      { label: "Summer weekdays", amount: 55, weekdays: weekday, from: "2027-04-01", to: "2027-10-16", tier: "published" },
      { label: "Summer weekends", amount: 60, weekdays: weekend, from: "2027-04-01", to: "2027-10-16", tier: "published" },
      { label: "Summer weekdays (2026)", amount: 50, weekdays: weekday, from: "2026-03-20", to: "2026-09-20", tier: "2026" },
      { label: "Summer weekends (2026)", amount: 55, weekdays: weekend, from: "2026-03-20", to: "2026-09-20", tier: "2026" },
    ],
    publishedBands: { year: 2026, note: "Summer · 20 March to 20 September.", rows: [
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
  // A published rate for the selected date beats an indicative fallback.
  // Don't let an ineligible member-only rule override a visitor rate.
  const eligible = member ? candidates : candidates.filter(rate => !rate.member);
  const confirmed = eligible.filter(rate => rate.tier === "published");
  const sourceRates = confirmed.length ? confirmed : eligible;
  const special = sourceRates.filter(rate => rate.from && rate.to);
  const bySeason = special.length ? special : sourceRates;
  const memberOffers = member ? bySeason.filter(rate => rate.member) : [];
  return { rates: memberOffers.length ? memberOffers : bySeason.filter(rate => !rate.member), closed: false };
}

export function corkBandDisplay(id: number, date: string, member: boolean) {
  const { rates, closed } = matchCorkRate(id, date, member);
  const bands = [...new Set(rates.map(rate => corkBand(rate.amount)))].sort((a, b) => a.length - b.length);
  const band = bands.length > 1 ? `${bands[0]}–${bands.at(-1)}` : bands[0];
  return { band, bands, closed, note: closed ? "Closed on selected date" : !band ? "Price band unavailable for this date" : rates.some(r => r.tier === "estimate") ? "Indicative · April rate not confirmed." : rates.some(r => r.tier === "2026") ? cork2026Label : rates.some(r => r.tier === "undated") ? "Club rate; tariff year not stated." : "" };
}

/** The saved directory price is a weekend guide, never a weekday quote. */
export function corkWeekendGuide(input?: string | null) {
  const clean = input?.trim();
  return clean && /^€{1,5}$/.test(clean) ? clean : undefined;
}

export function corkSelectedBand(id: number, date: string, member: boolean, guide?: string | null) {
  const result = corkBandDisplay(id, date, member);
  const valid = corkDate(date);
  const day = valid ? new Date(valid + "T00:00:00Z").getUTCDay() : -1;
  const fallback = !result.closed && !result.band && weekend.includes(day) ? corkWeekendGuide(guide) : undefined;
  return fallback ? { ...result, band: fallback, bands: [fallback], note: "Weekend guide band." } : result;
}

type FourCells = [number | "Closed" | undefined, number | "Closed" | undefined, number | "Closed" | undefined, number | "Closed" | undefined];

export function corkRateCard(id: number, guide?: string | null, savedDiscount?: string | null) {
  const tariff = corkTariffs[id];
  const r = (i: number) => tariff?.rates[i]?.amount;
  const p = (i: number) => tariff?.publishedBands?.rows[i]?.amount;
  const short = tariff?.shortWinterRound;
  const same = (weekday: number | undefined, weekend: number | undefined = weekday): FourCells => [weekday, weekend, weekday, weekend];
  let amounts: FourCells = [undefined, undefined, undefined, undefined];
  let context = "";
  let observedWinter = false;
  let archivedSummer = false;
  switch (id) {
    case 103:
      amounts = [r(0), r(0), "Closed", "Closed"];
      context = "High season: 14 Apr–10 Oct 2027. A lower late-October tariff also applies; see the club tariff. Winter closure: 1 Nov 2026–13 Apr 2027.";
      break;
    case 104:
      amounts = [undefined, undefined, tariff.observed?.standard, tariff.observed?.standard];
      observedWinter = true;
      context = "Deerpark, 18 holes. April’s standard band is indicative.";
      break;
    case 108: case 143: case 208:
      amounts = same(r(0));
      context = "The club lists one standard visitor band.";
      break;
    case 111: case 142: case 147: case 157: case 176: case 188:
      amounts = same(r(0), r(1));
      context = id === 147 ? "Midweek: Mon–Thu. Weekend: Fri–Sun. No separate seasonal tariff listed by the club." : "No separate seasonal tariff listed by the club.";
      break;
    case 180:
      amounts = same(p(0), p(1));
      context = "The club lists no seasonal split or tariff year.";
      break;
    case 181:
      amounts = [p(2), p(3), p(0), p(1)];
      context = "2026/27 club tariff. Season dates not listed.";
      break;
    case 182:
      amounts = [r(1), r(3), r(0), r(0)];
      context = "Winter tariff: Jan–Feb. Standard peak tariff: Mon–Thu and Fri–Sun.";
      break;
    case 148:
      amounts = [r(0), r(1), 35, 40];
      observedWinter = true;
      context = "Summer 18-hole bands checked April–October 2027. December winter bookings were for 13 holes.";
      break;
    case 210:
      amounts = [r(0), r(0), r(1), r(1)];
      context = "9 holes. Summer: Apr–Sep. Winter: Oct–Mar.";
      break;
    case 211:
      amounts = [p(0), p(0), p(2), p(2)];
      observedWinter = true;
      context = "9 holes. The club doesn’t list exact season dates.";
      break;
    case 149: case 185:
      amounts = [undefined, undefined, short?.amount, undefined];
      observedWinter = true;
      // Winter uses the shorter layout; summer uses the separate 18-hole record from the 2026 GPG audit.
      amounts = id === 149 ? [40, 50, 25, short?.amount] : [35, 45, short?.amount, undefined];
      archivedSummer = true;
      context = `Summer guide is for 18 holes. The observed December bookings were for ${short?.holes} holes.`;
      break;
    case 110: case 186: case 187: case 189: {
      // The October 2026 GPG audit links to earlier visitor-rate evidence.
      // Keep that evidence separate from 2027 quotes and from dated planner calculations.
      const savedSummer = ({
        110: [55, 75],  // Weekday / weekend, both independently cross-checked.
        186: [60, 60],  // General seasonal rate; the non-Golf Ireland €100 price is in the same band.
        187: [45, 45],  // Published high-summer midweek and weekend rate.
        189: [40, 40],  // October audit plus the directory weekday/weekend rates.
      } as Record<number, [number, number]>)[id];
      amounts = [...savedSummer, p(0), p(0)];
      observedWinter = true;
      archivedSummer = true;
      context = "Summer uses the existing 2026 audit. Winter rates were seen on direct bookings.";
      break;
    }
    case 286:
      // The club's undated general price is €30 both weekdays and weekends.
      // The booking engine independently shows the nine-hole winter band.
      amounts = [30, 30, p(0), p(0)];
      observedWinter = true;
      context = "Summer uses the club’s undated weekday/weekend tariff. December bookings were for nine holes.";
      break;
    case 209:
      amounts = same(p(0));
      context = "Rate is for 18 holes, playing the 9-hole course twice. No separate 9-hole rate.";
      break;
    case 183:
      amounts = [25, 35, 27.5, 40];
      observedWinter = true;
      archivedSummer = true;
      context = "Summer uses the existing 2026 audit. Winter bookings were shown with the 18-hole filter; check the course setup.";
      break;
    case 184:
      amounts = same(p(0), p(1));
      context = "Standard visitor bands; no seasonal split listed. The club lists a separate overseas / non-Golf Ireland rate.";
      break;
    case 109:
      amounts = [r(1), r(1), r(0), r(0)];
      context = "18-hole Pay & Play. Winter band checked Jan–Mar 2027; summer band checked Apr–Jun 2027. Later months not confirmed.";
      break;
  }
  const fallback = corkWeekendGuide(guide);
  const labels = ["Summer weekday", "Summer weekend", "Winter weekday", "Winter weekend"] as const;
  const cells = labels.map((label, index) => {
    const value = amounts[index];
    const isGuide = value === undefined && index % 2 === 1 && !!fallback;
    return { label, band: typeof value === "number" ? corkBand(value) : value || (isGuide ? fallback : undefined), isGuide };
  });
  const publishedDiscount = ({108: "€80 off (2026 rates).", 111: "€20 off the visitor rate.", 143: "€55 off the visitor rate.", 186: "2026 summer guide: up to 55% off non-Golf Ireland rates. December offer: up to 50% off."} as Record<number, string>)[id];
  const stored = savedDiscount?.trim();
  // Only surface existing discount text when it explicitly gives a saving, not vague notes.
  const legacyDiscount = stored && /^Save up to \d{1,2}%$/i.test(stored) ? `${stored} (existing guide; check with the club).` : undefined;
  return {
    cells, context, observedWinter, archivedSummer,
    has2026: (tariff?.publishedBands?.year === 2026 && id !== 148) || (!!tariff?.rates.length && tariff.rates.every(rate => rate.tier === "2026")),
    hasGuide: cells.some(cell => cell.isGuide),
    discount: publishedDiscount ?? legacyDiscount,
  };
}

export function corkTwilight(id: number): { band?: string; detail: string; href?: string } {
  const tariff = corkTariffs[id];
  switch (id) {
    case 104: // The direct booking system shows a lower rate on selected late slots.
      return { band: corkBand(tariff.observed!.late), detail: "Selected late tee times; start time varies." };
    case 148: // Blarney publishes different twilight euro prices, both in the same band.
      return { band: corkBand(tariff.publishedBands!.rows[2].amount), detail: "Summer, after 6 pm · 2026 rates." };
    case 180:
      return { band: corkBand(tariff.publishedBands!.rows[2].amount), detail: "After 6:30 pm." };
    case 182:
      return { band: corkBand(tariff.rates[2].amount), detail: "Mon–Thu, from 6 pm." };
    case 183:
      return { detail: "Price shown when booking.", href: tariff.booking };
    case 147:
      return { detail: "Available; check with the club." };
    default:
      return { detail: "Not confirmed." };
  }
}
