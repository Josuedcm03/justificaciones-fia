import { useNavigate } from 'react-router-dom';
import { solicitudes } from '../../data/mockData';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const misSolicitudes = solicitudes.filter((s) =>
    s.estudiante.includes('María José')
  );
  const recientes = misSolicitudes.slice(0, 3);

  const stats = [
    { label: 'Solicitudes enviadas', value: 3, variant: 'primary', icon: '📋' },
    { label: 'Pendientes', value: 1, variant: 'warning', icon: '⏳' },
    { label: 'Aprobadas', value: 2, variant: 'success', icon: '✅' },
    { label: 'Rechazadas', value: 1, variant: 'error', icon: '❌' },
  ];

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
    <div className="student-dashboard">
      <div className="page-title-section">
        <h1>Mis Solicitudes</h1>
        <div className="page-title-actions">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => navigate('/estudiante/apelaciones')}
          >
            📝 Apelaciones
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/estudiante/nueva-solicitud')}
          >
            + Nueva solicitud
          </button>
        </div>
      </div>

      <div className="stat-cards">
        {stats.map((stat) => (
          <div className={`stat-card ${stat.variant}`} key={stat.label}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Solicitudes recientes</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Asignatura</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {recientes.map((sol) => (
              <tr key={sol.id}>
                <td>{sol.id}</td>
                <td>{sol.asignatura}</td>
                <td>{sol.fechaCreacion}</td>
                <td>{renderBadge(sol.estado)}</td>
                <td>
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => navigate(`/estudiante/solicitud/${sol.id}`)}
                  >
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
