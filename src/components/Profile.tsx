import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Profile.module.css";

interface ProfileData {
  name: string;
  avatar: string;
  bio: string;
  theme: string;
}

interface CurrentUser {
  id: number;
  username: string;
  email: string;
}

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData>({
    name: "Usuario Demo",
    avatar: "",
    bio: "",
    theme: "Ligera y fluida",
  });
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  // Cargar usuario y perfil desde localStorage
  useEffect(() => {
    const rawUser = localStorage.getItem("user");
    if (!rawUser) {
      // si no hay usuario, lo mandamos a login
      navigate("/login");
      return;
    }

    try {
      const user: CurrentUser = JSON.parse(rawUser);
      setCurrentUser(user);

      // clave para este usuario
      const profileKey = `profile_${user.id}`;
      const rawProfile = localStorage.getItem(profileKey);

      if (rawProfile) {
        const storedProfile: ProfileData = JSON.parse(rawProfile);
        setProfile(storedProfile);
      } else {
        // si no hay perfil, usamos el username como nombre por defecto
        setProfile((prev) => ({
          ...prev,
          name: user.username,
        }));
      }
    } catch {
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setSaving(true);

    const profileKey = `profile_${currentUser.id}`;
    localStorage.setItem(profileKey, JSON.stringify(profile));

    // opcional: actualizar también el nombre en el objeto "user"
    const rawUser = localStorage.getItem("user");
    if (rawUser) {
      try {
        const user = JSON.parse(rawUser);
        user.username = profile.name;
        localStorage.setItem("user", JSON.stringify(user));
      } catch {}
    }

    setTimeout(() => {
      setSaving(false);
      alert("Perfil guardado correctamente ✅");
    }, 400);
  };

  if (!currentUser) {
    return null; // mientras redirige a login
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Mi Perfil</h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Avatar Section */}
          <div className={styles.avatarSection}>
            <div className={styles.avatarPreview}>
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Avatar"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <span>👤</span>
              )}
            </div>
            <div className={styles.avatarInput}>
              <div className={styles.inputGroup}>
                <label htmlFor="avatar">Avatar URL (opcional)</label>
                <input
                  id="avatar"
                  name="avatar"
                  type="url"
                  value={profile.avatar}
                  onChange={handleChange}
                  placeholder="https://ejemplo.com/avatar.jpg"
                  className={styles.inputField}
                />
              </div>
            </div>
          </div>

          {/* Name Input */}
          <div className={styles.inputGroup}>
            <label htmlFor="name">Nombre de usuario</label>
            <input
              id="name"
              name="name"
              type="text"
              value={profile.name}
              onChange={handleChange}
              placeholder="Tu nombre de usuario"
              className={styles.inputField}
            />
          </div>

          {/* Theme Select */}
          <div className={styles.inputGroup}>
            <label htmlFor="theme">Tema preferido</label>
            <select
              id="theme"
              name="theme"
              value={profile.theme}
              onChange={handleChange}
              className={styles.selectField}
            >
              <option value="Ligera y fluida">Ligera y fluida</option>
              <option value="Cálida y tranquila">Cálida y tranquila</option>
              <option value="Energética y vibrante">Energética y vibrante</option>
            </select>
          </div>

          {/* Bio Textarea */}
          <div className={styles.inputGroup}>
            <label htmlFor="bio">Biografía</label>
            <textarea
              id="bio"
              name="bio"
              placeholder="Cuéntanos algo sobre ti..."
              value={profile.bio}
              onChange={handleChange}
              rows={3}
              className={styles.textareaField}
            />
          </div>

          <button type="submit" className={styles.submitButton} disabled={saving}>
            {saving ? "Guardando..." : "Guardar perfil"}
          </button>
        </form>

        {/* Preview Section */}
        <div className={styles.profileInfo}>
          <h3>Vista previa del perfil</h3>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Nombre:</span>
            <span className={styles.infoValue}>{profile.name}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Tema:</span>
            <span className={styles.infoValue}>{profile.theme}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Biografía:</span>
            <span className={styles.infoValue}>
              {profile.bio || "Sin biografía"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
