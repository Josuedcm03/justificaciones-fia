import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/estudiante');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-logo">Justifia</div>
          <div className="login-subtitle">Gestión académica de justificaciones</div>
          <div className="login-university">Universidad Americana · UAM</div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Correo institucional</label>
            <input
              type="email"
              className="form-input"
              placeholder="usuario@uamv.edu.ni"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            Iniciar sesión
          </button>
        </form>

        <div className="login-links">
          <Link to="/registro">Registrarme como estudiante</Link>
          <a href="#" className="login-link-secondary">Recuperar contraseña</a>
        </div>
      </div>
    </div>
  );
}
