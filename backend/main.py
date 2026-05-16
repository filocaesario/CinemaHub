from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Mengizinkan Next.js (port 3000) untuk berkomunikasi dengan Python (port 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Struktur data untuk menyimpan film ke "My List"
class MovieItem(BaseModel):
    id: int
    title: str
    poster_path: str

# Database sementara (disimpan di memori)
my_list_db = []

@app.get("/")
def read_root():
    return {"message": "Server Python berjalan dengan baik!"}

# Endpoint untuk melihat daftar tontonan
@app.get("/api/watchlist", response_model=List[MovieItem])
def get_watchlist():
    return my_list_db

# Endpoint untuk menambahkan film ke daftar tontonan
@app.post("/api/watchlist")
def add_to_watchlist(movie: MovieItem):
    # Cek apakah film sudah ada di list
    for item in my_list_db:
        if item.id == movie.id:
            raise HTTPException(status_code=400, detail="Film sudah ada di My List")
    
    my_list_db.append(movie)
    return {"message": f"Berhasil menambahkan {movie.title} ke My List"}

# Endpoint untuk menghapus film dari daftar tontonan
@app.delete("/api/watchlist/{movie_id}")
def remove_from_watchlist(movie_id: int):
    global my_list_db
    my_list_db = [movie for movie in my_list_db if movie.id != movie_id]
    return {"message": "Film berhasil dihapus dari My List"}