import { useNavigate, useParams } from 'react-router-dom';
import { solicitudes } from '../../data/mockData';
import './RequestDetail.css';

function RequestDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const solicitud = solicitudes.find((s) => s.id === id);

  if (!solicitud) {
    return (
      <div className="request-detail-page">
        <button className="btn btn-sm btn-secondary" onClick={() => navigate('/estudiante')}>
          ← Volver
        </button>
        <div className="card" style={{ marginTop: 'var(--space-lg)', textAlign: 'center', padding: '48px' }}>
          <h2>Solicitud no encontrada</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            No se encontró la solicitud con ID: {id}
          </p>
        </div>
      </div>
    );
  }

  const statusMap = {
    pendiente: { className: 'status-pending', label: '⏳ Pendiente' },
    aprobada: { className: 'status-approved', label: '✅ Aprobada' },
    rechazada: { className: 'status-rejected', label: '❌ Rechazada' },
  };

  const { className: statusClass, label: statusLabel } =
    statusMap[solicitud.estado] || statusMap.pendiente;

  const isResolved = solicitud.estado === 'aprobada' || solicitud.estado === 'rechazada';

  return (
    <div className="request-detail-page">
      <button className="btn btn-sm btn-secondary" onClick={() => navigate('/estudiante')}>
        ← Volver
      </button>

      <div className="detail-header">
        <h1>{solicitud.id}</h1>
        <span className={`status-large ${statusClass}`}>{statusLabel}</span>
      </div>

      <div className="detail-layout">
        {/* ---- Left: Details ---- */}
        <div className="detail-main">
          <div className="card">
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Información de la solicitud</h3>

            <div className="detail-row">
              <span className="detail-label">Asignatura</span>
              <span className="detail-value">{solicitud.asignatura}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Docente</span>
              <span className="detail-value">{solicitud.docente}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Fecha de ausencia</span>
              <span className="detail-value">{solicitud.fechaAusencia}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Tipo de constancia</span>
              <span className="detail-value">{solicitud.tipoConstancia}</span>
            </div>
            <div className="detail-row detail-row-block">
              <span className="detail-label">Motivo</span>
              <p className="detail-motivo">{solicitud.motivo}</p>
            </div>
          </div>

          {/* File Card */}
          <div className="file-card" style={{ marginTop: 'var(--space-md)' }}>
            <div className="file-icon">📄</div>
            <div className="file-info">
              <div className="file-name">{solicitud.archivo}</div>
              <div className="file-size">{solicitud.archivoSize}</div>
            </div>
          </div>

          {/* Secretary Response */}
          {solicitud.estado === 'rechazada' && solicitud.respuestaSecretaria && (
            <div style={{ marginTop: 'var(--space-md)' }}>
              <div className="alert alert-warning">
                <span>⚠️</span>
                <div>
                  <strong>Motivo del rechazo</strong>
                  <p style={{ margin: '4px 0 0' }}>{solicitud.respuestaSecretaria}</p>
                </div>
              </div>
              <button
                className="btn btn-outline"
                onClick={() => navigate('/estudiante/apelacion/nueva')}
              >
                📝 Crear apelación
              </button>
            </div>
          )}

          {solicitud.estado === 'aprobada' && solicitud.respuestaSecretaria && (
            <div className="alert alert-success" style={{ marginTop: 'var(--space-md)' }}>
              <span>✅</span>
              <div>
                <strong>Resolución de Secretaría</strong>
                <p style={{ margin: '4px 0 0' }}>{solicitud.respuestaSecretaria}</p>
              </div>
            </div>
          )}
        </div>

        {/* ---- Right: Timeline ---- */}
        <aside className="detail-sidebar">
          <div className="card">
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Seguimiento</h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot completed"></div>
                <div className="timeline-title">Solicitud creada</div>
                <div className="timeline-date">{solicitud.fechaCreacion}</div>
              </div>
              <div className="timeline-item">
                <div className={`timeline-dot ${solicitud.estado === 'pendiente' ? 'active' : 'completed'}`}></div>
                <div className="timeline-title">En revisión por Secretaría</div>
                <div className="timeline-date">
                  {solicitud.estado === 'pendiente' ? 'En proceso' : solicitud.fechaRevision}
                </div>
              </div>
              <div className="timeline-item">
                <div className={`timeline-dot ${isResolved ? 'active' : ''}`}></div>
                <div className="timeline-title">Resolución</div>
                <div className="timeline-date">
                  {solicitud.fechaRevision || 'Pendiente'}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default RequestDetail;
