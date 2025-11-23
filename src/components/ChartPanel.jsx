import { useEffect, useRef, useState } from 'react'
import { createChart } from 'lightweight-charts'
import { Clock } from 'lucide-react'
import './ChartPanel.css'

function ChartPanel({ asset, timeframe, onTimeframeChange }) {
  const chartContainerRef = useRef(null)
  const chartRef = useRef(null)
  const candleSeriesRef = useRef(null)
  const [currentPrice, setCurrentPrice] = useState(getAssetBasePrice(asset))
  const [candleTimer, setCandleTimer] = useState(timeframe * 60)
  const intervalRef = useRef(null)

  // Inicializar gráfico apenas uma vez
  useEffect(() => {
    if (!chartContainerRef.current || chartRef.current) return

    try {
      const chart = createChart(chartContainerRef.current, {
        layout: {
          background: { color: '#131722' },
          textColor: '#d1d4dc',
        },
        grid: {
          vertLines: { color: '#2a2e39' },
          horzLines: { color: '#2a2e39' },
        },
        width: chartContainerRef.current.clientWidth,
        height: chartContainerRef.current.clientHeight,
        timeScale: {
          timeVisible: true,
          secondsVisible: true,
        },
      })

      const candleSeries = chart.addCandlestickSeries({
        upColor: '#26a69a',
        downColor: '#ef5350',
        borderVisible: false,
        wickUpColor: '#26a69a',
        wickDownColor: '#ef5350',
      })

      chartRef.current = chart
      candleSeriesRef.current = candleSeries

      // Gerar e definir candles iniciais
      const initialCandles = generateInitialCandles(50, timeframe, asset)
      candleSeries.setData(initialCandles)

      // Resize handler
      const handleResize = () => {
        if (chartContainerRef.current && chart) {
          chart.applyOptions({
            width: chartContainerRef.current.clientWidth,
            height: chartContainerRef.current.clientHeight,
          })
        }
      }

      window.addEventListener('resize', handleResize)

      return () => {
        window.removeEventListener('resize', handleResize)
        if (chart) {
          chart.remove()
          chartRef.current = null
          candleSeriesRef.current = null
        }
      }
    } catch (error) {
      console.error('Erro ao criar gráfico:', error)
    }
  }, [])

  // Atualizar dados quando mudar timeframe ou ativo
  useEffect(() => {
    if (!candleSeriesRef.current) return
    
    const newCandles = generateInitialCandles(50, timeframe, asset)
    candleSeriesRef.current.setData(newCandles)
    setCandleTimer(timeframe * 60)
    setCurrentPrice(getAssetBasePrice(asset))
  }, [timeframe, asset])

  // Simular atualização de preço
  useEffect(() => {
    if (!candleSeriesRef.current) return

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    let lastTime = Math.floor(Date.now() / 1000)
    const basePrice = getAssetBasePrice(asset)
    let currentCandle = {
      time: lastTime,
      open: basePrice,
      high: basePrice,
      low: basePrice,
      close: basePrice,
    }

    intervalRef.current = setInterval(() => {
      const now = Math.floor(Date.now() / 1000)
      const elapsed = now - lastTime
      const remaining = (timeframe * 60) - (elapsed % (timeframe * 60))
      setCandleTimer(remaining)

      // Simular mudança de preço com volatilidade baseada no ativo
      const volatility = getAssetVolatility(asset)
      const newPrice = currentCandle.close * (1 + (Math.random() - 0.5) * volatility)
      setCurrentPrice(newPrice)

      // Verificar se precisa criar nova vela
      if (elapsed >= timeframe * 60) {
        lastTime = now
        currentCandle = {
          time: now,
          open: newPrice,
          high: newPrice,
          low: newPrice,
          close: newPrice,
        }
        if (candleSeriesRef.current) {
          candleSeriesRef.current.update(currentCandle)
        }
      } else {
        // Atualizar vela atual
        currentCandle.close = newPrice
        currentCandle.high = Math.max(currentCandle.high, newPrice)
        currentCandle.low = Math.min(currentCandle.low, newPrice)
        if (candleSeriesRef.current) {
          candleSeriesRef.current.update(currentCandle)
        }
      }
    }, 1000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [timeframe, asset])

  return (
    <div className="chart-panel">
      <div className="chart-header">
        <div className="chart-info">
          <h2>{asset}</h2>
          <div className="price-display">
            <span className="current-price">{currentPrice.toFixed(5)}</span>
          </div>
        </div>
        
        <div className="chart-controls">
          <div className="timeframe-selector">
            <button
              className={`timeframe-btn ${timeframe === 1 ? 'active' : ''}`}
              onClick={() => onTimeframeChange(1)}
            >
              1 Minuto
            </button>
            <button
              className={`timeframe-btn ${timeframe === 5 ? 'active' : ''}`}
              onClick={() => onTimeframeChange(5)}
            >
              5 Minutos
            </button>
          </div>
          
          <div className="candle-timer">
            <Clock size={16} />
            <span>Próxima vela: {Math.floor(candleTimer / 60)}:{String(candleTimer % 60).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
      
      <div ref={chartContainerRef} className="chart-container" />
    </div>
  )
}

// Obter preço base do ativo
function getAssetBasePrice(asset) {
  const prices = {
    'EURUSD': 1.0850,
    'GBPUSD': 1.2650,
    'USDJPY': 149.50,
    'AUDUSD': 0.6520,
    'USDCAD': 1.3580,
    'BTCUSD': 43250.00,
    'ETHUSD': 2280.00,
    'AAPL': 178.50,
    'GOOGL': 140.25,
    'TSLA': 242.80
  }
  return prices[asset] || 100.00
}

// Obter volatilidade do ativo
function getAssetVolatility(asset) {
  const volatilities = {
    'EURUSD': 0.0008,
    'GBPUSD': 0.001,
    'USDJPY': 0.0015,
    'AUDUSD': 0.001,
    'USDCAD': 0.0009,
    'BTCUSD': 0.01,
    'ETHUSD': 0.012,
    'AAPL': 0.003,
    'GOOGL': 0.004,
    'TSLA': 0.008
  }
  return volatilities[asset] || 0.002
}

// Gerar candles iniciais
function generateInitialCandles(count, timeframe, asset) {
  const now = Math.floor(Date.now() / 1000)
  const candles = []
  let price = getAssetBasePrice(asset)
  const volatility = getAssetVolatility(asset)

  for (let i = count; i > 0; i--) {
    const time = now - (i * timeframe * 60)
    const open = price
    const change = (Math.random() - 0.5) * volatility * 6
    const close = open * (1 + change)
    const high = Math.max(open, close) * (1 + Math.random() * volatility * 2)
    const low = Math.min(open, close) * (1 - Math.random() * volatility * 2)

    candles.push({ time, open, high, low, close })
    price = close
  }

  return candles
}

export default ChartPanel
