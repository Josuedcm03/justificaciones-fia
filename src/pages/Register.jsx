import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { carreras } from '../data/mockData';
import './Register.css';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombres: '',
    apellidos: '',
    cif: '',
    email: '',
    carrera: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-brand">
          <div className="register-logo">Justifia</div>
          <div className="register-subtitle">Registro de estudiante</div>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Nombres</label>
              <input
                type="text"
                className="form-input"
                name="nombres"
                placeholder="Ej: María José"
                value={form.nombres}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Apellidos</label>
              <input
                type="text"
                className="form-input"
                name="apellidos"
                placeholder="Ej: López Gutiérrez"
                value={form.apellidos}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">CIF</label>
              <input
                type="text"
                className="form-input"
                name="cif"
                placeholder="2024-XXXX"
                value={form.cif}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Correo institucional</label>
              <input
                type="email"
                className="form-input"
                name="email"
                placeholder="usuario@uamv.edu.ni"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Carrera</label>
            <select
              className="form-select"
              name="carrera"
              value={form.carrera}
              onChange={handleChange}
            >
              <option value="">Seleccionar carrera</option>
              {carreras.map((carrera) => (
                <option key={carrera} value={carrera}>
                  {carrera}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-input"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirmar contraseña</label>
              <input
                type="password"
                className="form-input"
                name="confirmPassword"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            Crear cuenta
          </button>
        </form>

        <div className="register-link">
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </div>
      </div>
    </div>
  );
}
