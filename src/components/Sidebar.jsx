import { useState } from 'react'
import { Search } from 'lucide-react'
import './Sidebar.css'

const assets = [
  { symbol: 'EURUSD', name: 'EUR/USD', price: 1.0850, change: 0.12 },
  { symbol: 'GBPUSD', name: 'GBP/USD', price: 1.2650, change: -0.08 },
  { symbol: 'USDJPY', name: 'USD/JPY', price: 149.50, change: 0.25 },
  { symbol: 'AUDUSD', name: 'AUD/USD', price: 0.6520, change: 0.15 },
  { symbol: 'USDCAD', name: 'USD/CAD', price: 1.3580, change: -0.05 },
  { symbol: 'BTCUSD', name: 'Bitcoin', price: 43250.00, change: 2.5 },
  { symbol: 'ETHUSD', name: 'Ethereum', price: 2280.00, change: 1.8 },
  { symbol: 'AAPL', name: 'Apple Inc', price: 178.50, change: -0.3 },
  { symbol: 'GOOGL', name: 'Alphabet', price: 140.25, change: 0.7 },
  { symbol: 'TSLA', name: 'Tesla', price: 242.80, change: -1.2 }
]

function Sidebar({ selectedAsset, onSelectAsset }) {
  const [search, setSearch] = useState('')

  const filteredAssets = assets.filter(asset =>
    asset.symbol.toLowerCase().includes(search.toLowerCase()) ||
    asset.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Ativos</h3>
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Buscar ativo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      
      <div className="assets-list">
        {filteredAssets.map(asset => (
          <div
            key={asset.symbol}
            className={`asset-item ${selectedAsset === asset.symbol ? 'active' : ''}`}
            onClick={() => onSelectAsset(asset.symbol)}
          >
            <div className="asset-header">
              <span className="asset-symbol">{asset.symbol}</span>
              <span className={`asset-price ${asset.change >= 0 ? 'positive' : 'negative'}`}>
                {asset.price.toFixed(2)}
              </span>
            </div>
            <div className="asset-info">
              <span className="asset-name">{asset.name}</span>
              <span className={`asset-change ${asset.change >= 0 ? 'positive' : 'negative'}`}>
                {asset.change >= 0 ? '+' : ''}{asset.change}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar
