import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Catatan",
    posts: "Catatan",
    tags: "Kategori",
    about: "Tentang",
    archives: "Arsip",
    search: "Cari",
  },
  post: {
    publishedAt: "Terbit",
    updatedAt: "Diperbarui",
    sharePostIntro: "Bagikan tulisan ini:",
    sharePostOn: "Bagikan lewat {{platform}}",
    sharePostViaEmail: "Bagikan lewat surel",
    tagLabel: "Kategori",
    backToTop: "Ke atas",
    tableOfContents: "Daftar isi",
    goBack: "Kembali",
    editPage: "Sunting di GitHub",
    previousPost: "Lebih lama",
    nextPost: "Lebih baru",
  },
  pagination: {
    prev: "Sebelumnya",
    next: "Berikutnya",
    page: "Halaman",
  },
  home: {
    socialLinks: "Tautan",
    featured: "Pilihan",
    recentPosts: "Terbaru",
    allPosts: "Semua catatan",
  },
  footer: {
    copyright: "Hak cipta",
    allRightsReserved: "Seluruh hak dilindungi.",
  },
  pages: {
    tagTitle: "Kategori",
    tagDesc: "Semua catatan dalam kategori",

    tagsTitle: "Kategori",
    tagsDesc: "Semua kategori catatan.",

    postsTitle: "Catatan",
    postsDesc: "Semua catatan Laravel di arsip ini.",

    archivesTitle: "Arsip",
    archivesDesc: "Semua catatan per tahun.",

    searchTitle: "Cari",
    searchDesc: "Cari di seluruh isi catatan.",
  },
  a11y: {
    skipToContent: "Lompat ke isi",
    skipTableOfContents: "Lompat ke artikel",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    toggleTheme: "Ganti tema",
    searchPlaceholder: "Cari catatan...",
    noResults: "Tidak ada hasil",
    goToPreviousPage: "Ke halaman sebelumnya",
    goToNextPage: "Ke halaman berikutnya",
  },
  notFound: {
    title: "404",
    message: "Catatan ini tidak ada di sini.",
    goHome: "Ke daftar catatan",
  },
} satisfies UIStrings;
