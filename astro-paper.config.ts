import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://id-laravel.com/",
    title: "ID Laravel",
    description:
      "Kumpulan tutorial, tips, dan catatan berbahasa Indonesia untuk Laravel, ditulis oleh praktisi, untuk praktisi.",
    author: "ID Laravel",
    profile: "https://id-laravel.com/tentang/",
    ogImage: "default-og.jpg",
    lang: "id",
    timezone: "Asia/Jakarta",
    dir: "ltr",
  },
  posts: {
    perPage: 50,
    perIndex: 50,
  },
  features: {
    lightAndDarkMode: true,
    // Static OG image in /public is used for every page; no per-post rendering.
    dynamicOgImage: false,
    showArchives: false,
    showBackButton: false,
    editPost: {
      enabled: true,
      url: "https://github.com/id-laravel/site-astro/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/id-laravel" },
    { name: "mail", url: "mailto:id.laravel@gmail.com" },
  ],
  shareLinks: [],
});
