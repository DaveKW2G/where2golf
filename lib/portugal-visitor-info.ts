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

export function portugalFeeStatus(fee: PortugalFee, date: string) {
  if (
    fee.kind === "official_historical_tariff" ||
    fee.kind === "legacy_official_booking_sample" ||
    (fee.to && fee.to < date)
  ) return "Historical";
  if (fee.from && fee.from > date) return "Upcoming";
  if (!fee.from && !fee.to) return "Undated";
  return "Current";
}

export function portugalHeadlineFees(fees: readonly PortugalFee[], date: string, holes: number) {
  const eligible = fees.filter(f => f.band && ["Current", "Undated"].includes(portugalFeeStatus(f, date)));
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

export function usesPortugal2026FeeGuide(fees: readonly PortugalFee[]) {
  const valid = fees.filter(f => Boolean(f.band));
  return valid.some(isPortugal2026Fee) && !valid.some(f =>
    f.kind !== legacy2026Sample && (
      (!f.from && !f.to && f.kind !== "official_historical_tariff") ||
      (f.from != null && f.from >= "2027-01-01") ||
      (f.to != null && f.to >= "2027-01-01")
    )
  );
}

export function portugal2026GuideFees(fees: readonly PortugalFee[], holes: number) {
  const known = fees.filter(f => f.band && isPortugal2026Fee(f));
  const matching = known.filter(f => f.holes === holes);
  const candidates = matching.length ? matching : known.filter(f => f.holes == null);
  const official = candidates.filter(f => f.kind !== "partner_reference");
  return official.length ? official : candidates;
}
