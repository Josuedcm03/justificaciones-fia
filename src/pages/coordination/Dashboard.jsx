import { useState } from 'react';
import { solicitudesPorMes, estudiantesRiesgo } from '../../data/mockData';
import './Dashboard.css';

function CoordinationDashboard() {
  const [toast, setToast] = useState(false);

  const stats = [
    { label: 'Total solicitudes', value: 147, className: 'primary', icon: '📊' },
    { label: 'Cumplimiento reglamentario', value: '94%', className: 'success', icon: '✅' },
    { label: 'Alertas tempranas', value: 8, className: 'warning', icon: '🔔' },
    { label: 'Carrera mayor volumen', value: 'Derecho', className: 'info', icon: '🏛️' },
  ];

  const maxTotal = 42; // max value for scaling bars

  const riskLabels = {
    bajo: 'Bajo',
    medio: 'Medio',
    alto: 'Alto',
  };

  const riskClasses = {
    bajo: 'risk-low',
    medio: 'risk-medium',
    alto: 'risk-high',
  };

  const handleExport = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <div className="coordination-dashboard">
      <h1>Panel de Coordinación</h1>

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
        {/* Monthly Bar Chart */}
        <div className="card">
          <div className="card-header">
            <h2>Volumen de solicitudes por mes</h2>
          </div>
          <div className="card-body">
            <div className="chart-bar-container">
              {solicitudesPorMes.map((item) => (
                <div key={item.mes} className="chart-bar-item">
                  <span className="chart-bar-value">{item.total}</span>
                  <div
                    className="chart-bar"
                    style={{
                      height: `${(item.total / maxTotal) * 100}%`,
                      backgroundColor: 'var(--primary)',
                    }}
                  />
                  <span className="chart-bar-label">{item.mes}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* At-Risk Students Table */}
        <div className="card">
          <div className="card-header">
            <h2>Estudiantes en alerta temprana</h2>
          </div>
          <div className="card-body">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Estudiante</th>
                    <th>Carrera</th>
                    <th>Solicitudes</th>
                    <th>Apelaciones</th>
                    <th>Nivel de riesgo</th>
                  </tr>
                </thead>
                <tbody>
                  {estudiantesRiesgo.map((est, idx) => (
                    <tr key={idx}>
                      <td>{est.nombre}</td>
                      <td>{est.carrera}</td>
                      <td>{est.solicitudes}</td>
                      <td>{est.apelaciones}</td>
                      <td>
                        <span className={`risk-indicator ${riskClasses[est.riesgo]}`}>
                          <span className="risk-dot" />
                          {riskLabels[est.riesgo]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="actions-row">
        <button className="btn btn-secondary" onClick={handleExport}>
          📥 Exportar reporte
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast">
          ✓ Reporte exportado exitosamente (demo)
        </div>
      )}
    </div>
  );
}

export default CoordinationDashboard;
