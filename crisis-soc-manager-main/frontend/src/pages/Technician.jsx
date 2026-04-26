import { useState } from 'react'
import { useGameStore } from '../store/gameStore'

export default function Technician() {
  const { metrics, actionCodes, logs, phase, executeAction } = useGameStore()
  const [command, setCommand] = useState('')
  const [feedback, setFeedback] = useState('')

  const handleExecute = (e) => {
    e.preventDefault()
    const trimmedCommand = command.trim().toUpperCase()
    
    if (!trimmedCommand) return

    // Check if command matches any action code
    const validCodes = Object.values(actionCodes).map(c => c.toUpperCase())
    
    if (validCodes.includes(trimmedCommand)) {
      executeAction(trimmedCommand)
      setFeedback(`✅ Comando "${trimmedCommand}" ejecutado`)
      setCommand('')
    } else {
      setFeedback(`❌ Código "${trimmedCommand}" no válido`)
    }

    // Clear feedback after 3 seconds
    setTimeout(() => setFeedback(''), 3000)
  }

  const handleQuickAction = (actionCode) => {
    executeAction(actionCode)
    setFeedback(`✅ Acción "${actionCode}" ejecutada`)
    
    setTimeout(() => setFeedback(''), 3000)
  }

  const getCrisisColor = () => {
    if (metrics.crisisLevel >= 80) return 'text-red'
    if (metrics.crisisLevel >= 50) return 'text-orange'
    return 'text-green'
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Crisis Level Banner */}
      <div className={`mb-6 p-4 rounded-lg border ${
        metrics.crisisLevel >= 80 ? 'bg-red/20 border-red/50' :
        metrics.crisisLevel >= 50 ? 'bg-orange/20 border-orange/50' :
        'bg-surface border-border'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-wider">PANEL DE CONTROL</h2>
            <p className="text-sm text-muted">Ejecuta contramedidas usando los códigos del Monitor</p>
          </div>
          <div className={`text-4xl font-bold font-mono ${getCrisisColor()}`}>
            {metrics.crisisLevel}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Command Terminal */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold tracking-widest text-muted uppercase border-b border-border pb-2">
            Terminal de Comandos
          </h3>
          
          <div className="bg-bg border border-border rounded-lg p-4">
            <form onSubmit={handleExecute} className="flex gap-2">
              <input
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value.toUpperCase())}
                placeholder="Ingresa el código de acción (ej: ISO-1234)"
                className="flex-1 bg-surface border border-border rounded px-4 py-2 text-accent font-mono placeholder-muted focus:border-accent focus:outline-none transition-colors"
                maxLength={10}
              />
              <button
                type="submit"
                disabled={!command.trim()}
                className="bg-accent/20 border border-accent text-accent px-6 py-2 rounded font-bold tracking-wider hover:bg-accent/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Ejecutar
              </button>
            </form>
            
            {feedback && (
              <div className={`mt-3 p-2 rounded text-sm font-mono ${
                feedback.startsWith('✅') ? 'bg-green/20 text-green' : 'bg-red/20 text-red'
              }`}>
                {feedback}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <h4 className="text-xs font-bold tracking-widest text-muted mb-3">ACCIONES RÁPIDAS</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(actionCodes).map(([action, code]) => (
                <button
                  key={action}
                  onClick={() => handleQuickAction(code)}
                  disabled={phase !== 'playing'}
                  className="p-3 bg-bg border border-border rounded text-left hover:border-accent hover:bg-accent/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="text-xs text-muted uppercase">{action.replace(/_/g, ' ')}</div>
                  <div className="text-accent font-mono text-sm mt-1">{code}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics & Status */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold tracking-widest text-muted uppercase border-b border-border pb-2">
            Estado del Sistema
          </h3>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-surface border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted mb-1">Tráfico</div>
              <div className={`text-xl font-mono ${
                metrics.maliciousTraffic > 60 ? 'text-red' :
                metrics.maliciousTraffic > 30 ? 'text-orange' : 'text-green'
              }`}>
                {metrics.maliciousTraffic}%
              </div>
            </div>
            <div className="bg-surface border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted mb-1">Encriptado</div>
              <div className={`text-xl font-mono ${
                metrics.encryptedFiles > 60 ? 'text-red' :
                metrics.encryptedFiles > 30 ? 'text-orange' : 'text-green'
              }`}>
                {metrics.encryptedFiles}%
              </div>
            </div>
            <div className="bg-surface border border-border rounded-lg p-3 text-center">
              <div className="text-xs text-muted mb-1">Logins</div>
              <div className={`text-xl font-mono ${
                metrics.failedLogins > 600 ? 'text-red' :
                metrics.failedLogins > 300 ? 'text-orange' : 'text-green'
              }`}>
                {metrics.failedLogins}
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <h4 className="text-xs font-bold tracking-widest text-muted mb-2">INSTRUCCIONES</h4>
            <ul className="text-xs text-muted space-y-1">
              <li>• El Monitor te comunicará los códigos verbalmente</li>
              <li>• Ingresa el código en la terminal o usa los botones</li>
              <li>• Cada acción reduce las métricas de crisis</li>
              <li>• Mantén el nivel de crisis por debajo del 100%</li>
            </ul>
          </div>

          {/* Phase Status */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <h4 className="text-xs font-bold tracking-widest text-muted mb-2">ESTADO DE MISIÓN</h4>
            <div className="text-center">
              {phase === 'playing' ? (
                <span className="text-green">🟢 Sistema activo - Ejecutando contramedidas</span>
              ) : phase === 'gameover' ? (
                <span className="text-red">🔴 SISTEMA COMPROMETIDO</span>
              ) : phase === 'won' ? (
                <span className="text-green">🟡 AMENAZA NEUTRALIZADA</span>
              ) : (
                <span className="text-yellow">🟡 Esperando inicio de crisis...</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Logs Panel */}
      <div className="mt-6">
        <h3 className="text-sm font-bold tracking-widest text-muted uppercase border-b border-border pb-2">
          Registro de Acciones
        </h3>
        <div className="bg-surface border border-border rounded-lg p-4 max-h-40 overflow-y-auto">
          <div className="space-y-1 font-mono text-xs">
            {logs.length === 0 ? (
              <span className="text-muted">Sin acciones registradas</span>
            ) : (
              logs.slice().reverse().map((log, index) => (
                <div key={index} className="text-text">
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}