import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { solicitudes } from '../../data/mockData';
import './NewAppeal.css';

function NewAppeal() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // The rejected request this appeal refers to
  const solicitud = solicitudes.find((s) => s.id === 'SOL-2024-003');

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirm = () => {
    setShowModal(false);
    setShowToast(true);
    setTimeout(() => {
      navigate('/estudiante/apelaciones');
    }, 1500);
  };

  return (
    <div className="new-appeal-page">
      <button
        className="btn btn-sm btn-secondary"
        onClick={() => navigate(`/estudiante/solicitud/${solicitud?.id || 'SOL-2024-003'}`)}
      >
        ← Volver al detalle
      </button>

      <h1 style={{ margin: 'var(--space-md) 0 var(--space-lg)' }}>Nueva apelación</h1>

      {/* Rejected request summary */}
      {solicitud && (
        <div className="card appeal-summary">
          <h3>Solicitud rechazada</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">ID</span>
              <span className="summary-value">{solicitud.id}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Asignatura</span>
              <span className="summary-value">{solicitud.asignatura}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Fecha de ausencia</span>
              <span className="summary-value">{solicitud.fechaAusencia}</span>
            </div>
          </div>
          <div className="alert alert-warning" style={{ marginTop: 'var(--space-md)', marginBottom: 0 }}>
            <span>⚠️</span>
            <div>
              <strong>Motivo de rechazo</strong>
              <p style={{ margin: '4px 0 0' }}>{solicitud.respuestaSecretaria}</p>
            </div>
          </div>
        </div>
      )}

      {/* Appeal Form */}
      <form className="card" style={{ marginTop: 'var(--space-lg)' }} onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Explicación adicional</label>
          <textarea
            className="form-textarea"
            rows={5}
            placeholder="Explique por qué considera que el rechazo debe ser reconsiderado..."
            required
          ></textarea>
          <span className="form-hint">
            Incluya cualquier información nueva que respalde su solicitud.
          </span>
        </div>

        <div className="form-group">
          <label className="form-label">Adjuntar nueva evidencia (opcional)</label>
          <div className="file-upload-area">
            <span className="file-upload-icon">📎</span>
            <p>Arrastra tu archivo aquí o <span className="file-upload-link">selecciona un archivo</span></p>
            <p className="form-hint">PDF o imagen, máximo 5 MB</p>
            <input type="file" className="file-upload-input" accept=".pdf,.jpg,.jpeg,.png" />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(`/estudiante/solicitud/${solicitud?.id || 'SOL-2024-003'}`)}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Enviar apelación
          </button>
        </div>
      </form>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Confirmar apelación</h3>
            <p>¿Desea enviar esta apelación para revisión?</p>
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

      {/* Toast */}
      {showToast && (
        <div className="toast-container">
          <div className="toast toast-success">
            <span className="toast-icon">✅</span>
            Apelación enviada exitosamente
          </div>
        </div>
      )}
    </div>
  );
}

export default NewAppeal;
