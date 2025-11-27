import React, { useRef, useState, useEffect } from "react";
import styles from "./Player.module.css";

export default function Player() {
  const [src] = useState<string>("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    
    const onTimeUpdate = () => setProgress(a.currentTime);
    const onEnded = () => setPlaying(false);
    
    a.addEventListener("timeupdate", onTimeUpdate);
    a.addEventListener("ended", onEnded);
    
    return () => {
      a.removeEventListener("timeupdate", onTimeUpdate);
      a.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        audioRef.current.play();
        setPlaying(true);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = (progress % 30) / 30 * 100;

  return (
    <>
      <div className={styles.spacer}></div>
      
      <div className={styles.container}>
        <div className={styles.mainPlayer}>
          <h2>Reproductor EchoVibe</h2>
          <p className={styles.meta}>
            {src ? "Reproduciendo canción seleccionada" : "Selecciona una canción del catálogo para reproducir"}
          </p>
          
          <div className={styles.controls}>
            <button 
              onClick={togglePlay} 
              className={styles.playButton}
            >
              <span>{playing ? "⏸️" : "▶️"}</span>
              {playing ? "Pausar" : "Reproducir"}
            </button>
            
            <div className={styles.progressContainer}>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill} 
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className={styles.timeInfo}>
                <span>{formatTime(progress)}</span>
                <span>0:30</span>
              </div>
            </div>
            
            <div className={styles.volumeControl}>
              <label className={styles.volumeLabel}>Volumen</label>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01" 
                value={volume}
                onChange={handleVolumeChange}
                className={styles.volumeSlider}
              />
            </div>
          </div>
        </div>
      </div>

      <audio ref={audioRef} src={src} />
      
      {/* Fixed Player Bar */}
      <div className={`${styles.playerBar} ${playing ? styles.playing : ''}`}>
        <div className={styles.playerContent}>
          <div className={styles.trackInfo}>
            <div className={styles.trackVisual}>
              🎵
            </div>
            <div className={styles.trackText}>
              <div className={styles.trackTitle}>Summer Drive</div>
              <div className={styles.trackArtist}>Neon Tide</div>
            </div>
          </div>
          
          <div className={styles.playerControls}>
            <button className={styles.controlButton} title="Anterior">
              ⏮
            </button>
            <button 
              className={`${styles.controlButton} ${styles.playPauseButton}`}
              onClick={togglePlay}
              title={playing ? "Pausar" : "Reproducir"}
            >
              {playing ? "⏸" : "▶"}
            </button>
            <button className={styles.controlButton} title="Siguiente">
              ⏭
            </button>
          </div>
        </div>
      </div>
    </>
  );
}