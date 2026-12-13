export const site = {
  name: "ID Laravel",
  email: "id.laravel@gmail.com",
  github: "https://github.com/id-laravel",
  repo: "https://github.com/id-laravel/site-astro",
  since: 2013,
} as const;

/**
 * Laravel and the Laravel logo are trademarks of Laravel Holdings Inc.
 *
 * Their policy (laravel.com/legal/trademark) permits referring to Laravel in
 * articles and documentation, and stating that something is built on or
 * compatible with Laravel, but forbids implying official endorsement. This site
 * is run by the community, so it has to say so plainly wherever it is branded.
 */
export const trademark = {
  owner: "Laravel Holdings Inc.",
  policyUrl: "https://laravel.com/legal/trademark",
  notice: "Laravel dan logo Laravel adalah merek dagang Laravel Holdings Inc.",
  disclaimer: `${site.name} adalah situs komunitas independen. Situs ini tidak berafiliasi dengan, tidak disponsori, dan tidak didukung secara resmi oleh Laravel Holdings Inc.`,
} as const;

export const navigation: { label: string; href: string }[] = [
  { label: "Catatan", href: "/" },
  { label: "Cari", href: "/search/" },
  { label: "Sumber belajar", href: "/sumber-belajar/" },
  { label: "Tentang", href: "/tentang/" },
];
