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
