// src/components/Auth/Register.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./register.module.css";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Usaremos el correo como username en Django
      const response = await fetch("http://127.0.0.1:8000/api/auth/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: email,
          email: email,
          password: password,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        console.error(data);
        setError("No se pudo crear la cuenta. Revisa los datos.");
      } else {
        // Si todo bien, enviar al login o al catálogo
        navigate("/login");
      }
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>Crear Cuenta</h2>
          <p className={styles.subtitle}>Únete a nuestra comunidad</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder="Nombre completo"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder="Correo electrónico"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button className={styles.button} disabled={loading}>
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <div className={styles.divider}>
          <span>O</span>
        </div>

        <div className={styles.socialButtons}>
          <button className={`${styles.socialButton} ${styles.google}`}>
            Continuar con Google
          </button>
          <button className={`${styles.socialButton} ${styles.facebook}`}>
            Continuar con Facebook
          </button>
        </div>

        <p className={styles.loginRedirect}>
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className={styles.link}>
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
