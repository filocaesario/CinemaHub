import Link from "next/link";

// Fungsi untuk menarik data dari Backend Python
async function getMyList() {
  try {
    // Memanggil API Python kita di port 8000
    // Menggunakan 'no-store' agar Next.js selalu mengambil data terbaru (tidak di-cache)
    const res = await fetch("http://127.0.0.1:8000/api/watchlist", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Gagal mengambil data dari Python");
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function MyList() {
  const movies = await getMyList();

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

      {/* Konten Daftar Tontonan */}
      <section className="pt-32 px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-light tracking-wide text-zinc-100 mb-8">
          Daftar{" "}
          <span className="font-semibold text-rose-500">Tontonan Saya</span>
        </h2>

        {/* Jika daftar kosong, tampilkan pesan elegan */}
        {movies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 border border-zinc-800/50 rounded-2xl bg-zinc-900/50">
            <p className="text-zinc-400 text-lg">
              Daftar tontonanmu masih kosong.
            </p>
            <Link
              href="/"
              className="mt-4 text-rose-500 hover:text-rose-400 transition-colors font-medium"
            >
              &larr; Cari film untuk ditambahkan
            </Link>
          </div>
        ) : (
          /* Grid Poster Film dari Database Python */
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie: any) => (
              <div
                key={movie.id}
                className="group relative flex flex-col gap-3 cursor-pointer"
              >
                <div className="overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800/50 transition-all duration-300 group-hover:border-zinc-500 group-hover:shadow-xl group-hover:scale-[1.03] aspect-[2/3]">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3
                  className="font-medium text-sm text-zinc-200 truncate"
                  title={movie.title}
                >
                  {movie.title}
                </h3>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
