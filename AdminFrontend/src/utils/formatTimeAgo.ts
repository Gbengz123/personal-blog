type TimeUnit = Intl.RelativeTimeFormatUnit;

const rtf = new Intl.RelativeTimeFormat('en', {
  numeric: 'auto',
});

const divisions: { amount: number; unit: TimeUnit }[] = [
  { amount: 60, unit: 'second' },
  { amount: 60, unit: 'minute' },
  { amount: 24, unit: 'hour' },
  { amount: 7, unit: 'day' },
  { amount: 4.34524, unit: 'week' },
  { amount: 12, unit: 'month' },
  { amount: Number.POSITIVE_INFINITY, unit: 'year' },
];

export function formatTimeAgo(date: string | Date): string {
  let duration = (new Date(date).getTime() - Date.now()) / 1000;

  for (let i = 0; i < divisions.length; i++) {
    const division = divisions[i];

    if (Math.abs(duration) < division.amount) {
      return rtf.format(Math.round(duration), division.unit);
    }

    duration /= division.amount;
  }

  return '';
}
