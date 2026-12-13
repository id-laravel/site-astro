/**
 * Which Laravel major was current on a given date (`YYYY-MM-DD`).
 *
 * Boundaries are the first release of each major (laravel/framework tags and
 * release notes); the L4/L5 and L5/L6 boundaries are approximate. It is the
 * version an article was written against, not something each article states.
 * Add a new era here before the first article newer than the last entry.
 */
const ERAS: { from: string; short: string; name: string }[] = [
  { from: "2023-02-14", short: "L10", name: "Laravel 10" },
  { from: "2022-02-08", short: "L9", name: "Laravel 9" },
  { from: "2020-09-08", short: "L8", name: "Laravel 8" },
  { from: "2020-03-03", short: "L7", name: "Laravel 7" },
  { from: "2019-09-03", short: "L6", name: "Laravel 6" },
  { from: "2015-02-04", short: "L5", name: "Laravel 5" },
  { from: "0000-00-00", short: "L4", name: "Laravel 4" },
];

export function laravelEra(date: string): { short: string; name: string } {
  return ERAS.find(era => date >= era.from) ?? ERAS[ERAS.length - 1];
}

export function eraNote(date: string): string {
  const era = laravelEra(date);
  return `Saat itu ${era.name} (PHP) adalah versi terbaru, jadi langkah, nama kelas, atau perintah di bawah bisa sudah berubah.`;
}
