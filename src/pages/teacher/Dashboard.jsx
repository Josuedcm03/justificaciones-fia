import { useNavigate } from 'react-router-dom';
import { solicitudes, reprogramaciones } from '../../data/mockData';
import './Dashboard.css';

function TeacherDashboard() {
  const navigate = useNavigate();

  const aprobadas = solicitudes.filter((s) => s.estado === 'aprobada');
  const reprogramacionesPendientes = reprogramaciones.filter((r) => r.estado === 'pendiente');

  const stats = [
    { label: 'Solicitudes aprobadas', value: aprobadas.length, className: 'success', icon: '✅' },
    { label: 'Reprogramaciones pendientes', value: reprogramacionesPendientes.length, className: 'warning', icon: '📅' },
  ];

  return (
    <div className="teacher-dashboard">
      <h1>Panel Docente</h1>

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

      <div className="dashboard-cards">
        {/* Approved Requests */}
        <div className="card">
          <div className="card-header">
            <h2>Solicitudes aprobadas relacionadas</h2>
          </div>
          <div className="card-body">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Estudiante</th>
                    <th>Asignatura</th>
                    <th>Fecha ausencia</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {aprobadas.map((sol) => (
                    <tr key={sol.id}>
                      <td>{sol.id}</td>
                      <td>{sol.estudiante}</td>
                      <td>{sol.asignatura}</td>
                      <td>{sol.fechaAusencia}</td>
                      <td>
                        <span className="badge badge-approved">Aprobada</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Pending Reschedules */}
        <div className="card">
          <div className="card-header">
            <h2>Reprogramaciones pendientes</h2>
          </div>
          <div className="card-body">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Estudiante</th>
                    <th>Asignatura</th>
                    <th>Evaluación</th>
                    <th>Fecha original</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {reprogramacionesPendientes.map((rep) => (
                    <tr key={rep.id}>
                      <td>{rep.id}</td>
                      <td>{rep.estudiante}</td>
                      <td>{rep.asignatura}</td>
                      <td>{rep.evaluacion}</td>
                      <td>{rep.fechaOriginal}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => navigate(`/docente/reprogramacion/${rep.id}`)}
                        >
                          Gestionar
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

export default TeacherDashboard;
