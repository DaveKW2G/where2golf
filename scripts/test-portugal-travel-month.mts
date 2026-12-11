import assert from "node:assert/strict";
// @ts-expect-error Node’s type-stripping runner requires the explicit extension.
import { portugalTravelPrice, travelBandLabel, travelMonth, travelMonthLabel, travelMonths } from "../lib/portugal-travel-month.ts";
import type { PortugalFee } from "../lib/portugal-visitor-info";

const rate: PortugalFee = { category: "high_season", band: "€€€", holes: 18, from: "2026-11-01", to: "2027-11-20", kind: "official_tariff", months: "1–20 Nov 2026; 1 Feb–31 May and 15 Sep–20 Nov 2027" };
const winter = { ...rate, band: "€€", category: "low_season", months: "21 Nov 2026–31 Jan 2027; 1 Jun–14 Sep 2027" };
assert.deepEqual(portugalTravelPrice([rate, winter], 18, "2027-04"), { bands: ["€€€"], basis: "tariff" });
assert.deepEqual(portugalTravelPrice([rate, winter], 18, "2026-12"), { bands: ["€€"], basis: "tariff" });
assert.deepEqual(portugalTravelPrice([rate, winter], 18, "2027-01"), { bands: ["€€"], basis: "tariff" });
assert.equal(travelBandLabel(portugalTravelPrice([rate, winter], 18, "2027-09")!), "€€–€€€");
assert.equal(portugalTravelPrice([rate, winter], 9, "2027-04"), undefined);
assert.equal(portugalTravelPrice([rate, winter], 18, "2028-04"), undefined);
assert.equal(portugalTravelPrice([{ ...rate, months: null }], 18, "2027-04"), undefined);
const undated = { ...rate, from: null, to: null, months: "Mar, Apr, Oct" };
assert.equal(portugalTravelPrice([undated], 18, "2027-04")?.basis, "undated");
assert.equal(portugalTravelPrice([undated], 18, "2027-12"), undefined);

const quote = { ...rate, months: "2027-04-17 booking sample", from: "2027-04-17", to: "2027-04-17", kind: "direct_booking_sample", band: "€€€€" };
assert.deepEqual(portugalTravelPrice([quote, undated], 18, "2027-04"), { bands: ["€€€€"], basis: "direct" });
assert.equal(portugalTravelPrice([quote], 18, "2027-05"), undefined);
assert.equal(portugalTravelPrice([{...quote, kind: "legacy_official_booking_sample", from: null, to: null }], 18, "2027-04"), undefined);
assert.equal(portugalTravelPrice([{...quote, kind: "direct_promotional_booking_sample" }], 18, "2027-04"), undefined);
assert.equal(portugalTravelPrice([{...quote, category: "twilight" }], 18, "2027-04"), undefined);
assert.equal(portugalTravelPrice([{...quote, holes: null }], 18, "2027-04"), undefined);

const april2026 = { ...rate, from: "2026-01-01", to: "2026-12-31", months: "26 Feb–15 Apr; 17 Sep–15 Nov 2026" };
const otherApril2026 = { ...april2026, category: "mid_season", band: "€€", months: "1 Jan–25 Feb; 16 Apr–20 May; 16 Nov–31 Dec 2026" };
assert.deepEqual(portugalTravelPrice([april2026, otherApril2026], 18, "2027-04"), { bands: ["€€","€€€"], basis: "2026" });
assert.equal(portugalTravelPrice([april2026], 18, "2027-07"), undefined);
assert.equal(portugalTravelPrice([april2026], 18, "2028-04"), undefined);
const old = { ...rate, kind: "official_historical_tariff", from: "2024-11-01", to: "2025-10-31", months: "Apr" };
assert.equal(portugalTravelPrice([old], 18, "2027-04"), undefined);

const partner = { ...rate, kind: "partner_reference", from: "2027-01-01", to: "2027-12-31", months: "Mar–May; Sep 16–30; Oct" };
assert.equal(portugalTravelPrice([partner], 18, "2027-04")?.basis, "partner");
assert.equal(portugalTravelPrice([partner], 18, "2027-08"), undefined);
assert.equal(portugalTravelPrice([{ ...rate, months: "Feb 1–15; May 16–31; Sep 1–15" }], 18, "2027-05")?.basis, "tariff");
assert.equal(portugalTravelPrice([{ ...rate, months: "Feb 1–15; May 16–31; Sep 1–15" }], 18, "2027-06"), undefined);
assert.equal(travelMonths(new Date("2026-12-11T19:00:00Z"))[4], "2027-04");
assert.equal(travelMonthLabel("2027-04"), "April 2027");
assert.equal(travelMonth(["2027-04"]), "");
assert.equal(travelMonth("2027-14"), "");
console.log("Portugal travel month and green-fee evidence tests passed.");
