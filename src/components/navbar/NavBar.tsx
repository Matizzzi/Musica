import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./NavBar.module.css";

interface CurrentUser {
  id: number;
  username: string;
  email: string;
  date_joined?: string;
  last_login?: string | null;
}

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // 👇 Cada vez que cambia la ruta, volvemos a leer el usuario del localStorage
  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setCurrentUser(parsed);
      } catch {
        setCurrentUser(null);
      }
    } else {
      setCurrentUser(null);
    }
  }, [location]); // <--- se ejecuta al cambiar de página

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setCurrentUser(null);
    navigate("/login");
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <div className={styles.logoSection}>
          <div className={styles.logo3d}>
            <span className={styles.logoText}>EchoVibe</span>
            <div className={styles.logoReflection}></div>
          </div>
        </div>

        <button
          className={`${styles.mobileMenuToggle} ${
            isMenuOpen ? styles.active : ""
          }`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          className={`${styles.navMenu} ${
            isMenuOpen ? styles.active : ""
          }`}
        >
          <NavLink
            to="/catalog"
            className={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            <div className={styles.linkContent}>
              <div className={styles.linkIcon}>🎵</div>
              <span>Catálogo</span>
            </div>
            <div className={styles.linkHoverEffect}></div>
          </NavLink>

          <NavLink
            to="/playlists"
            className={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            <div className={styles.linkContent}>
              <div className={styles.linkIcon}>📋</div>
              <span>Playlists</span>
            </div>
            <div className={styles.linkHoverEffect}></div>
          </NavLink>

          <NavLink
            to="/karaoke"
            className={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            <div className={styles.linkContent}>
              <div className={styles.linkIcon}>🎤</div>
              <span>Karaoke</span>
            </div>
            <div className={styles.linkHoverEffect}></div>
          </NavLink>

          <NavLink
            to="/emisora"
            className={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            <div className={styles.linkContent}>
              <div className={styles.linkIcon}>📻</div>
              <span>Emisora</span>
            </div>
            <div className={styles.linkHoverEffect}></div>
          </NavLink>

          <NavLink
            to="/profile"
            className={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            <div className={styles.linkContent}>
              <div className={styles.linkIcon}>👤</div>
              <span>Perfil</span>
            </div>
            <div className={styles.linkHoverEffect}></div>
          </NavLink>

          <NavLink
            to="/player"
            className={styles.navLink}
            onClick={() => setIsMenuOpen(false)}
          >
            <div className={styles.linkContent}>
              <div className={styles.linkIcon}>▶️</div>
              <span>Reproductor</span>
            </div>
            <div className={styles.linkHoverEffect}></div>
          </NavLink>
        </nav>

        <div className={styles.navActions}>
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Buscar..."
              className={styles.searchInput}
            />
            <button className={styles.searchBtn}>🔍</button>
          </div>

          {currentUser ? (
            <div className={styles.userSection}>
              <span className={styles.welcomeText}>
                Bienvenido, <strong>{currentUser.username}</strong>
              </span>
              <button
                className={styles.logoutBtn}
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <NavLink to="/login" className={styles.loginBtn}>
              <span>Iniciar Sesión</span>
              <div className={styles.btnHoverEffect}></div>
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}
