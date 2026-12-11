import assert from "node:assert/strict";
// @ts-expect-error Node’s type-stripping runner requires the explicit extension.
import { isPortugalCourseClosed, portugalFeeStatus, portugalHeadlineFees, isPortugal2026Fee, usesPortugal2026FeeGuide, portugal2026GuideFees, portugalBookingSampleDate, portugalDatedBookingSamples, type PortugalFee, portugalObservedBandFees, portugalBandLabel } from "../lib/portugal-visitor-info.ts";

const date = "2026-12-11";
const reference: PortugalFee = { category: "standard_visitor", band: "€€€", holes: 18, from: "2026-11-01", to: "2027-12-31", kind: "partner_reference", months: null };
const expired = { ...reference, kind: "official_tariff", from: null, to: "2026-10-18" };
const future = { ...reference, kind: "official_tariff", from: "2027-01-01" };
const current = { ...reference, kind: "official_tariff", from: date, to: date };
const nine = { ...current, holes: 9, band: "€" };
const undated = { ...current, from: null, to: null };
assert.equal(portugalFeeStatus(expired, date), "Historical");
assert.equal(portugalFeeStatus(future, date), "Upcoming");
assert.equal(portugalFeeStatus(current, date), "Current");
assert.equal(portugalFeeStatus(undated, date), "Undated");
assert.equal(portugalFeeStatus({...undated, kind: "legacy_official_booking_sample"}, date), "Historical");
assert.deepEqual(portugalHeadlineFees([expired, future], date, 18), []);
assert.deepEqual(portugalHeadlineFees([expired, future, reference, undated], date, 18), [reference]);
assert.deepEqual(portugalHeadlineFees([current, reference, nine], date, 18), [current]);
assert.deepEqual(portugalHeadlineFees([current, reference, nine], date, 9), [nine]);
assert.deepEqual(portugalHeadlineFees([nine], date, 18), []);
assert.equal(isPortugalCourseClosed("Temporarily closed"), true);
assert.equal(isPortugalCourseClosed("Year-round"), false);
assert.equal(isPortugalCourseClosed(null), false);

const bookingSample = {...undated, kind: "legacy_official_booking_sample"};
const older = {...expired, from: "2025-01-01", to: "2025-11-30"};
const spans2027 = {...current, to: "2027-01-31"};
assert.equal(isPortugal2026Fee(bookingSample), true);
assert.equal(isPortugal2026Fee(older), false);
assert.equal(isPortugal2026Fee(undated), false);
assert.equal(usesPortugal2026FeeGuide([expired, older], 18), true);
assert.equal(usesPortugal2026FeeGuide([bookingSample], 18), true);
assert.equal(usesPortugal2026FeeGuide([expired, future], 18), false);
assert.equal(usesPortugal2026FeeGuide([expired, spans2027], 18), false);
assert.equal(usesPortugal2026FeeGuide([bookingSample, undated], 18), false);
assert.equal(usesPortugal2026FeeGuide([older], 18), false);
assert.equal(usesPortugal2026FeeGuide([], 18), false);
assert.deepEqual(portugal2026GuideFees([bookingSample, older], 18), [bookingSample]);
assert.deepEqual(portugal2026GuideFees([bookingSample, older], 9), []);
const datedLow = { ...bookingSample, category: "low_season", from: "2026-12-12", to: "2026-12-12", band: "€€€" };
const datedDecTwilight = { ...datedLow, category: "twilight", band: "€€" };
const datedHigh = { ...datedLow, category: "high_season", from: "2027-04-17", to: "2027-04-17", kind: "direct_booking_sample" };
const datedAprTwilight = { ...datedHigh, category: "twilight" };
assert.equal(portugalBookingSampleDate(datedLow), "2026-12-12");
assert.equal(portugalBookingSampleDate(bookingSample), null);
assert.equal(portugalBookingSampleDate({ ...datedHigh, from: "2027-02-31", to: "2027-02-31" }), null);
assert.equal(portugalBookingSampleDate(current), null);
assert.equal(portugalFeeStatus(datedLow, date), "Upcoming");
assert.equal(portugalFeeStatus(datedHigh, "2027-04-17"), "Current");
assert.equal(portugalFeeStatus(datedLow, "2027-04-17"), "Historical");
assert.deepEqual(portugalHeadlineFees([datedHigh, reference], "2027-04-17", 18), [reference]);
assert.deepEqual(portugal2026GuideFees([datedLow, bookingSample], 18), [bookingSample]);
assert.equal(usesPortugal2026FeeGuide([expired, datedHigh], 18), false);
assert.equal(usesPortugal2026FeeGuide([expired, datedLow], 18), true);
assert.equal(usesPortugal2026FeeGuide([expired, {...datedHigh, band: null}], 18), true);
assert.equal(usesPortugal2026FeeGuide([expired, {...datedHigh, kind: "partner_reference"}], 18), false, "existing non-sample 2027 guidance supersedes 2026");
assert.equal(usesPortugal2026FeeGuide([expired, {...datedHigh, holes: 9}], 18), true);
assert.equal(usesPortugal2026FeeGuide([expired, {...datedHigh, holes: null}], 18), false);
assert.equal(usesPortugal2026FeeGuide([datedLow], 18), false);
assert.deepEqual(portugalDatedBookingSamples([datedAprTwilight, reference, datedHigh, datedDecTwilight, datedLow], 18).map(s => [s.date,s.category,s.band]), [
  ["2026-12-12","low_season","€€€"],
  ["2026-12-12","twilight","€€"],
  ["2027-04-17","high_season","€€€"],
  ["2027-04-17","twilight","€€€"],
]);
assert.deepEqual(portugalDatedBookingSamples([datedLow, datedHigh], 9), []);
console.log("43 Portugal visitor-info assertions passed");

const liveQuote: PortugalFee = { category: "twilight", band: "€€€", holes: null, from: "2027-04-17", to: "2027-04-17", kind: "direct_booking_sample", months: null };
const winterQuote = {...liveQuote, band: "€€", from: "2026-12-12", to: "2026-12-12"};
const promo = {...winterQuote, band: "€", kind: "direct_promotional_booking_sample"};
const staleQuote = {...winterQuote, from: "2026-09-01", to: "2026-09-01"};
const observedFees = portugalObservedBandFees([liveQuote, winterQuote, promo, staleQuote], "2026-12-11", 18);
assert.equal(observedFees.length, 2);
assert.equal(portugalBandLabel(observedFees), "€€–€€€");
assert.equal(portugalBandLabel([]), "");
assert.equal(portugalBandLabel([liveQuote, liveQuote]), "€€€");
console.log("4 additional indicative band assertions passed");
