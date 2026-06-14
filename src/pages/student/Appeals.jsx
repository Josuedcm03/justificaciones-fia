import { useNavigate } from 'react-router-dom';
import { apelaciones } from '../../data/mockData';
import './Appeals.css';

function Appeals() {
  const navigate = useNavigate();

  const renderBadge = (estado) => {
    const map = {
      pendiente: { className: 'badge-pending', label: 'Pendiente' },
      aprobada: { className: 'badge-approved', label: 'Aprobada' },
      rechazada: { className: 'badge-rejected', label: 'Rechazada' },
    };
    const { className, label } = map[estado] || map.pendiente;
    return (
      <span className={`badge ${className}`}>
        <span className="badge-dot"></span>
        {label}
      </span>
    );
  };

  return (
    <div className="appeals-page">
      <button className="btn btn-sm btn-secondary" onClick={() => navigate('/estudiante')}>
        ← Volver
      </button>

      <h1 style={{ margin: 'var(--space-md) 0 var(--space-lg)' }}>Mis apelaciones</h1>

      <div className="card">
        {apelaciones.length === 0 ? (
          <div className="appeals-empty">
            <span className="appeals-empty-icon">📭</span>
            <p>No tiene apelaciones registradas.</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Solicitud original</th>
                <th>Asignatura</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {apelaciones.map((ape) => (
                <tr key={ape.id}>
                  <td>{ape.id}</td>
                  <td>{ape.solicitudId}</td>
                  <td>{ape.asignatura}</td>
                  <td>{renderBadge(ape.estado)}</td>
                  <td>{ape.fechaCreacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Appeals;
