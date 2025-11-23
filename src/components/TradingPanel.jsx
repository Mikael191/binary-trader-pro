import { useState } from 'react'
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import './TradingPanel.css'

function TradingPanel({ asset, timeframe, balance, setBalance, positions, setPositions, history, setHistory }) {
  const [tradeType, setTradeType] = useState('call')
  const [amount, setAmount] = useState(10)
  const [payout, setPayout] = useState(85)

  const handleTrade = () => {
    if (amount > balance) {
      alert('Saldo insuficiente!')
      return
    }

    if (amount < 1) {
      alert('Valor mínimo: R$ 1,00')
      return
    }

    const now = new Date()
    const expiryTime = new Date(now.getTime() + timeframe * 60 * 1000)
    const entryPrice = Math.random() * 2 // Simulação

    const newPosition = {
      id: Date.now(),
      asset,
      type: tradeType,
      amount,
      entryPrice,
      expiryTime,
      timeframe,
      payout,
      status: 'open',
      openTime: now
    }

    setBalance(prev => prev - amount)
    setPositions(prev => [...prev, newPosition])

    // Auto-fechar após expiração
    setTimeout(() => {
      closePosition(newPosition.id)
    }, timeframe * 60 * 1000)
  }

  const closePosition = (positionId) => {
    setPositions(prev => {
      const position = prev.find(p => p.id === positionId)
      if (!position) return prev

      const exitPrice = Math.random() * 2 // Simulação
      const isWin = position.type === 'call' ? exitPrice > position.entryPrice : exitPrice < position.entryPrice
      
      const result = {
        ...position,
        exitPrice,
        status: isWin ? 'win' : 'loss',
        closeTime: new Date(),
        profit: isWin ? position.amount * (position.payout / 100) : -position.amount
      }

      if (isWin) {
        setBalance(prev => prev + position.amount + (position.amount * (position.payout / 100)))
      }

      setHistory(prev => [result, ...prev])
      return prev.filter(p => p.id !== positionId)
    })
  }

  return (
    <div className="trading-panel">
      <div className="panel-header">
        <h3>Negociar</h3>
      </div>

      <div className="trade-tabs">
        <button
          className={`trade-tab call ${tradeType === 'call' ? 'active' : ''}`}
          onClick={() => setTradeType('call')}
        >
          <TrendingUp size={20} />
          <span>CALL (Alta)</span>
        </button>
        <button
          className={`trade-tab put ${tradeType === 'put' ? 'active' : ''}`}
          onClick={() => setTradeType('put')}
        >
          <TrendingDown size={20} />
          <span>PUT (Baixa)</span>
        </button>
      </div>

      <div className="trade-form">
        <div className="form-group">
          <label>Valor da Operação</label>
          <div className="amount-input">
            <DollarSign size={18} />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              min="1"
              step="1"
            />
          </div>
          <div className="quick-amounts">
            {[10, 25, 50, 100].map(val => (
              <button
                key={val}
                className="quick-amount-btn"
                onClick={() => setAmount(val)}
              >
                R$ {val}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Tempo de Expiração</label>
          <div className="expiry-display">
            <span>{timeframe} Minuto{timeframe > 1 ? 's' : ''}</span>
          </div>
        </div>

        <div className="form-group">
          <label>Retorno (Payout)</label>
          <div className="payout-display">
            <span className="payout-value">{payout}%</span>
          </div>
        </div>

        <div className="trade-summary">
          <div className="summary-row">
            <span>Investimento</span>
            <span className="summary-value">R$ {amount.toFixed(2)}</span>
          </div>
          <div className="summary-row profit">
            <span>Lucro Potencial</span>
            <span className="summary-value positive">
              +R$ {(amount * (payout / 100)).toFixed(2)}
            </span>
          </div>
          <div className="summary-row total">
            <span>Retorno Total</span>
            <span className="summary-value">
              R$ {(amount + amount * (payout / 100)).toFixed(2)}
            </span>
          </div>
        </div>

        <button
          className={`execute-btn ${tradeType}`}
          onClick={handleTrade}
          disabled={amount > balance || amount < 1}
        >
          {tradeType === 'call' ? (
            <><TrendingUp size={20} /> COMPRAR CALL</>
          ) : (
            <><TrendingDown size={20} /> COMPRAR PUT</>
          )}
        </button>
      </div>
    </div>
  )
}

export default TradingPanel
