import React, { useEffect, useRef, useState } from "react";
import styles from "./Karaoke.module.css";

// Definir interfaz para las canciones
interface KaraokeSong {
  id: string;
  title: string;
  artist: string;
  lyrics: string[];
  duration: number;
}

// Lista de canciones disponibles
const karaokeSongs: KaraokeSong[] = [
  {
    id: "1",
    title: "Canción Demo",
    artist: "Artista Principal",
    lyrics: [
      "This is the first line of the song",
      "Here comes the chorus, sing along",
      "Gently now the verse arrives",
      "Feel the rhythm, feel alive",
      "End the chorus, repeat the line"
    ],
    duration: 120
  },
  {
    id: "2",
    title: "Bohemian Rhapsody",
    artist: "Queen",
    lyrics: [
      "Is this the real life?",
      "Is this just fantasy?",
      "Caught in a landslide",
      "No escape from reality",
      "Open your eyes, look up to the skies and see"
    ],
    duration: 354
  },
  {
    id: "3",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    lyrics: [
      "She's got a smile that it seems to me",
      "Reminds me of childhood memories",
      "Where everything was as fresh as the bright blue sky",
      "Now and then when I see her face",
      "She takes me away to that special place"
    ],
    duration: 356
  },
  {
    id: "4",
    title: "Livin' on a Prayer",
    artist: "Bon Jovi",
    lyrics: [
      "Once upon a time, not so long ago",
      "Tommy used to work on the docks",
      "Union's been on strike, he's down on his luck",
      "It's tough, so tough",
      "Gina works the diner all day"
    ],
    duration: 251
  },
  {
    id: "5",
    title: "Don't Stop Believin'",
    artist: "Journey",
    lyrics: [
      "Just a small town girl",
      "Livin' in a lonely world",
      "She took the midnight train goin' anywhere",
      "Just a city boy",
      "Born and raised in South Detroit"
    ],
    duration: 248
  }
];

