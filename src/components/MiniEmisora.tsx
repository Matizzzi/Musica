import React, { useState, useEffect } from "react";
import styles from "./MiniEmisora.module.css";

export default function MiniEmisora() {
  const [mode, setMode] = useState<"server" | "local">("server");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [frequency, setFrequency] = useState(98.7);
  const [listeners, setListeners] = useState(0);  // 👈 ahora sí usamos este estado

  // Calcular posición de la aguja basada en frecuencia
  const calculateNeedlePosition = (freq: number) => {
    const minFreq = 88.0;
    const maxFreq = 108.0;
    const percentage = ((freq - minFreq) / (maxFreq - minFreq)) * 100;
    return Math.max(0, Math.min(100, percentage));
  };

  // Simular oyentes conectados según modo
  useEffect(() => {
    if (mode === "server") {
      const interval = setInterval(() => {
        setListeners(prev =>
          Math.max(0, prev + (Math.random() > 0.5 ? 1 : -1))
        );
      }, 3000);
      return () => clearInterval(interval);
    } else {
      // modo local: dejamos un valor fijo para que se note el cambio
      setListeners(2);
    }
  }, [mode]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseInt(e.target.value));
  };

  const handleFrequencyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFrequency(parseFloat(e.target.value));
  };

  const formatFrequency = (freq: number) => {
    return freq.toFixed(1);
  };

  // Estilo inline para la aguja con posición calculada
  const needleStyle = {
    left: `${calculateNeedlePosition(frequency)}%`
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerCard}>
        <h2>MiniEmisora Radio</h2>
        <p>Conecta y comparte música con tu comunidad</p>
      </div>

      {/* Selector de modo */}
      <div className={styles.modeSelector}>
        <button
          onClick={() => setMode("server")}
          className={`${styles.modeButton} ${
            mode === "server" ? styles.active : ""
          }`}
        >
          <span className={styles.modeIcon}>📡</span>
          <span className={styles.modeText}>Servidor EchoVibe</span>
        </button>
        <button
          onClick={() => setMode("local")}
          className={`${styles.modeButton} ${
            mode === "local" ? styles.active : ""
          }`}
        >
          <span className={styles.modeIcon}>📶</span>
          <span className={styles.modeText}>Mini-emisora local</span>
        </button>
      </div>

      <div className={styles.radioContainer}>
        <div className={styles.radioDisplay}>
          <div className={styles.radioVisualization}>
            <div className={styles.radioDial}>
              <div className={styles.dialNumbers}>
                <span>88.0</span>
                <span>92.0</span>
                <span>96.0</span>
                <span>100.0</span>
                <span>104.0</span>
                <span>108.0</span>
              </div>
              {/* Aguja */}
              <div className={styles.dialNeedle} style={needleStyle}></div>
              <div className={styles.frequencyDisplay}>
                {formatFrequency(frequency)} FM
              </div>
            </div>

            <div className={styles.volumeMeter}>
              <div className={styles.meterBars}>
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className={`${styles.meterBar} ${
                      i < Math.floor(volume / 8.4) ? styles.active : ""
                    }`}
                  ></div>
                ))}
              </div>
              <div className={styles.volumeLabel}>Volumen</div>
            </div>
          </div>

          <div className={styles.radioControls}>
            <div className={styles.frequencyControl}>
              <label>Sintonizar frecuencia:</label>
              <input
                type="range"
                min="88.0"
                max="108.0"
                step="0.1"
                value={frequency}
                onChange={handleFrequencyChange}
                className={styles.frequencySlider}
              />
              <div className={styles.frequencyValue}>
                {formatFrequency(frequency)} FM
              </div>
            </div>

            <div className={styles.volumeControl}>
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

            <button
              onClick={togglePlay}
              className={`${styles.playButton} ${
                isPlaying ? styles.playing : ""
              }`}
            >
              <span className={styles.buttonIcon}>
                {isPlaying ? "⏸️" : "▶️"}
              </span>
              {isPlaying
                ? mode === "local"
                  ? "Detener emisión local"
                  : "Detener transmisión"
                : mode === "local"
                ? "Transmitir en local"
                : "Transmitir"}
            </button>
          </div>
        </div>

        {/* Panel de información a la derecha */}
        <div className={styles.radioInfo}>
          <h3>Estado de la emisora</h3>
          <p>
            <strong>Modo actual:</strong>{" "}
            {mode === "server" ? "Servidor EchoVibe" : "Mini-emisora local"}
          </p>
          <p>
            <strong>Oyentes conectados:</strong> {listeners}
          </p>
          <p>
            {mode === "server"
              ? "Estás transmitiendo desde el servidor principal de EchoVibe."
              : "Modo local activo: solo tus dispositivos conectados en la misma red podrán escuchar."}
          </p>
        </div>
      </div>

      {/* Aquí puedes seguir con la sección nowPlaying si la tienes */}
    </div>
  );
}
