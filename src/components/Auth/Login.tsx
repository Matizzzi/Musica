// src/components/Auth/Login.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Auth.module.css";

interface FormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export default function Login() {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.email) {
      newErrors.email = "El correo electrónico es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El formato del correo no es válido";
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es requerida";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/auth/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Usamos el correo como username en Django
          username: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({
          general: data.detail || "Credenciales incorrectas",
        });
      } else {
        // Guardar token y datos del usuario
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // 🔹 Redirigir a la página de inicio (http://localhost:5173/)
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      setErrors({
        general: "Error de conexión con el servidor",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    console.log("Demo login (sin backend)");
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <h2>Bienvenido de nuevo</h2>
          <p>Ingresa a tu cuenta para continuar</p>
        </div>

        <form className={styles.authForm} onSubmit={handleSubmit}>
          {errors.general && (
            <p className={styles.errorText}>{errors.general}</p>
          )}

          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.inputLabel}>
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={handleChange}
              className={`${styles.authInput} ${
                errors.email ? styles.inputError : ""
              }`}
            />
            {errors.email && (
              <span className={styles.errorText}>{errors.email}</span>
            )}
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password" className={styles.inputLabel}>
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className={`${styles.authInput} ${
                errors.password ? styles.inputError : ""
              }`}
            />
            {errors.password && (
              <span className={styles.errorText}>{errors.password}</span>
            )}
          </div>

          <div className={styles.optionsRow}>
            <label className={styles.rememberMe}>
              <input type="checkbox" />
              <span className={styles.checkmark}></span>
              Recordarme
            </label>
            <Link to="/recover" className={styles.forgotLink}>
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <button
            type="submit"
            className={styles.primaryButton}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className={styles.buttonLoading}>
                <span className={styles.spinner}></span>
                Iniciando sesión...
              </span>
            ) : (
              "Iniciar sesión"
            )}
          </button>

          <div className={styles.divider}>
            <span>o</span>
          </div>

          <button
            type="button"
            className={styles.demoButton}
            onClick={handleDemoLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className={styles.buttonLoading}>
                <span className={styles.spinner}></span>
                Accediendo...
              </span>
            ) : (
              <>
                <span className={styles.demoIcon}>🎮</span>
                Acceder con cuenta demo
              </>
            )}
          </button>
        </form>

        <div className={styles.authFooter}>
          <p>
            ¿No tienes cuenta?{" "}
            <Link to="/register" className={styles.authLink}>
              Regístrate ahora
            </Link>
          </p>
        </div>
      </div>

      <div className={styles.authGraphics}>
        <div className={styles.floatingIcons}>
          <div className={styles.icon1}>🎵</div>
          <div className={styles.icon2}>🎸</div>
          <div className={styles.icon3}>🎧</div>
          <div className={styles.icon4}>🎹</div>
          <div className={styles.icon5}>🥁</div>
        </div>
      </div>
    </div>
  );
}
