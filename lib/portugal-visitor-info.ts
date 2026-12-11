export const PORTUGAL_CLOSED_LABEL = "Temporarily closed";

export function isPortugalCourseClosed(season: string | null | undefined) {
  return /^temporarily closed\b/i.test(season?.trim() ?? "");
}

export type PortugalFee = {
  category: string;
  band: string | null;
  holes: number | null;
  from: string | null;
  to: string | null;
  kind: string | null;
  months: string | null;
};

/** A direct quote describes one booking date, not the season around it. */
export function portugalBookingSampleDate(fee: PortugalFee): string | null {
  if (
    (fee.kind !== "direct_booking_sample" && fee.kind !== "direct_promotional_booking_sample" && fee.kind !== "legacy_official_booking_sample") ||
    !fee.from ||
    fee.from !== fee.to ||
    !/^\d{4}-\d{2}-\d{2}$/.test(fee.from)
  ) return null;
  const parsed = new Date(fee.from + "T00:00:00Z");
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== fee.from ? null : fee.from;
}

export function portugalDatedBookingSamples(fees: readonly PortugalFee[], holes: number) {
  return fees
    .flatMap(fee => {
      const date = portugalBookingSampleDate(fee);
      return date && fee.band && (fee.holes === holes || fee.holes == null)
        ? [{ ...fee, band: fee.band, date }]
        : [];
    })
    .sort((a, b) => a.date.localeCompare(b.date) || a.category.localeCompare(b.category));
}

export function portugalFeeStatus(fee: PortugalFee, date: string) {
  if (
    fee.kind === "official_historical_tariff" ||
    (fee.kind === "legacy_official_booking_sample" && !portugalBookingSampleDate(fee)) ||
    (fee.to && fee.to < date)
  ) return "Historical";
  if (fee.from && fee.from > date) return "Upcoming";
  if (!fee.from && !fee.to) return "Undated";
  return "Current";
}

export function portugalHeadlineFees(fees: readonly PortugalFee[], date: string, holes: number) {
  const eligible = fees.filter(f => f.band && !portugalBookingSampleDate(f) && ["Current", "Undated"].includes(portugalFeeStatus(f, date)));
  const matching = eligible.filter(f => f.holes === holes);
  const forRound = matching.length ? matching : eligible.filter(f => f.holes == null);
  const dated = forRound.filter(f => portugalFeeStatus(f, date) === "Current");
  const candidates = dated.length ? dated : forRound;
  const official = candidates.filter(f => f.kind !== "partner_reference");
  return official.length ? official : candidates;
}

const legacy2026Sample = "legacy_official_booking_sample";
export function isPortugal2026Fee(fee: PortugalFee) {
  return fee.kind === legacy2026Sample || (
    (fee.from?.startsWith("2026-") || fee.to?.startsWith("2026-")) === true &&
    (!fee.from || fee.from <= "2026-12-31") &&
    (!fee.to || fee.to >= "2026-01-01")
  );
}

export function usesPortugal2026FeeGuide(fees: readonly PortugalFee[], holes: number) {
  // A verified 2027 booking quote supersedes old indicative guidance for this
  // round, without becoming a season-wide headline rate.
  if (portugalDatedBookingSamples(fees, holes).some(sample =>
    sample.kind === "direct_booking_sample" && sample.date.startsWith("2027-")
  )) return false;
  const valid = fees.filter(f => Boolean(f.band) && !portugalBookingSampleDate(f));
  return valid.some(isPortugal2026Fee) && !valid.some(f =>
    f.kind !== legacy2026Sample && (
      (!f.from && !f.to && f.kind !== "official_historical_tariff") ||
      (f.from != null && f.from >= "2027-01-01") ||
      (f.to != null && f.to >= "2027-01-01")
    )
  );
}

export function portugal2026GuideFees(fees: readonly PortugalFee[], holes: number) {
  const known = fees.filter(f => f.band && !portugalBookingSampleDate(f) && isPortugal2026Fee(f));
  const matching = known.filter(f => f.holes === holes);
  const candidates = matching.length ? matching : known.filter(f => f.holes == null);
  const official = candidates.filter(f => f.kind !== "partner_reference");
  return official.length ? official : candidates;
}

/** Recent ordinary online prices inform an indicative band, not a season guarantee. */
export function portugalObservedBandFees(fees: readonly PortugalFee[], date: string, holes: number) {
  const cutoff = new Date(date + "T00:00:00Z");
  cutoff.setUTCDate(cutoff.getUTCDate() - 60);
  const recent = cutoff.toISOString().slice(0, 10);
  return portugalDatedBookingSamples(fees, holes).filter(row =>
    row.kind !== "direct_promotional_booking_sample" && row.date >= recent
  );
}

export function portugalBandLabel(fees: readonly PortugalFee[]) {
  const bands = [...new Set(fees.map(f => f.band).filter((band): band is string => !!band))];
  if (bands.length < 2) return bands[0] ?? "";
  if (bands.every(band => /^€{1,5}$/.test(band))) {
    bands.sort((a, b) => a.length - b.length);
    return bands[0] + "–" + bands[bands.length - 1];
  }
  return bands.join(" / ");
}
