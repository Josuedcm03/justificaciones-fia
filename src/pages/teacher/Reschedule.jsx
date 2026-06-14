import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { reprogramaciones } from '../../data/mockData';
import './Reschedule.css';

function Reschedule() {
  const navigate = useNavigate();
  const reprogramacion = reprogramaciones[0];

  const [selectedOption, setSelectedOption] = useState(null);
  const [observaciones, setObservaciones] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(false);

  const options = [
    { id: 1, date: 'Lunes 11 Nov 2024', time: '10:00 AM', room: 'Aula 204' },
    { id: 2, date: 'Miércoles 13 Nov 2024', time: '2:00 PM', room: 'Lab. 301' },
    { id: 3, date: 'Viernes 15 Nov 2024', time: '9:00 AM', room: 'Aula 105' },
  ];

  const handleConfirm = () => {
    setShowModal(false);
    setToast(true);
    setTimeout(() => {
      navigate('/docente');
    }, 1500);
  };

  return (
    <div className="reschedule-page">
      <Link to="/docente" className="back-link">← Volver al panel</Link>
      <h1>Reprogramación de evaluación</h1>

      {/* Summary Card */}
      <div className="card">
        <div className="card-header">
          <h2>Resumen</h2>
        </div>
        <div className="card-body">
          <div className="summary-grid">
            <div className="summary-item">
              <label>Estudiante</label>
              <p>{reprogramacion.estudiante}</p>
            </div>
            <div className="summary-item">
              <label>Asignatura</label>
              <p>{reprogramacion.asignatura}</p>
            </div>
            <div className="summary-item">
              <label>Evaluación</label>
              <p>{reprogramacion.evaluacion}</p>
            </div>
            <div className="summary-item">
              <label>Fecha original</label>
              <p>{reprogramacion.fechaOriginal}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Date Options */}
      <h2 className="section-title">Seleccione nueva fecha y hora</h2>
      <div className="options-grid">
        {options.map((opt) => (
          <div
            key={opt.id}
            className={`option-card${selectedOption === opt.id ? ' selected' : ''}`}
            onClick={() => setSelectedOption(opt.id)}
          >
            <div className="option-radio">
              <div className="radio-dot" />
            </div>
            <div className="option-details">
              <div className="option-date">{opt.date} - {opt.time}</div>
              <div className="option-meta">{opt.room}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Observations */}
      <div className="form-group">
        <label htmlFor="observaciones">Observaciones (opcional)</label>
        <textarea
          id="observaciones"
          placeholder="Escriba observaciones adicionales..."
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
        />
      </div>

      {/* Actions */}
      <div className="form-actions">
        <button className="btn btn-secondary" onClick={() => navigate('/docente')}>
          Cancelar
        </button>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
          disabled={!selectedOption}
        >
          Confirmar reprogramación
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>¿Confirmar reprogramación?</h3>
            <p>
              Se notificará al estudiante sobre la nueva fecha y hora de la evaluación.
            </p>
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
      {toast && (
        <div className="toast">
          ✓ Reprogramación confirmada exitosamente
        </div>
      )}
    </div>
  );
}

export default Reschedule;
