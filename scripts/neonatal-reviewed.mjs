// Keep the reviewed screening content until the published source catches up.
const reviewedCard = "neurodesarrollo-herramientas-externas";
const protectedGroups = new Set(["neurodesarrollo", "calculadora-pediatrica"]);
export function preserveReviewedNeonatal(incoming, previous) {
  const reviewed = (data) => data?.grupos?.some((g) => g.fichas.some((f) => f.id === reviewedCard));
  if (!reviewed(previous) || reviewed(incoming)) return { data: incoming, retained: false };
  const previousGroups = new Map(previous.grupos.map((g) => [g.id, g]));
  return { data: { ...incoming, grupos: incoming.grupos.map((g) => protectedGroups.has(g.id) ? (previousGroups.get(g.id) || g) : g) }, retained: true };
}
