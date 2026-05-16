import Link from "next/link";
import AddButton from "@/components/AddButton";

// Mengambil data trending mingguan dari TMDB API
async function getWeeklyTrending() {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;

  // Endpoint /trending/movie/week untuk mendapatkan data mingguan
  const res = await fetch(
    `${baseUrl}/trending/movie/week?api_key=${apiKey}&language=en-US`,
    {
      next: { revalidate: 3600 },
    },
  );

  if (!res.ok) {
    throw new Error("Gagal mengambil data film trending");
  }

  return res.json();
}

export default async function Trending() {
  const data = await getWeeklyTrending();
  const movies = data.results;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-rose-500 selection:text-white pb-20">
      {/* Navbar Transparan */}
      <nav className="w-full py-6 px-8 flex items-center justify-between fixed top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <h1 className="text-2xl font-semibold tracking-tight text-rose-500">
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

      {/* Header Halaman yang Elegan */}
      <section className="pt-32 px-8 max-w-7xl mx-auto mb-10">
        <h2 className="text-4xl font-light tracking-wide text-zinc-100">
          Top <span className="font-semibold text-rose-500">Trending</span>{" "}
          Minggu Ini
        </h2>
        <p className="text-zinc-400 mt-2 text-lg">
          Jelajahi film-film paling populer dan banyak ditonton di seluruh dunia
          saat ini.
        </p>
      </section>

      {/* Grid Poster Film dengan Tombol Tambah */}
      <section className="px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map((movie: any) => (
            <div
              key={movie.id}
              className="group relative flex flex-col gap-3 cursor-pointer"
            >
              {/* Tombol Tambah (bisa langsung digunakan di halaman ini) */}
              <AddButton movie={movie} />

              <div className="overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800/50 transition-all duration-300 group-hover:border-zinc-500 group-hover:shadow-xl group-hover:scale-[1.03] aspect-2/3">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3
                  className="font-medium text-sm text-zinc-200 truncate"
                  title={movie.title}
                >
                  {movie.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-rose-500 font-semibold bg-rose-500/10 px-2 py-0.5 rounded-md">
                    ★ {movie.vote_average?.toFixed(1)}
                  </span>
                  <span className="text-xs text-zinc-500">
                    {movie.release_date?.split("-")[0]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
