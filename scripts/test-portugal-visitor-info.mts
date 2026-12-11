import assert from "node:assert/strict";
// @ts-expect-error Node’s type-stripping runner requires the explicit extension.
import { isPortugalCourseClosed, portugalFeeStatus, portugalHeadlineFees, type PortugalFee } from "../lib/portugal-visitor-info.ts";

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
console.log("13 Portugal visitor-info assertions passed");
