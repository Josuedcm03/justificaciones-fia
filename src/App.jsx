import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/student/Dashboard'
import NewRequest from './pages/student/NewRequest'
import RequestDetail from './pages/student/RequestDetail'
import NewAppeal from './pages/student/NewAppeal'
import Appeals from './pages/student/Appeals'
import SecretaryDashboard from './pages/secretary/Dashboard'
import ReviewRequest from './pages/secretary/ReviewRequest'
import TeacherDashboard from './pages/teacher/Dashboard'
import Reschedule from './pages/teacher/Reschedule'
import CoordinationDashboard from './pages/coordination/Dashboard'

function App() {
  return (
    <Routes>
      {/* Auth routes - no layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />

      {/* Student routes */}
      <Route path="/estudiante" element={<Layout role="estudiante" />}>
        <Route index element={<StudentDashboard />} />
        <Route path="nueva-solicitud" element={<NewRequest />} />
        <Route path="solicitud/:id" element={<RequestDetail />} />
        <Route path="apelacion/nueva" element={<NewAppeal />} />
        <Route path="apelaciones" element={<Appeals />} />
      </Route>

      {/* Secretary routes */}
      <Route path="/secretaria" element={<Layout role="secretaria" />}>
        <Route index element={<SecretaryDashboard />} />
        <Route path="revision/:id" element={<ReviewRequest />} />
      </Route>

      {/* Teacher routes */}
      <Route path="/docente" element={<Layout role="docente" />}>
        <Route index element={<TeacherDashboard />} />
        <Route path="reprogramacion/:id" element={<Reschedule />} />
      </Route>

      {/* Coordination routes */}
      <Route path="/coordinacion" element={<Layout role="coordinacion" />}>
        <Route index element={<CoordinationDashboard />} />
      </Route>

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
