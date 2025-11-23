import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ChartPanel from './components/ChartPanel'
import TradingPanel from './components/TradingPanel'
import PositionsPanel from './components/PositionsPanel'
import HistoryPanel from './components/HistoryPanel'

function App() {
  const [balance, setBalance] = useState(10000)
  const [selectedAsset, setSelectedAsset] = useState('EURUSD')
  const [timeframe, setTimeframe] = useState(1)
  const [positions, setPositions] = useState([])
  const [history, setHistory] = useState([])

  return (
    <div className="app">
      <Navbar balance={balance} />
      <div className="main-container">
        <Sidebar 
          selectedAsset={selectedAsset}
          onSelectAsset={setSelectedAsset}
        />
        <div className="center-content">
          <ChartPanel 
            asset={selectedAsset}
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
          />
          <HistoryPanel 
            history={history}
            positions={positions}
          />
        </div>
        <div className="right-content">
          <TradingPanel 
            asset={selectedAsset}
            timeframe={timeframe}
            balance={balance}
            setBalance={setBalance}
            positions={positions}
            setPositions={setPositions}
            history={history}
            setHistory={setHistory}
          />
          <PositionsPanel 
            positions={positions}
            setPositions={setPositions}
            setBalance={setBalance}
            setHistory={setHistory}
          />
        </div>
      </div>
    </div>
  )
}

export default App
