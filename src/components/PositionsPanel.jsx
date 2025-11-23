import { useEffect, useState } from 'react'
import { Clock, TrendingUp, TrendingDown } from 'lucide-react'
import './PositionsPanel.css'

function PositionsPanel({ positions }) {
  const [timers, setTimers] = useState({})

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimers = {}
      positions.forEach(pos => {
        const remaining = Math.max(0, pos.expiryTime - new Date())
        newTimers[pos.id] = Math.floor(remaining / 1000)
      })
      setTimers(newTimers)
    }, 1000)

    return () => clearInterval(interval)
  }, [positions])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${String(secs).padStart(2, '0')}`
  }

  return (
    <div className="positions-panel">
      <div className="panel-header">
        <h3>Posições Abertas</h3>
        <span className="positions-count">{positions.length}</span>
      </div>

      <div className="positions-list">
        {positions.length === 0 ? (
          <div className="empty-state">Nenhuma posição aberta</div>
        ) : (
          positions.map(pos => (
            <div key={pos.id} className={`position-card ${pos.type}`}>
              <div className="position-header">
                <div className="position-type">
                  {pos.type === 'call' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{pos.type.toUpperCase()}</span>
                </div>
                <span className="position-asset">{pos.asset}</span>
              </div>
              
              <div className="position-info">
                <div className="info-row">
                  <span>Investimento</span>
                  <span className="value">R$ {pos.amount.toFixed(2)}</span>
                </div>
                <div className="info-row">
                  <span>Retorno</span>
                  <span className="value positive">+R$ {(pos.amount * (pos.payout / 100)).toFixed(2)}</span>
                </div>
              </div>
              
              <div className="position-timer">
                <Clock size={14} />
                <span>{timers[pos.id] ? formatTime(timers[pos.id]) : '0:00'}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default PositionsPanel
