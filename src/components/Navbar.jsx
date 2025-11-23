import { TrendingUp, Wallet } from 'lucide-react'
import './Navbar.css'

function Navbar({ balance }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo">
          <TrendingUp size={28} />
          <span>Binary Trader Pro</span>
        </div>
      </div>
      
      <div className="nav-right">
        <div className="balance-display">
          <Wallet size={20} />
          <span className="balance-amount">
            R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
