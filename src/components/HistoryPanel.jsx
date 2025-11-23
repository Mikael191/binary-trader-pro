import { CheckCircle, XCircle } from 'lucide-react'
import './HistoryPanel.css'

function HistoryPanel({ history }) {
  const stats = {
    wins: history.filter(h => h.status === 'win').length,
    losses: history.filter(h => h.status === 'loss').length,
    total: history.length,
    profit: history.reduce((sum, h) => sum + (h.profit || 0), 0)
  }

  const winRate = stats.total > 0 ? (stats.wins / stats.total * 100).toFixed(1) : 0

  return (
    <div className="history-panel">
      <div className="history-header">
        <h3>Histórico de Operações</h3>
        <div className="stats-summary">
          <div className="stat-item">
            <span className="stat-label">Win Rate</span>
            <span className={`stat-value ${winRate >= 50 ? 'positive' : 'negative'}`}>{winRate}%</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Lucro</span>
            <span className={`stat-value ${stats.profit >= 0 ? 'positive' : 'negative'}`}>
              R$ {stats.profit.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="history-table">
        {history.length === 0 ? (
          <div className="empty-state">Nenhuma operação finalizada</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Horário</th>
                <th>Ativo</th>
                <th>Tipo</th>
                <th>Valor</th>
                <th>Resultado</th>
                <th>Lucro</th>
              </tr>
            </thead>
            <tbody>
              {history.slice(0, 20).map((item, index) => (
                <tr key={index} className={item.status}>
                  <td>{item.closeTime.toLocaleTimeString('pt-BR')}</td>
                  <td>{item.asset}</td>
                  <td className={item.type}>{item.type.toUpperCase()}</td>
                  <td>R$ {item.amount.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${item.status}`}>
                      {item.status === 'win' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                      {item.status === 'win' ? 'Ganho' : 'Perda'}
                    </span>
                  </td>
                  <td className={item.profit >= 0 ? 'positive' : 'negative'}>
                    {item.profit >= 0 ? '+' : ''}R$ {item.profit.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default HistoryPanel
