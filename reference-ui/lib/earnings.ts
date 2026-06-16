/** Mirrors Pawns.app earnings calculator (surveys + games sliders). */
export function estimateMonthlyEarnings(
  surveysPerDay: number,
  gamesPerDay: number,
): number {
  const surveyRate = 1.1;
  const gameRate = 4.2;
  const streakMultiplier = 1 + Math.min(surveysPerDay + gamesPerDay, 14) * 0.02;
  const daily = (surveysPerDay * surveyRate + gamesPerDay * gameRate) * streakMultiplier;
  return Math.round(daily * 30 * 100) / 100;
}
