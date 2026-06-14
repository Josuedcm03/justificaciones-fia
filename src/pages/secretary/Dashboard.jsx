import { useNavigate } from 'react-router-dom';
import { solicitudes } from '../../data/mockData';
import './Dashboard.css';

function SecretaryDashboard() {
  const navigate = useNavigate();

  const pendientes = solicitudes.filter((s) => s.estado === 'pendiente');

  const stats = [
    { label: 'Pendientes de revisión', value: 2, className: 'warning', icon: '📋' },
    { label: 'Tiempo promedio', value: '1.8 días', className: 'info', icon: '⏱️' },
    { label: 'Tasa de aprobación', value: '78%', className: 'success', icon: '📊' },
    { label: 'Alertas compliance', value: 1, className: 'error', icon: '⚠️' },
  ];

  const chartBars = [
    { label: 'Pendientes', value: 23, color: 'var(--warning)', height: '55%' },
    { label: 'Aprobadas', value: 98, color: 'var(--success)', height: '95%' },
    { label: 'Rechazadas', value: 18, color: 'var(--error)', height: '40%' },
    { label: 'Apelación', value: 8, color: 'var(--primary)', height: '20%' },
  ];

  return (
    <div className="secretary-dashboard">
      <h1>Panel de Secretaría</h1>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className={`stat-card ${stat.className}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.label}</h3>
              <span className="stat-value">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Bar Chart Card */}
        <div className="card">
          <div className="card-header">
            <h2>Solicitudes por estado</h2>
          </div>
          <div className="card-body">
            <div className="chart-bar-container">
              {chartBars.map((bar) => (
                <div key={bar.label} className="chart-bar-item">
                  <span className="chart-bar-value">{bar.value}</span>
                  <div
                    className="chart-bar"
                    style={{
                      height: bar.height,
                      backgroundColor: bar.color,
                    }}
                  />
                  <span className="chart-bar-label">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pending Requests Table */}
        <div className="card">
          <div className="card-header">
            <h2>Solicitudes pendientes</h2>
          </div>
          <div className="card-body">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Estudiante</th>
                    <th>Carrera</th>
                    <th>Asignatura</th>
                    <th>Fecha</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {pendientes.map((sol) => (
                    <tr key={sol.id}>
                      <td>{sol.id}</td>
                      <td>{sol.estudiante}</td>
                      <td>{sol.carrera}</td>
                      <td>{sol.asignatura}</td>
                      <td>{sol.fechaCreacion}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => navigate(`/secretaria/revision/${sol.id}`)}
                        >
                          Revisar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecretaryDashboard;
