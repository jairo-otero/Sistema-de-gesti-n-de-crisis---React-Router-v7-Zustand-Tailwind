import { useGameStore } from '../store/gameStore'

export default function Monitor() {
  const { metrics, actionCodes, logs, phase } = useGameStore()

  const getBarColor = (value, max = 100) => {
    const percentage = (value / max) * 100
    if (percentage < 30) return 'bg-green'
    if (percentage < 60) return 'bg-yellow'
    if (percentage < 80) return 'bg-orange'
    return 'bg-red'
  }

  const getBarWidth = (value, max = 100) => {
    return Math.min(100, (value / max) * 100)
  }

  const formatNumber = (num) => {
    return num.toLocaleString('es-CO')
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
            <h2 className="text-lg font-bold tracking-wider">NIVEL DE CRISIS</h2>
            <p className="text-sm text-muted">Coordinación con el Técnico es vital</p>
          </div>
          <div className={`text-4xl font-bold font-mono ${
            metrics.crisisLevel >= 80 ? 'text-red' :
            metrics.crisisLevel >= 50 ? 'text-orange' :
            'text-accent'
          }`}>
            {metrics.crisisLevel}%
          </div>
        </div>
        <div className="mt-3 h-3 bg-bg rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${getBarColor(metrics.crisisLevel)}`}
            style={{ width: `${metrics.crisisLevel}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metrics Panel */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold tracking-widest text-muted uppercase border-b border-border pb-2">
            Métricas del Sistema
          </h3>

          {/* Traffic Metric */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold tracking-wider">🚗 Tráfico Malicioso</span>
              <span className="font-mono text-accent">{formatNumber(metrics.maliciousTraffic)}%</span>
            </div>
            <div className="h-4 bg-bg rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${getBarColor(metrics.maliciousTraffic)}`}
                style={{ width: `${getBarWidth(metrics.maliciousTraffic)}%` }}
              />
            </div>
          </div>

          {/* Encrypted Files Metric */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold tracking-wider">🔐 Archivos Encriptados</span>
              <span className="font-mono text-accent">{formatNumber(metrics.encryptedFiles)}%</span>
            </div>
            <div className="h-4 bg-bg rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${getBarColor(metrics.encryptedFiles)}`}
                style={{ width: `${getBarWidth(metrics.encryptedFiles)}%` }}
              />
            </div>
          </div>

          {/* Failed Logins Metric */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold tracking-wider">❌ Intentos de Login Fallidos</span>
              <span className="font-mono text-accent">{formatNumber(metrics.failedLogins)}</span>
            </div>
            <div className="h-4 bg-bg rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${getBarColor(metrics.failedLogins, 1000)}`}
                style={{ width: `${getBarWidth(metrics.failedLogins, 1000)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Codes Panel */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold tracking-widest text-muted uppercase border-b border-border pb-2">
            Códigos de Acción
          </h3>
          
          <div className="bg-surface border border-border rounded-lg p-4">
            <p className="text-xs text-muted mb-3">
              Comunica estos códigos al Técnico verbalmente
            </p>
            
            <div className="space-y-3">
              {Object.entries(actionCodes).map(([action, code]) => (
                <div key={action} className="flex items-center justify-between p-2 bg-bg rounded">
                  <span className="text-xs text-muted uppercase">{action.replace(/_/g, ' ')}</span>
                  <span className="font-mono text-accent text-sm">{code}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <h4 className="text-xs font-bold tracking-widest text-muted mb-2">ESTADO</h4>
            <div className="text-center">
              {phase === 'playing' ? (
                <span className="text-green text-sm">● En operación</span>
              ) : phase === 'gameover' ? (
                <span className="text-red text-sm">● Sistema comprometido</span>
              ) : phase === 'won' ? (
                <span className="text-green text-sm">● Amenaza neutralizada</span>
              ) : (
                <span className="text-yellow text-sm">● Esperando jugadores</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Logs Panel */}
      <div className="mt-6">
        <h3 className="text-sm font-bold tracking-widest text-muted uppercase border-b border-border pb-2">
          Registro de Eventos
        </h3>
        <div className="bg-surface border border-border rounded-lg p-4 max-h-48 overflow-y-auto">
          <div className="space-y-1 font-mono text-xs">
            {logs.length === 0 ? (
              <span className="text-muted">Sin eventos registrados</span>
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