export default function Karaoke() {
  const [selectedSong, setSelectedSong] = useState<KaraokeSong>(karaokeSongs[0]);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackType, setTrackType] = useState("Voz");
  const [volume, setVolume] = useState(80);
  const [showSongList, setShowSongList] = useState(false);
  const timer = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Reset lyrics cuando cambia la canción
  useEffect(() => {
    setIndex(0);
    if (isPlaying) {
      setIsPlaying(false);
    }
  }, [selectedSong]);

  // Efecto para la animación del karaoke
  useEffect(() => {
    if (isPlaying) {
      timer.current = window.setInterval(() => {
        setIndex(i => {
          if (i + 1 >= selectedSong.lyrics.length) {
            setIsPlaying(false);
            return 0;
          }
          return i + 1;
        });
      }, 2000);
    } else if (timer.current) {
      window.clearInterval(timer.current);
    }

    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [isPlaying, selectedSong.lyrics.length]);

  // Efecto para la visualización de onda de sonido
  useEffect(() => {
    if (!canvasRef.current || !isPlaying) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const width = canvas.width;
    const height = canvas.height;
    let animationFrameId: number;
    
    const drawWaveform = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Fondo con gradiente
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, 'rgba(103, 58, 183, 0.2)');
      gradient.addColorStop(0.5, 'rgba(156, 39, 176, 0.4)');
      gradient.addColorStop(1, 'rgba(103, 58, 183, 0.2)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      
      // Dibujar línea central
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.stroke();
      
      // Dibujar forma de onda
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      
      for (let x = 0; x < width; x++) {
        // Simular datos de forma de onda con función senoidal
        const y = (Math.sin((x / width) * 4 * Math.PI + Date.now() / 200) * 
                 Math.sin((x / width) * Math.PI) * 
                 (height / 3) * (volume / 100)) + (height / 2);
        ctx.lineTo(x, y);
      }
      
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Rellenar la forma de onda
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      
      const fillGradient = ctx.createLinearGradient(0, 0, 0, height);
      fillGradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
      fillGradient.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
      
      ctx.fillStyle = fillGradient;
      ctx.fill();
      
      animationFrameId = requestAnimationFrame(drawWaveform);
    };
    
    drawWaveform();
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, volume]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTrackType(e.target.value);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseInt(e.target.value));
  };

  const handleSongSelect = (song: KaraokeSong) => {
    setSelectedSong(song);
    setShowSongList(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerCard}>
        <h2>Karaoke Experience</h2>
        <p>Canta al ritmo de la música con nuestra herramienta de karaoke</p>
        
        {/* Selector de canciones */}
        <div className={styles.songSelector}>
          <button 
            className={styles.selectSongButton}
            onClick={() => setShowSongList(!showSongList)}
          >
            <span className={styles.buttonIcon}>🎵</span>
            Seleccionar Canción: {selectedSong.title}
            <span className={styles.dropdownIcon}>▼</span>
          </button>
          
          {showSongList && (
            <div className={styles.songList}>
              {karaokeSongs.map(song => (
                <div 
                  key={song.id}
                  className={`${styles.songItem} ${selectedSong.id === song.id ? styles.selected : ''}`}
                  onClick={() => handleSongSelect(song)}
                >
                  <div className={styles.songInfo}>
                    <div className={styles.songTitle}>{song.title}</div>
                    <div className={styles.songArtist}>{song.artist}</div>
                  </div>
                  <div className={styles.songDuration}>
                    {formatTime(song.duration)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.karaokeContainer}>
        <div className={styles.lyricsPanel}>
          <div className={styles.lyricsContainer}>
            {selectedSong.lyrics.map((line, i) => (
              <div 
                key={i} 
                className={`${styles.lyricLine} ${i === index ? styles.active : ''} ${i < index ? styles.past : ''}`}
              >
                {line}
              </div>
            ))}
          </div>
          
          <div className={styles.visualization}>
            <canvas 
              ref={canvasRef} 
              width={600} 
              height={100}
              className={styles.waveform}
            ></canvas>
          </div>
        </div>
        
        <div className={styles.controlsPanel}>
          <div className={styles.controlCard}>
            <h3>Controles</h3>
            
            <div className={styles.controlGroup}>
              <label>Tipo de pista:</label>
              <select 
                value={trackType} 
                onChange={handleTypeChange}
                className={styles.typeSelect}
              >
                <option>Voz</option>
                <option>Instrumento (Guitarra)</option>
                <option>Instrumento (Batería)</option>
                <option>Coros</option>
              </select>
            </div>
            
            <div className={styles.controlGroup}>
              <label>Volumen: {volume}%</label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={volume} 
                onChange={handleVolumeChange}
                className={styles.volumeSlider}
              />
            </div>
            
            <div className={styles.controlGroup}>
              <button 
                onClick={togglePlay} 
                className={`${styles.playButton} ${isPlaying ? styles.playing : ''}`}
              >
                <span className={styles.buttonIcon}>
                  {isPlaying ? '❚❚' : '▶'}
                </span>
                {isPlaying ? 'Pausar' : 'Iniciar'}
              </button>
            </div>
            
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Línea actual:</span>
                <span className={styles.statValue}>{index + 1}/{selectedSong.lyrics.length}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Tipo:</span>
                <span className={styles.statValue}>{trackType}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Duración:</span>
                <span className={styles.statValue}>{formatTime(selectedSong.duration)}</span>
              </div>
            </div>
          </div>
          
          <div className={styles.trackInfo}>
            <h4>Pista seleccionada</h4>
            <div className={styles.trackVisual}>
              <div className={styles.cd}>
                <div className={styles.cdHole}></div>
                <div className={styles.cdReflection}></div>
              </div>
              <div className={styles.trackDetails}>
                <div className={styles.trackName}>{selectedSong.title}</div>
                <div className={styles.trackArtist}>{selectedSong.artist}</div>
                <div className={styles.trackDuration}>{formatTime(selectedSong.duration)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}