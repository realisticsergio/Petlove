export function formatBirthday(birthday: string | null | undefined): string {
  const [year, month, day] = birthday?.slice(0, 10).split('-') ?? [];

  if (!year || !month || !day) {
    return '—';
  }

  return `${day}.${month}.${year}`;
}
