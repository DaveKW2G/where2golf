import assert from "node:assert/strict";
// @ts-expect-error Node’s type-stripping runner requires the explicit extension.
import { corkDate, matchCorkRate, corkBandDisplay, corkBand, corkTariffs, corkSummaryBand, isCorkPilot } from "../lib/cork-pilot.ts";
assert.equal(isCorkPilot("Ireland", "Cork"), true);
assert.equal(isCorkPilot("Portugal", "Cork"), false);
assert.equal(corkDate("2027-02-29"), "");
assert.equal(corkBand(50), "€");
assert.equal(corkBand(100), "€€");
assert.equal(corkBand(200), "€€€");
assert.equal(corkBand(300), "€€€€");
assert.equal(corkBand(550), "€€€€€");
assert.equal(matchCorkRate(103, "2027-04-13", false).closed, true);
assert.equal(corkBandDisplay(103, "2027-04-14", false).band, "€€€€€");
assert.equal(corkBandDisplay(103, "2027-10-10", false).band, "€€€€€");
assert.equal(corkBandDisplay(103, "2027-10-11", false).band, "€€€€");
assert.equal(corkBandDisplay(103, "2027-11-01", false).band, undefined);
assert.equal(corkBandDisplay(111, "2027-04-15", true).band, "€");
assert.equal(corkBandDisplay(111, "2027-04-15", false).band, "€€");
assert.equal(corkBandDisplay(111, "2027-04-17", true).band, "€€");
assert.equal(corkBandDisplay(111, "2027-05-03", true).band, "€€");
assert.equal(corkBandDisplay(111, "2028-05-03", true).band, undefined);
assert.equal(corkBandDisplay(108, "2027-04-17", true).note, "Indicative 2026 pricing.");
assert.deepEqual(matchCorkRate(182,"2027-01-18",false).rates.map(r=>r.amount),[15]);
assert.deepEqual(matchCorkRate(182,"2027-04-15",false).rates.map(r=>r.amount),[25,20]);
assert.equal(corkSummaryBand(104, "€€€€"), "€€€");
assert.equal(corkBand(corkTariffs[104].observed!.late), "€€");
assert.equal(corkSummaryBand(111, "€€"), "€€");
assert.equal(corkBandDisplay(104, "2027-04-15", false).band, "€€€");
assert.match(corkBandDisplay(104, "2027-04-15", false).note, /Indicative/);
assert.deepEqual(matchCorkRate(104, "2027-04-15", false).rates.map(r => r.amount), [180]);
assert.equal(corkBandDisplay(104, "2027-05-01", false).band, undefined);
assert.equal(corkBandDisplay(143, "2027-04-15", false).band, "€€€");
assert.equal(corkBandDisplay(143, "2027-04-17", true).band, "€€");
assert.equal(corkBandDisplay(143, "2028-04-15", false).band, undefined);
assert.equal(matchCorkRate(176,"2027-05-03",false).rates[0].amount,45);
assert.equal(corkTariffs[149].shortWinterRound?.holes, 12);
assert.equal(corkTariffs[185].shortWinterRound?.holes, 14);
assert.equal(corkBand(corkTariffs[149].shortWinterRound!.amount), "€");
assert.equal(corkBand(corkTariffs[185].shortWinterRound!.amount), "€");
for (const id of [149,185]) for(const date of ["2026-12-16","2027-04-15"]) {
  assert.deepEqual(matchCorkRate(id,date,false).rates,[]);
  assert.equal(corkBandDisplay(id,date,false).band,undefined);
}
assert.equal(corkBandDisplay(148,"2026-04-04",false).band,"€€");
assert.equal(corkBandDisplay(148,"2027-04-17",false).band,undefined);
for(const id of [181,184,186,209,211]) {
  assert.ok(corkTariffs[id].publishedBands?.rows.length);
  assert.deepEqual(matchCorkRate(id,"2027-04-15",false).rates,[]);
}
for (const id of [180,189,110,183,286,187]) {
  const tariff = corkTariffs[id];
  assert.ok(tariff.publishedBands?.rows.length);
  assert.ok(tariff.booking?.startsWith("https://"));
  assert.equal(corkBandDisplay(id, "2027-04-15", false).band, undefined);
}
console.log("Cork price-band, visitor-date and membership checks passed.");
