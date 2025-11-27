
import { Link } from "react-router-dom";

export default function Recover(){
  return (
    <div className="card">
      <h2>Recuperar contraseña</h2>
      <form className="form" onSubmit={(e)=> e.preventDefault()}>
        <input placeholder="Correo electrónico" type="email" />
        <button>Enviar enlace</button>
      </form>
      <p style={{marginTop:8}}><Link to="/login">Volver</Link></p>
    </div>
  );
}
