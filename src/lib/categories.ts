export type Category = {
  slug: string;
  name: string;
  description: string;
};

/**
 * The old Jigsaw archive carried 41 loosely-typed tags (`laravel-5`, `5.1`,
 * `laravel 6`, ...). The migration folded them into this taxonomy; posts list
 * these slugs under `tags` in their frontmatter.
 */
export const CATEGORIES: Category[] = [
  {
    slug: "laravel",
    name: "Laravel",
    description: "Fitur, konsep, dan praktik terbaik framework Laravel.",
  },
  {
    slug: "dasar",
    name: "Dasar",
    description: "Materi fundamental untuk yang baru memulai.",
  },
  {
    slug: "php",
    name: "PHP",
    description: "Bahasa PHP, Composer, dan ekosistemnya.",
  },
  {
    slug: "database",
    name: "Database",
    description: "Migration, relasi, dan pengelolaan data.",
  },
  {
    slug: "eloquent",
    name: "Eloquent",
    description: "ORM bawaan Laravel dan cara memanfaatkannya.",
  },
  {
    slug: "autentikasi",
    name: "Autentikasi",
    description: "Login, registrasi, dan pengamanan akses.",
  },
  {
    slug: "form",
    name: "Form & Validasi",
    description: "Membangun form dan memvalidasi input pengguna.",
  },
  {
    slug: "tips",
    name: "Tips & Trik",
    description: "Potongan kode dan trik praktis sehari-hari.",
  },
  {
    slug: "tooling",
    name: "Tools & Editor",
    description: "IDE, extension, dan alat bantu pengembangan.",
  },
  {
    slug: "package",
    name: "Package",
    description: "Paket pihak ketiga pilihan.",
  },
  {
    slug: "laravolt",
    name: "Laravolt",
    description: "Platform admin Laravel buatan Indonesia.",
  },
  {
    slug: "review",
    name: "Review",
    description: "Ulasan buku, ebook, dan sumber belajar.",
  },
  {
    slug: "komunitas",
    name: "Komunitas",
    description: "Kabar dan arah komunitas Laravel Indonesia.",
  },
  {
    slug: "sponsor",
    name: "Sponsor",
    description: "Konten bersponsor dari mitra kami.",
  },
];
