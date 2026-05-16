"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AddButton from '@/components/AddButton';

// Daftar Genre statis dari TMDB untuk dropdown
const GENRES = [
  { id: '', name: 'Semua Genre' },
  { id: '28', name: 'Action' },
  { id: '35', name: 'Comedy' },
  { id: '18', name: 'Drama' },
  { id: '27', name: 'Horror' },
  { id: '10749', name: 'Romance' },
  { id: '878', name: 'Sci-Fi' },
  { id: '53', name: 'Thriller' },
];

// Generate daftar tahun dari sekarang mundur ke 2000
const currentYear = new Date().getFullYear();
const YEARS = ['Semua Tahun', ...Array.from({ length: 25 }, (_, i) => (currentYear - i).toString())];

export default function Explore() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('Semua Tahun');
  const [sortBy, setSortBy] = useState('popularity.desc');

  // Fungsi untuk menarik data berdasarkan filter
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
      const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
      
      let url = '';

      // Jika ada teks pencarian, gunakan endpoint /search
      if (searchQuery.trim() !== '') {
        url = `${baseUrl}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(searchQuery)}&language=en-US&page=1`;
      } 
      // Jika tidak ada teks pencarian, gunakan endpoint /discover untuk filter (Letterboxd style)
      else {
        url = `${baseUrl}/discover/movie?api_key=${apiKey}&language=en-US&sort_by=${sortBy}&page=1`;
        
        if (selectedGenre) url += `&with_genres=${selectedGenre}`;
        if (selectedYear !== 'Semua Tahun') url += `&primary_release_year=${selectedYear}`;
      }

      try {
        const res = await fetch(url);
        const data = await res.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };

    // Memberi sedikit jeda (debounce) agar tidak nge-fetch setiap satu huruf diketik
    const timeoutId = setTimeout(() => {
      fetchMovies();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, selectedGenre, selectedYear, sortBy]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-rose-500 selection:text-white pb-20">
      
      {/* Navbar Minimalis */}
      <nav className="w-full py-6 px-8 flex items-center justify-between fixed top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <h1 className="text-2xl font-semibold tracking-tight text-rose-500">
          Cinematic<span className="text-zinc-50">Hub</span>
        </h1>
        <ul className="flex gap-6 text-sm font-medium text-zinc-300">
          <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
          <li><Link href="/trending" className="hover:text-white transition-colors">Trending</Link></li>
          <li><Link href="/explore" className="text-white font-semibold">Explore</Link></li>
          <li><Link href="/my-list" className="hover:text-white transition-colors">My List</Link></li>
        </ul>
      </nav>

      <section className="pt-32 px-8 max-w-7xl mx-auto">
        {/* Panel Filter ala Letterboxd (Elegan & Bersih) */}
        <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 mb-10 backdrop-blur-sm shadow-xl flex flex-col md:flex-row gap-4 items-center">
          
          {/* Input Pencarian Text */}
          <div className="w-full md:flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">🔍</span>
            <input 
              type="text" 
              placeholder="Cari judul film..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700/50 text-zinc-100 text-sm rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all placeholder:text-zinc-600"
            />
          </div>

          {/* Dropdown Genre */}
          <select 
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            disabled={searchQuery.length > 0} // Matikan filter jika sedang mencari judul
            className="w-full md:w-auto bg-zinc-950 border border-zinc-700/50 text-zinc-300 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-zinc-500 disabled:opacity-50 cursor-pointer"
          >
            {GENRES.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>

          {/* Dropdown Tahun */}
          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            disabled={searchQuery.length > 0}
            className="w-full md:w-auto bg-zinc-950 border border-zinc-700/50 text-zinc-300 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-zinc-500 disabled:opacity-50 cursor-pointer"
          >
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>

          {/* Dropdown Urutkan */}
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            disabled={searchQuery.length > 0}
            className="w-full md:w-auto bg-zinc-950 border border-zinc-700/50 text-zinc-300 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-zinc-500 disabled:opacity-50 cursor-pointer"
          >
            <option value="popularity.desc">Paling Populer</option>
            <option value="vote_average.desc">Rating Tertinggi</option>
            <option value="primary_release_date.desc">Terbaru</option>
          </select>

        </div>

        {/* Hasil Pencarian / Filter */}
        {loading ? (
          <div className="flex justify-center py-20">
            <span className="text-rose-500 animate-pulse text-lg tracking-widest font-medium">MEMUAT...</span>
          </div>
        ) : movies.length === 0 ? (
          <div className="text-center py-20 text-zinc-500">
            Tidak ada film yang sesuai dengan filtermu.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie: any) => (
              <div key={movie.id} className="group relative flex flex-col gap-3 cursor-pointer">
                
                {/* Tombol Tambah ke My List Tetap Tersedia! */}
                <AddButton movie={movie} />

                <div className="overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800/50 transition-all duration-300 group-hover:border-zinc-500 group-hover:shadow-xl group-hover:scale-[1.03] aspect-[2/3]">
                  {movie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-600 text-xs text-center p-4">
                      Poster Tidak Tersedia
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-medium text-sm text-zinc-200 truncate" title={movie.title}>
                    {movie.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-rose-500 font-semibold bg-rose-500/10 px-2 py-0.5 rounded-md">
                      ★ {movie.vote_average?.toFixed(1) || '0.0'}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {movie.release_date?.split('-')[0] || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}