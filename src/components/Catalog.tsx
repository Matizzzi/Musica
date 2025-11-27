import React, { useMemo, useState } from "react";
import { mockCatalog } from "../data/mockCatalog";
import type { Song } from "../types";
import styles from "./Catalog.module.css";

export default function Catalog() {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("all");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const genres = useMemo(
    () => ["all", ...Array.from(new Set(mockCatalog.map((s) => s.genre)))],
    []
  );

  const results = useMemo(() => {
    if (!mockCatalog || mockCatalog.length === 0) {
      return [];
    }

    return mockCatalog.filter((s) => {
      const matchesGenre = genre === "all" || s.genre === genre;
      const matchesSearch =
        q.trim() === "" ||
        s.title.toLowerCase().includes(q.toLowerCase()) ||
        s.artist.toLowerCase().includes(q.toLowerCase());

      return matchesGenre && matchesSearch;
    });
  }, [q, genre]);

  const handlePlay = (id: string) => {
    setPlayingId(id === playingId ? null : id);
  };

  const getGenreLabel = (g: string) =>
    g === "all" ? "Todos los géneros" : g.charAt(0).toUpperCase() + g.slice(1);

  return (
    <div className={styles.container}>
      <div className={styles.headerCard}>
        <div className={styles.headerTop}>
          <div>
            <h2>Explorar catálogo</h2>
            <p>Descubre nueva música que te encantará</p>
          </div>
          <div className={styles.stats}>
            <span>
              Mostrando <strong>{results.length}</strong> de{" "}
              <strong>{mockCatalog.length}</strong> canciones
            </span>
            {genre !== "all" && (
              <span className={styles.genreChip}>
                Género: {getGenreLabel(genre)}
              </span>
            )}
          </div>
        </div>

        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label htmlFor="search" className={styles.filterLabel}>
              Buscar canción o artista
            </label>
            <input
              id="search"
              placeholder="Escribe el nombre de una canción o artista..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="genre" className={styles.filterLabel}>
              Buscar por género
            </label>
            <div className={styles.genreSelectWrapper}>
              <select
                id="genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className={styles.genreSelect}
              >
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {getGenreLabel(g)}
                  </option>
                ))}
              </select>
            </div>
            <small className={styles.filterHint}>
              Elige un género para filtrar el catálogo
            </small>
          </div>
        </div>
      </div>

      <div className={styles.catalogGrid}>
        {results.map((s: Song) => (
          <div
            key={s.id}
            className={`${styles.songCard} ${
              playingId === s.id ? styles.playing : ""
            }`}
          >
            <div className={styles.albumArt}>
              <div className={styles.albumImage}>
                <div className={styles.vinyl}>
                  <div className={styles.vinylCenter}></div>
                </div>
              </div>
              <div className={styles.playOverlay}>
                <button
                  className={styles.playBtn}
                  onClick={() => handlePlay(s.id)}
                >
                  {playingId === s.id ? (
                    <span className={styles.pauseIcon}>❚❚</span>
                  ) : (
                    <span className={styles.playIcon}>▶</span>
                  )}
                </button>
              </div>
            </div>

            <div className={styles.songInfo}>
              <div className={styles.songTitle}>{s.title}</div>
              <div className={styles.songArtist}>{s.artist}</div>
              <div className={styles.songMeta}>
                <span className={styles.genreTag}>{getGenreLabel(s.genre)}</span>
                <span className={styles.songYear}>{s.year}</span>
              </div>
            </div>

            <div className={styles.songActions}>
              <button className={styles.addBtn}>
                <span className={styles.plusIcon}>+</span>
                Agregar
              </button>
            </div>
          </div>
        ))}
      </div>

      {results.length === 0 && (
        <div className={styles.noResults}>
          <h3>No se encontraron canciones</h3>
          <p>Intenta con otros términos de búsqueda o selecciona otro género</p>
          <div className={styles.suggestions}>
            <button
              onClick={() => {
                setQ("");
                setGenre("all");
              }}
            >
              Mostrar todas las canciones
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
