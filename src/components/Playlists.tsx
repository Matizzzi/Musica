import React, { useState } from "react";
import { mockCatalog } from "../data/mockCatalog";
import styles from "./Playlist.module.css";

export default function Playlists() {
  const [playlists, setPlaylists] = useState<Array<{id:string, name:string, songs:string[]}>>([
    { id: "p1", name: "Favoritas", songs: ["s1", "s4"] }
  ]);
  const [name, setName] = useState("");
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);
  const [showAddSongs, setShowAddSongs] = useState(false);

  const createPlaylist = () => {
    if (!name.trim()) return;
    setPlaylists(prev => [...prev, { 
      id: Date.now().toString(), 
      name: name.trim(), 
      songs: [] 
    }]);
    setName("");
  };

  const deletePlaylist = (id: string) => {
    setPlaylists(prev => prev.filter(p => p.id !== id));
    if (selectedPlaylist === id) {
      setSelectedPlaylist(null);
      setShowAddSongs(false);
    }
  };

  const addSongToPlaylist = (songId: string) => {
    if (!selectedPlaylist) return;
    
    setPlaylists(prev => prev.map(playlist => {
      if (playlist.id === selectedPlaylist && !playlist.songs.includes(songId)) {
        return { ...playlist, songs: [...playlist.songs, songId] };
      }
      return playlist;
    }));
  };

  const removeSongFromPlaylist = (songId: string) => {
    if (!selectedPlaylist) return;
    
    setPlaylists(prev => prev.map(playlist => {
      if (playlist.id === selectedPlaylist) {
        return { ...playlist, songs: playlist.songs.filter(id => id !== songId) };
      }
      return playlist;
    }));
  };

  // Función para cerrar el modal
  const closeModal = () => {
    setShowAddSongs(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerCard}>
        <h2>Mis Playlists</h2>
        <p>Crea y gestiona tus listas de reproducción</p>
        <div className={styles.createSection}>
          <input 
            placeholder="Nombre de la nueva playlist" 
            value={name} 
            onChange={e => setName(e.target.value)}
            className={styles.nameInput}
            onKeyPress={e => e.key === 'Enter' && createPlaylist()}
          />
          <button 
            onClick={createPlaylist} 
            className={styles.createButton}
            disabled={!name.trim()}
          >
            <i className="fas fa-plus"></i> Crear
          </button>
        </div>
      </div>

      <div className={styles.playlistsGrid}>
        {playlists.map(pl => (
          <div 
            key={pl.id} 
            className={`${styles.playlistCard} ${selectedPlaylist === pl.id ? styles.selected : ''}`}
            onClick={() => setSelectedPlaylist(pl.id)}
          >
            <div className={styles.playlistHeader}>
              <div className={styles.playlistIcon}>
                <i className="fas fa-music"></i>
              </div>
              <h3 className={styles.playlistName}>{pl.name}</h3>
              <button 
                className={styles.deleteButton}
                onClick={(e) => {
                  e.stopPropagation();
                  deletePlaylist(pl.id);
                }}
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
            
            <div className={styles.songsCount}>
              {pl.songs.length} canción{pl.songs.length !== 1 ? 'es' : ''}
            </div>
            
            <div className={styles.songList}>
              {pl.songs.length === 0 ? (
                <div className={styles.emptyState}>Playlist vacía</div>
              ) : (
                pl.songs.map(sid => {
                  const song = mockCatalog.find(m => m.id === sid);
                  return song ? (
                    <div key={sid} className={styles.songItem}>
                      <div className={styles.songInfo}>
                        <div className={styles.songTitle}>{song.title}</div>
                        <div className={styles.songArtist}>{song.artist}</div>
                      </div>
                      <button 
                        className={styles.removeSongButton}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeSongFromPlaylist(sid);
                        }}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  ) : null;
                })
              )}
            </div>
            
            {selectedPlaylist === pl.id && (
              <div className={styles.playlistActions}>
                <button 
                  className={styles.addSongsButton}
                  onClick={() => setShowAddSongs(!showAddSongs)}
                >
                  <i className={`fas ${showAddSongs ? 'fa-minus' : 'fa-plus'}`}></i>
                  {showAddSongs ? 'Ocultar canciones' : 'Agregar canciones'}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {showAddSongs && selectedPlaylist && (
        <div className={styles.addSongsModal}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleSection}>
                <h3>Agregar canciones a {playlists.find(p => p.id === selectedPlaylist)?.name}</h3>
                <p className={styles.modalSubtitle}>Selecciona las canciones que quieres agregar</p>
              </div>
              <div className={styles.modalControls}>
                <button 
                  className={styles.backButton}
                  onClick={closeModal}
                >
                  <i className="fas fa-arrow-left"></i> Volver
                </button>
                <button 
                  className={styles.closeModal}
                  onClick={closeModal}
                  aria-label="Cerrar"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
            
            <div className={styles.songsGrid}>
              {mockCatalog.map(song => {
                const isInPlaylist = playlists
                  .find(p => p.id === selectedPlaylist)?.songs.includes(song.id);
                
                return (
                  <div key={song.id} className={styles.songCard}>
                    <div className={styles.songImage}>
                      <div className={styles.vinyl}></div>
                    </div>
                    <div className={styles.songDetails}>
                      <div className={styles.songTitle}>{song.title}</div>
                      <div className={styles.songArtist}>{song.artist}</div>
                      <div className={styles.songMeta}>{song.genre} • {song.year}</div>
                    </div>
                    <button 
                      className={`${styles.addButton} ${isInPlaylist ? styles.added : ''}`}
                      onClick={() => isInPlaylist ? removeSongFromPlaylist(song.id) : addSongToPlaylist(song.id)}
                      disabled={isInPlaylist}
                    >
                      {isInPlaylist ? (
                        <><i className="fas fa-check"></i> Agregada</>
                      ) : (
                        <><i className="fas fa-plus"></i> Agregar</>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* BOTÓN DE CERRAR EN LA PARTE INFERIOR */}
            <div className={styles.modalFooter}>
              <button 
                className={styles.finishButton}
                onClick={closeModal}
              >
                <i className="fas fa-check"></i> Finalizar
              </button>
              <button 
                className={styles.cancelButton}
                onClick={closeModal}
              >
                <i className="fas fa-times"></i> Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}