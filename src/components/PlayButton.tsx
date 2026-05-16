"use client";

import { useState, useEffect } from "react";

export default function PlayButton({ movieId }: { movieId: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // PERBAIKAN 1: Mereset state trailer jika tombol menerima ID film yang baru
  useEffect(() => {
    setTrailerKey(null);
  }, [movieId]);

  const handlePlay = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Mencegah klik bertabrakan jika tombol ditaruh di dalam poster

    // Jika trailer sudah ada di memori untuk film INI, langsung buka
    if (trailerKey) {
      setIsOpen(true);
      return;
    }

    setLoading(true);
    try {
      const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
      
      // PERBAIKAN 2: Menambahkan trik "timestamp" di akhir URL agar browser tidak menggunakan cache lama
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${apiKey}&_t=${Date.now()}`
      );
      const data = await res.json();
      
      // Mencari video berjenis Trailer dari YouTube
      const trailer = data.results?.find((vid: any) => vid.type === "Trailer" && vid.site === "YouTube");

      if (trailer) {
        setTrailerKey(trailer.key);
        setIsOpen(true);
      } else {
        alert("Maaf, trailer resmi belum tersedia untuk film ini.");
      }
    } catch (error) {
      alert("Gagal memuat trailer.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false);
  };

  return (
    <>
      <button 
        onClick={handlePlay}
        disabled={loading}
        className="bg-white text-zinc-950 px-8 py-3 rounded-md font-semibold flex items-center gap-2 hover:bg-zinc-200 transition-colors shadow-lg"
      >
        <span className="text-xl">{loading ? "⏳" : "▶"}</span> 
        {loading ? "Memuat..." : "Putar Trailer"}
      </button>

      {/* Modal Video yang Elegan */}
      {isOpen && trailerKey && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/90 backdrop-blur-md transition-all duration-500">
          <div className="relative w-full max-w-5xl mx-4 aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-zinc-800/50">
            
            {/* Tombol Tutup */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 text-zinc-300 hover:text-white z-10 bg-zinc-900/60 w-10 h-10 rounded-full flex items-center justify-center transition-colors border border-zinc-700/50 backdrop-blur-md"
            >
              ✕
            </button>
            
            {/* PERBAIKAN 3: Menambahkan atribut 'key' agar iframe YouTube di-render ulang secara paksa */}
            <iframe 
              key={trailerKey}
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0&modestbranding=1`} 
              className="w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}