import assert from "node:assert/strict";
// @ts-expect-error Node’s type-stripping runner requires the explicit extension.
import { corkDate, matchCorkRate, corkBandDisplay, corkRateCard, corkSelectedBand, corkTwilight, corkBand, corkTariffs, corkSummaryBand, isCorkPilot } from "../lib/cork-pilot.ts";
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
assert.equal(corkBandDisplay(108, "2027-04-17", true).note, "2026 rates.");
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
assert.equal(corkBandDisplay(148,"2027-04-17",false).band,"€€");
assert.equal(corkBandDisplay(148,"2027-04-17",false).note,"");
assert.equal(corkBandDisplay(148,"2027-03-24",false).note,"2026 rates.");
assert.equal(corkBandDisplay(148,"2027-07-14",false).band,"€€");
assert.deepEqual(corkRateCard(148,"€").cells.map(c=>c.band),["€€","€€","€","€"]);
assert.deepEqual(corkRateCard(183,"€").cells.map(c=>c.band),["€","€","€","€"]);
assert.equal(corkBandDisplay(148,"2027-10-17",false).band,undefined);
assert.equal(corkBandDisplay(148,"2028-04-17",false).band,undefined);
assert.equal(corkTariffs[183].publishedBands?.year,2026);
const testId = 99999;
corkTariffs[testId] = { source: "fixture", rates: [
  { label: "2026 fallback", amount: 40, tier: "2026" },
  { label: "2027 published", amount: 80, tier: "published", from: "2027-04-01", to: "2027-04-30" },
] };
assert.equal(corkBandDisplay(testId,"2027-04-17",false).band,"€€");
assert.equal(corkBandDisplay(testId,"2027-04-17",false).note,"");
assert.equal(corkBandDisplay(testId,"2027-05-17",false).band,"€");
assert.equal(corkBandDisplay(testId,"2027-05-17",false).note,"2026 rates.");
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
const muskerry = corkRateCard(181, "€€");
assert.deepEqual(muskerry.cells.map(c=>c.band),["€€","€€","€","€€"]);
const cobh = corkRateCard(149, "€");
assert.deepEqual(cobh.cells.map(c=>c.band),["€","€","€","€"]);
assert.deepEqual(cobh.cells.map(c=>c.isGuide),[false,false,false,false]);
assert.equal(cobh.archivedSummer,true);
const lee = corkRateCard(110, "€€");
assert.deepEqual(lee.cells.map(c=>c.band),["€€","€€","€","€"]);
assert.equal(corkRateCard(143, "€€€", "Save up to 40%").discount,"€55 off the visitor rate.");
assert.equal(corkRateCard(184, "€", "Save up to 60%").discount,"Save up to 60% (existing guide; check with the club).");
assert.equal(corkSelectedBand(110,"2027-04-14",false,"€€").band,undefined);
assert.equal(corkSelectedBand(110,"2027-04-17",false,"€€").note,"Weekend guide band.");
assert.equal(corkSelectedBand(103,"2027-04-10",false,"€€€€").closed,true);
assert.equal(corkSelectedBand(103,"2027-04-10",false,"€€€€").band,undefined);
assert.equal(corkTwilight(104).band,"€€");
assert.match(corkTwilight(104).detail,/varies/);
assert.equal(corkTwilight(148).band,"€");
assert.match(corkTwilight(148).detail,/after 6 pm/);
assert.equal(corkTwilight(180).band,"€");
assert.match(corkTwilight(180).detail,/6:30 pm/);
assert.match(corkTwilight(182).detail,/Mon–Thu, from 6 pm/);
assert.equal(corkTwilight(183).band,undefined);
assert.match(corkTwilight(183).href!,/visitor-bookings/);
assert.equal(corkTwilight(143).band,undefined);
assert.deepEqual(corkRateCard(109, "€€€").cells.map(c=>c.band),["€€€","€€€","€€","€€"]);
assert.equal(corkBandDisplay(109,"2027-03-31",false).band,"€€");
assert.equal(corkBandDisplay(109,"2027-04-01",false).band,"€€€");
assert.equal(corkBandDisplay(109,"2027-06-12",false).band,"€€€");
assert.equal(corkBandDisplay(109,"2027-07-14",false).band,undefined);
assert.deepEqual(corkRateCard(211,"€").cells.map(c=>c.band),["€","€","€","€"]);
assert.deepEqual(corkRateCard(184,"€").cells.map(c=>c.band),["€","€","€","€"]);
for (const id of [110,149,183,185,186,187,189]) {
  const historical = corkRateCard(id,"€").archivedSummer;
  assert.equal(historical,true);
  assert.equal(corkBandDisplay(id,"2027-07-14",false).band,undefined);
}
assert.deepEqual(corkRateCard(186,"€").cells.map(c=>c.band),["€€","€€","€€","€€"]);
assert.deepEqual(corkRateCard(286,"€").cells.map(c=>c.band),["€","€","€","€"]);
assert.equal(corkRateCard(104,"€€€").cells[0].band,undefined);
console.log("Cork price-band, visitor-date and membership checks passed.");
