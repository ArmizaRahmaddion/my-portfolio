# Portofolio Armiza Rahmaddion

Vite, React, TypeScript, three.js, GSAP + ScrollTrigger, Lenis, Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di folder dist/
npm run preview  # coba hasil build
```

## Mengubah isi

| Yang diubah | Lokasi |
| --- | --- |
| Semua teks (Indonesia dan Inggris), proyek, pengalaman, kontak | `src/content.ts` |
| Foto dan tangkapan layar | `public/img/` |
| CV yang diunduh pengunjung | `public/cv/` |
| Warna dan huruf | `@theme` di `src/index.css` |
| Animasi kertas 3D | `src/three/paperScene.ts` |
| Urutan cerita saat scroll di hero | `src/components/Hero.tsx` |

Animasi otomatis dimatikan untuk pengunjung yang mengaktifkan "kurangi gerakan" di perangkatnya.

## Deploy

Vercel atau Netlify: build command `npm run build`, output `dist`. Path aset relatif, jadi GitHub Pages juga bisa.
