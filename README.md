# ID Laravel

Situs [id-laravel.com](https://id-laravel.com): kumpulan tutorial, tips, dan catatan Laravel berbahasa Indonesia yang ditulis komunitas sejak 2013. 42 artikel arsip, statis, dilayani Cloudflare Pages.

Dibangun dengan [Astro](https://astro.build) di atas tema [AstroPaper](https://github.com/satnaing/astro-paper) (MIT, © Sat Naing), tampilannya didesain ulang. Keputusan desain: [`DESIGN.md`](DESIGN.md).

## Memulai

Butuh Node >= 22.23.4 (lihat `.node-version`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build + indeks Pagefind ke dist/
npm run preview
```

## Menulis catatan

Tambahkan satu berkas Markdown di `src/content/posts/<slug>.md`. Nama berkas menjadi URL (`/post/<slug>/`).

```md
---
title: "Judul catatan"
author: "Nama Anda"
pubDatetime: 2026-01-31T12:00:00+07:00
description: "Satu atau dua kalimat ringkasan (dipakai di hasil pencarian)."
tags: ["laravel"]
---
```

`tags` memakai slug kategori dari `src/lib/categories.ts`. Jam `12:00+07:00` sengaja dipakai agar tanggal yang tampil sama di zona waktu mana pun. Jika artikel lebih baru dari Laravel 10, tambahkan era barunya di `src/lib/era.ts`.

## Deploy (Cloudflare Workers Builds, aset statis)

Hubungkan repo di Cloudflare (Workers & Pages > Create > Import a repository). Nama proyek harus `site-astro` (sama dengan `name` di `wrangler.jsonc`). Build command `npm run build`, deploy command `npx wrangler deploy`; `wrangler.jsonc` menunjuk aset ke `dist/`. Versi Node dibaca dari `.node-version` (22). Redirect URL lama ada di `public/_redirects`, header cache di `public/_headers`.

## Lisensi

Kode: MIT (lihat `LICENSE`, termasuk hak cipta AstroPaper). Isi artikel: hak cipta masing-masing penulis.
