import { useState } from "react";
import "./App.css";

export default function App() {
  const [busqueda, setBusqueda] = useState("");
  const [canciones, setCanciones] = useState([]);
  const [cargando, setCargando] = useState(false);

  const buscarMusica = async () => {
    if (!busqueda) return;
    setCargando(true);
    setCanciones([]);

    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(
          busqueda
        )}&entity=musicTrack&limit=10`
      );
      const data = await res.json();
      setCanciones(data.results || []);
    } catch (error) {
      console.error("Error buscando música:", error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="app">
      <h1>🎵 Buscador de Música</h1>

      <div className="buscador">
        <input
          type="text"
          placeholder="Escribe artista o canción..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && buscarMusica()}
        />
        <button onClick={buscarMusica}>Buscar</button>
      </div>

      {cargando && <p>Buscando canciones...</p>}

      <div className="canciones">
        {canciones.map((cancion) => (
          <div key={cancion.trackId} className="cancion">
            <img src={cancion.artworkUrl100} alt={cancion.trackName} />
            <div>
              <h3>{cancion.trackName}</h3>
              <p>{cancion.artistName}</p>
              <audio controls src={cancion.previewUrl}></audio>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


