import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useGameStore } from '../store/gameStore'

export default function Lobby() {
  const navigate = useNavigate()
  const { connect, error, connected } = useGameStore()
  
  const [playerName, setPlayerName] = useState('')
  const [roomId, setRoomId] = useState('')
  const [selectedRole, setSelectedRole] = useState(null)
  const [isJoining, setIsJoining] = useState(false)

  const handleJoin = async (e) => {
    e.preventDefault()
    
    if (!playerName.trim() || !roomId.trim() || !selectedRole) {
      return
    }

    setIsJoining(true)
    connect(playerName.trim(), roomId.trim().toUpperCase(), selectedRole)
    
    // Give time for socket to connect
    setTimeout(() => {
      setIsJoining(false)
      if (selectedRole === 'monitor') {
        navigate('/ops/monitor')
      } else {
        navigate('/ops/bridge')
      }
    }, 1000)
  }

  const generateRoomId = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    let result = ''
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setRoomId(result)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Grid background */}
      <div className="grid-bg" />
      
      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl animate-pulse-slow">🛡️</div>
          <h1 className="text-3xl font-bold text-accent tracking-widest uppercase mt-2">
            Crisis SOC
          </h1>
          <p className="text-muted font-mono mt-1">Centro de Operaciones de Seguridad</p>
        </div>

        {/* Form */}
        <form onSubmit={handleJoin} className="bg-surface border border-border rounded-lg p-6">
          {error && (
            <div className="bg-red/20 border border-red/50 text-red px-4 py-2 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          {/* Player Name */}
          <div className="mb-4">
            <label className="block text-sm text-muted mb-2 tracking-wider">
              Nombre del Jugador
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Ingresa tu nombre"
              className="w-full bg-bg border border-border rounded px-4 py-2 text-text placeholder-muted focus:border-accent focus:outline-none transition-colors"
              maxLength={20}
              required
            />
          </div>

          {/* Room ID */}
          <div className="mb-4">
            <label className="block text-sm text-muted mb-2 tracking-wider">
              Código de Sala
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                placeholder="ABCD"
                className="flex-1 bg-bg border border-border rounded px-4 py-2 text-text font-mono placeholder-muted focus:border-accent focus:outline-none transition-colors uppercase"
                maxLength={4}
                required
              />
              <button
                type="button"
                onClick={generateRoomId}
                className="bg-surface2 border border-border px-4 py-2 rounded text-muted hover:text-accent hover:border-accent transition-colors text-sm"
              >
                Generar
              </button>
            </div>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm text-muted mb-2 tracking-wider">
              Selecciona tu Rol
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('monitor')}
                className={`p-4 rounded-lg border transition-all ${
                  selectedRole === 'monitor'
                    ? 'bg-accent/20 border-accent text-accent'
                    : 'bg-bg border-border text-muted hover:border-accent/50'
                }`}
              >
                <div className="text-2xl mb-1">📊</div>
                <div className="font-bold text-sm tracking-wider">MONITOR</div>
                <div className="text-xs mt-1 opacity-70">Vista de solo lectura</div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('technician')}
                className={`p-4 rounded-lg border transition-all ${
                  selectedRole === 'technician'
                    ? 'bg-green/20 border-green text-green'
                    : 'bg-bg border-border text-muted hover:border-green/50'
                }`}
              >
                <div className="text-2xl mb-1">🔧</div>
                <div className="font-bold text-sm tracking-wider">TÉCNICO</div>
                <div className="text-xs mt-1 opacity-70">Acciones de control</div>
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!playerName || !roomId || !selectedRole || isJoining}
            className="w-full bg-accent/20 border border-accent text-accent py-3 rounded font-bold tracking-widest hover:bg-accent/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isJoining ? 'Conectando...' : 'ENTRAR A LA SALA'}
          </button>
        </form>

        {/* Instructions */}
        <div className="mt-6 text-center text-sm text-muted">
          <p>Usa dos navegadores diferentes para cada rol</p>
          <p className="mt-1">El Monitor ve las métricas, el Técnico ejecuta acciones</p>
        </div>
      </div>
    </div>
  )
}