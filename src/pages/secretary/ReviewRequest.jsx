import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { solicitudes } from '../../data/mockData';
import './ReviewRequest.css';

function ReviewRequest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const solicitud = solicitudes.find((s) => s.id === id);

  const [modal, setModal] = useState(null); // null | 'aprobar' | 'rechazar'
  const [toast, setToast] = useState(null);
  const [observaciones, setObservaciones] = useState('');

  if (!solicitud) {
    return (
      <div className="review-request">
        <Link to="/secretaria" className="back-link">← Volver al panel</Link>
        <h1>Solicitud no encontrada</h1>
      </div>
    );
  }

  const hasAlert = solicitud.id === 'SOL-2024-001';

  const checklist = [
    { text: 'Constancia presentada dentro del plazo (3 días hábiles)', pass: true },
    { text: 'Documento con sello y firma institucional', pass: true },
    { text: 'Tipo de constancia válido según reglamento', pass: true },
    { text: 'Estudiante sin alertas disciplinarias previas', pass: !hasAlert },
  ];

  const handleConfirm = () => {
    const isAprobar = modal === 'aprobar';
    setModal(null);
    setToast(isAprobar ? 'Solicitud aprobada exitosamente' : 'Solicitud rechazada');
    setTimeout(() => {
      navigate('/secretaria');
    }, 1500);
  };

  return (
    <div className="review-request">
      <Link to="/secretaria" className="back-link">← Volver al panel</Link>
      <h1>Revisión de solicitud <span>{solicitud.id}</span></h1>

      {/* Student & Request Data */}
      <div className="card">
        <div className="card-header">
          <h2>Datos del estudiante y solicitud</h2>
        </div>
        <div className="card-body">
          <div className="info-grid">
            <div className="info-item">
              <label>Nombre</label>
              <p>{solicitud.estudiante}</p>
            </div>
            <div className="info-item">
              <label>CIF</label>
              <p>{solicitud.cif}</p>
            </div>
            <div className="info-item">
              <label>Carrera</label>
              <p>{solicitud.carrera}</p>
            </div>
            <div className="info-item">
              <label>Asignatura</label>
              <p>{solicitud.asignatura}</p>
            </div>
            <div className="info-item">
              <label>Docente</label>
              <p>{solicitud.docente}</p>
            </div>
            <div className="info-item">
              <label>Fecha de ausencia</label>
              <p>{solicitud.fechaAusencia}</p>
            </div>
            <div className="info-item">
              <label>Tipo de constancia</label>
              <p>{solicitud.tipoConstancia}</p>
            </div>
            <div className="info-item">
              <label>Fecha de solicitud</label>
              <p>{solicitud.fechaCreacion}</p>
            </div>
            <div className="info-item full-width">
              <label>Motivo</label>
              <p>{solicitud.motivo}</p>
            </div>
            <div className="info-item full-width">
              <label>Archivo adjunto</label>
              <div className="file-card">
                <span className="file-icon">📄</span>
                <div className="file-info">
                  <div className="file-name">{solicitud.archivo}</div>
                  <div className="file-size">{solicitud.archivoSize}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Regulatory Validation */}
      <div className="card">
        <div className="card-header">
          <h2>Validación reglamentaria</h2>
        </div>
        <div className="card-body">
          <ul className="check-list">
            {checklist.map((item, idx) => (
              <li key={idx} className={!item.pass ? 'fail-item' : ''}>
                <span className={`check-icon ${item.pass ? 'pass' : 'fail'}`}>
                  {item.pass ? '✓' : '✗'}
                </span>
                {item.text}
              </li>
            ))}
          </ul>
          {hasAlert && (
            <div className="alert-warning">
              <span className="alert-icon">⚠️</span>
              <span>El estudiante tiene una alerta previa registrada. Revisar historial antes de aprobar.</span>
            </div>
          )}
        </div>
      </div>

      {/* Resolution */}
      <div className="card">
        <div className="card-header">
          <h2>Resolución</h2>
        </div>
        <div className="card-body resolution-section">
          <label htmlFor="observaciones">Respuesta / observaciones *</label>
          <textarea
            id="observaciones"
            placeholder="Escriba sus observaciones sobre esta solicitud..."
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
            required
          />
          <div className="resolution-actions">
            <button className="btn btn-success" onClick={() => setModal('aprobar')}>
              Aprobar
            </button>
            <button className="btn btn-danger" onClick={() => setModal('rechazar')}>
              Rechazar
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>
              {modal === 'aprobar' ? '¿Confirmar aprobación?' : '¿Confirmar rechazo?'}
            </h3>
            <p>
              {modal === 'aprobar'
                ? 'La solicitud será aprobada y se notificará al estudiante y al docente.'
                : 'La solicitud será rechazada. El estudiante podrá apelar la decisión.'}
            </p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setModal(null)}>
                Cancelar
              </button>
              <button
                className={`btn ${modal === 'aprobar' ? 'btn-success' : 'btn-danger'}`}
                onClick={handleConfirm}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast ${modal === 'rechazar' ? 'error' : 'success'}`}>
          ✓ {toast}
        </div>
      )}
    </div>
  );
}

export default ReviewRequest;
