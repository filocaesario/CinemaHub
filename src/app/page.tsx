import Link from "next/link";
import AddButton from "@/components/AddButton";
import PlayButton from "@/components/PlayButton";

async function getTrendingMovies() {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;

  const res = await fetch(
    `${baseUrl}/trending/movie/day?api_key=${apiKey}&language=en-US`,
    {
      next: { revalidate: 3600 },
    },
  );

  if (!res.ok) {
    throw new Error("Gagal mengambil data film");
  }

  return res.json();
}

// Tambahkan "searchParams" untuk menangkap URL (contoh: /?hero=123)
export default async function Home({ searchParams }: any) {
  const data = await getTrendingMovies();
  const movies = data.results;

  // Membaca ID film dari URL
  const params = await searchParams;
  const heroId = params?.hero;

  // Jika poster diklik (ada heroId di URL), jadikan film itu sebagai Banner.
  // Jika URL kosong (baru buka web), gunakan film urutan pertama.
  const heroMovie = heroId
    ? movies.find((m: any) => m.id.toString() === heroId) || movies[0]
    : movies[0];

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-rose-500 selection:text-white pb-20">
      {/* Navbar Minimalis */}
      <nav className="w-full py-6 px-8 flex items-center justify-between fixed top-0 z-50 bg-gradient-to-b from-zinc-950/80 to-transparent">
        <h1 className="text-2xl font-semibold tracking-tight text-rose-500 drop-shadow-md">
          Cinematic<span className="text-zinc-50">Hub</span>
        </h1>
        <ul className="flex gap-6 text-sm font-medium text-zinc-300 drop-shadow-md">
          <li>
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/trending"
              className="hover:text-white transition-colors"
            >
              Trending
            </Link>
          </li>

          {/* Tambahkan baris ini */}
          <li>
            <Link
              href="/explore"
              className="hover:text-white transition-colors"
            >
              Explore
            </Link>
          </li>

          <li>
            <Link
              href="/my-list"
              className="hover:text-white transition-colors"
            >
              My List
            </Link>
          </li>
        </ul>
      </nav>

      {/* 1. HERO SECTION (Banner Dinamis) */}
      <section className="relative w-full h-[85vh] flex items-end pb-24 transition-all duration-700">
        <div className="absolute inset-0 w-full h-full">
          {/* Gambar menggunakan key agar animasinya termuat ulang saat film berganti */}
          <img
            key={heroMovie.id}
            src={`https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`}
            alt={heroMovie.title}
            className="w-full h-full object-cover animate-in fade-in duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
        </div>

        <div className="relative z-10 px-8 max-w-7xl mx-auto w-full flex flex-col gap-5">
          <h1 className="text-5xl md:text-7xl font-bold text-white max-w-3xl tracking-tight drop-shadow-xl">
            {heroMovie.title}
          </h1>
          <p className="max-w-xl text-zinc-300 text-lg leading-relaxed line-clamp-3 drop-shadow-md">
            {heroMovie.overview}
          </p>

          <div className="flex items-center gap-4 mt-2">
            {/* Tombol Play yang sudah terhubung dengan ID film yang aktif */}
            <PlayButton movieId={heroMovie.id} />

            <button className="bg-zinc-500/40 text-white px-8 py-3 rounded-md font-semibold hover:bg-zinc-500/60 transition-colors backdrop-blur-md shadow-lg border border-zinc-400/20">
              ⓘ Selengkapnya
            </button>
          </div>
        </div>
      </section>

      {/* 2. DAFTAR FILM TRENDING */}
      <section className="px-8 max-w-7xl mx-auto mt-[-40px] relative z-20">
        <h2 className="text-2xl font-medium tracking-wide text-zinc-100 mb-6">
          Sedang <span className="font-semibold text-rose-500">Trending</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map((movie: any) => (
            <div
              key={movie.id}
              className="group relative flex flex-col gap-3 cursor-pointer"
            >
              <AddButton movie={movie} />

              {/* BUNGKUS POSTER DENGAN LINK */}
              {/* Saat diklik, URL berubah jadi /?hero=ID dan otomatis scroll ke atas */}
              <Link
                href={`/?hero=${movie.id}`}
                scroll={true}
                className="overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800/50 transition-all duration-300 group-hover:border-zinc-500 group-hover:shadow-xl group-hover:scale-[1.03] aspect-[2/3]"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div>
                <h3
                  className="font-medium text-sm text-zinc-200 truncate"
                  title={movie.title}
                >
                  {movie.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
