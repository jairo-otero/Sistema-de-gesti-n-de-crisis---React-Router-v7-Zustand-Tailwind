import { Routes, Route, Navigate } from 'react-router'
import Layout from './components/Layout'
import Lobby from './pages/Lobby'
import Monitor from './pages/Monitor'
import Technician from './pages/Technician'
import { useGameStore } from './store/gameStore'

function ProtectedRoute({ children, requiredRole }) {
  const { role, roomId } = useGameStore()
  
  if (!roomId) {
    return <Navigate to="/" replace />
  }
  
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" replace />
  }
  
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Lobby />} />
      <Route element={<Layout />}>
        <Route path="/ops/monitor" element={
          <ProtectedRoute requiredRole="monitor">
            <Monitor />
          </ProtectedRoute>
        } />
        <Route path="/ops/bridge" element={
          <ProtectedRoute requiredRole="technician">
            <Technician />
          </ProtectedRoute>
        } />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}