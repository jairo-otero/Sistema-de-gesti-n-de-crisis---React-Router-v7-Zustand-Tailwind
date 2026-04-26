import { Outlet, useNavigate, useLocation } from 'react-router'
import { useGameStore } from '../store/gameStore'

export default function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { playerName, role, roomId, phase, disconnect, connected } = useGameStore()

  const handleAbort = () => {
    disconnect()
    navigate('/')
  }

  const getRoleBadge = () => {
    if (role === 'monitor') {
      return (
        <span className="bg-accent/10 border border-accent text-accent px-3 py-1 rounded text-xs font-bold tracking-widest uppercase">
          Monitor
        </span>
      )
    }
    return (
      <span className="bg-green/10 border border-green text-green px-3 py-1 rounded text-xs font-bold tracking-widest uppercase">
        Técnico
      </span>
    )
  }

  const getPhaseBadge = () => {
    const phaseClasses = {
      waiting: 'bg-yellow/15 text-yellow border border-yellow/30',
      playing: 'bg-green/15 text-green border border-green/30',
      gameover: 'bg-red/15 text-red border border-red/30',
      won: 'bg-green/15 text-green border border-green'
    }
    const phaseLabels = {
      waiting: 'Esperando',
      playing: 'En Juego',
      gameover: 'Derrota',
      won: 'Victoria'
    }
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-bold tracking-wider ${phaseClasses[phase]}`}>
        {phaseLabels[phase]}
      </span>
    )
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Grid background */}
      <div className="grid-bg" />
      
      {/* Header */}
      <header className="relative z-10 bg-surface border-b border-border px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Role & Room */}
          <div className="flex items-center gap-4">
            {getRoleBadge()}
            <div className="text-sm">
              <span className="text-muted font-mono">Sala:</span>{' '}
              <span className="text-text font-mono">{roomId}</span>
            </div>
          </div>

          {/* Center: Title & Phase */}
          <div className="text-center">
            <h1 className="text-sm font-bold tracking-widest uppercase">Crisis SOC</h1>
            <div className="mt-1">{getPhaseBadge()}</div>
          </div>

          {/* Right: Player & Abort */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-muted" />
              <span className="text-sm text-muted">{playerName}</span>
            </div>
            <button
              onClick={handleAbort}
              className="bg-red/20 border border-red/50 text-red px-3 py-1 rounded text-xs font-bold tracking-wider hover:bg-red/30 transition-colors"
            >
              Abortar
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>
    </div>
  )
}