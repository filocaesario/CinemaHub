"use client";

import { useState } from "react";

export default function AddButton({ movie }: { movie: any }) {
  const [loading, setLoading] = useState(false);

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault(); // Mencegah pindah halaman saat tombol diklik
    setLoading(true);

    try {
      // Mengirim data ke backend Python
      const res = await fetch("http://127.0.0.1:8000/api/watchlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
        }),
      });

      if (res.ok) {
        alert(`Berhasil: ${movie.title} ditambahkan ke My List!`);
      } else {
        const errorData = await res.json();
        alert(`Info: ${errorData.detail}`); // Memunculkan pesan jika film sudah ada
      }
    } catch (error) {
      alert("Gagal terhubung ke server Python.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAdd}
      disabled={loading}
      className="absolute top-3 right-3 bg-zinc-950/60 backdrop-blur-md text-zinc-100 w-8 h-8 flex items-center justify-center rounded-full border border-zinc-700/50 hover:bg-rose-500 hover:border-rose-500 hover:text-white transition-all duration-300 z-10 shadow-lg"
      title="Tambah ke My List"
    >
      {loading ? (
        <span className="animate-spin text-sm">↻</span>
      ) : (
        <span className="text-xl leading-none -mt-0.5">+</span>
      )}
    </button>
  );
}