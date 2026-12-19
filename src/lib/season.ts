const SEASON_START_LAST_MONTH = 4;

export function seasonOf(date: Date) {
  return {
    year: date.getFullYear(),
    justStarted: date.getMonth() + 1 <= SEASON_START_LAST_MONTH
  };
}
