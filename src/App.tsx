import { Routes, Route } from "react-router-dom";
// Importación correcta:
import NavBar from "./components/navbar/NavBar";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Recover from "./components/Auth/Recover";
import Catalog from "./components/Catalog";
import Profile from "./components/Profile";
import Playlists from "./components/Playlists";
import Player from "./components/Player";
import Karaoke from "./components/Karaoke";
import MiniEmisora from "./components/MiniEmisora";

export default function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="container">
        <Routes>
          {/* 👇 ahora la raíz muestra el catálogo */}
          <Route path="/" element={<Catalog />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/recover" element={<Recover />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="/player" element={<Player />} />
          <Route path="/karaoke" element={<Karaoke />} />
          <Route path="/emisora" element={<MiniEmisora />} />
        </Routes>
      </main>
    </div>
  );
}
