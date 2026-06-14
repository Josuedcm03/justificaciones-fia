import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { asignaturas, tiposConstancia } from '../../data/mockData';
import './NewRequest.css';

function NewRequest() {
  const navigate = useNavigate();
  const [selectedAsignatura, setSelectedAsignatura] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const docenteValue = selectedAsignatura
    ? asignaturas.find((a) => a.id === Number(selectedAsignatura))?.docente || ''
    : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirm = () => {
    setShowModal(false);
    setShowToast(true);
    setTimeout(() => {
      navigate('/estudiante/solicitud/SOL-2024-001');
    }, 1500);
  };

  return (
    <div className="new-request-page">
      <button className="btn btn-sm btn-secondary back-link" onClick={() => navigate('/estudiante')}>
        ← Volver
      </button>

      <h1>Nueva solicitud de justificación</h1>

      <div className="new-request-layout">
        {/* ---- Main Form ---- */}
        <form className="card new-request-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Asignatura</label>
            <select
              className="form-select"
              value={selectedAsignatura}
              onChange={(e) => setSelectedAsignatura(e.target.value)}
              required
            >
              <option value="">Seleccionar asignatura</option>
              {asignaturas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nombre} – {a.docente}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Docente</label>
            <input
              className="form-input"
              type="text"
              value={docenteValue}
              readOnly
              placeholder="Se auto-completa al seleccionar asignatura"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Fecha de ausencia</label>
              <input className="form-input" type="date" required />
            </div>
            <div className="form-group">
              <label className="form-label">Tipo de constancia</label>
              <select className="form-select" required>
                <option value="">Seleccionar tipo</option>
                {tiposConstancia.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Motivo</label>
            <textarea
              className="form-textarea"
              rows={4}
              placeholder="Describa el motivo de su ausencia..."
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Adjuntar archivo</label>
            <div className="file-upload-area">
              <span className="file-upload-icon">📎</span>
              <p>Arrastra tu archivo aquí o <span className="file-upload-link">selecciona un archivo</span></p>
              <p className="form-hint">PDF o imagen, máximo 5 MB</p>
              <input type="file" className="file-upload-input" accept=".pdf,.jpg,.jpeg,.png" />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/estudiante')}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Enviar solicitud
            </button>
          </div>
        </form>

        {/* ---- Help Sidebar ---- */}
        <aside className="card help-panel">
          <h3>ℹ️ Requisitos</h3>
          <ul className="requirements-list">
            <li>La constancia debe tener sello y firma</li>
            <li>Formato PDF o imagen</li>
            <li>Tamaño máximo: 5 MB</li>
            <li>Presentar dentro de 3 días hábiles</li>
          </ul>
        </aside>
      </div>

      {/* ---- Confirmation Modal ---- */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Confirmar envío</h3>
            <p>¿Desea enviar esta solicitud de justificación?</p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Cancelar
              </button>
              <button className="btn btn-primary" onClick={handleConfirm}>
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---- Toast ---- */}
      {showToast && (
        <div className="toast-container">
          <div className="toast toast-success">
            <span className="toast-icon">✅</span>
            Solicitud enviada exitosamente
          </div>
        </div>
      )}
    </div>
  );
}

export default NewRequest;
