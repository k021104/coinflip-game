import { useState, useCallback } from 'react'
import './style/main.css'
import Coin from './components/Coin'
import Balance from './components/Balance'
import BetSelector from './components/BetSelector'
import Buttons from './components/Buttons'
import Result from './components/Result'
import Stats from './components/Stats'

function App () {
  const [coinFace, setCoinFace] = useState('Heads')
  const [balance, setBalance] = useState(1000)  
  const [betAmount, setBetAmount] = useState(100)
  const [result, setResult] = useState(null) // null | 'win' | 'lose'
  const [isFlipping, setIsFlipping] = useState(false)
  const [wins, setWins] = useState(0)
  const [losses, setLosses] = useState(0)
  const [streak, setStreak] = useState(0)
  const [balanceFlash, setBalanceFlash] = useState(null) // 'win' | 'lose' | null

  const handleChoice = useCallback(
    choice => {
      if (isFlipping || balance < betAmount) return

      setIsFlipping(true)
      setResult(null)

      setTimeout(() => {
        const outcome = Math.random() < 0.5 ? 'Heads' : 'Tails'
        const won = choice === outcome

        setCoinFace(outcome)
        setResult(won ? 'win' : 'lose')

        if (won) {
          setBalance(prev => prev + betAmount)
          setWins(prev => prev + 1)
          setStreak(prev => (prev >= 0 ? prev + 1 : 1))
          setBalanceFlash('win')
        } else {
          setBalance(prev => prev - betAmount)
          setLosses(prev => prev + 1)
          setStreak(prev => (prev <= 0 ? prev - 1 : -1))
          setBalanceFlash('lose')
        }

        setTimeout(() => setBalanceFlash(null), 700)
        setIsFlipping(false)
      }, 1400)
    },
    [isFlipping, balance, betAmount]
  )

  return (
    <div className='app'>
      <div className='bg-mesh' />
      <div className='grid-overlay' />

      <div className='game-card'>
        <div className='card-header'>
          <div className='logo-row'>
            <span className='live-dot' />
            <span className='logo-text'>FLIP & WIN</span>
          </div>
          <div className='network-pill'>QUICK TOSS</div>
        </div>

        <Balance balance={balance} betAmount={betAmount} flash={balanceFlash} />

        <div className='coin-area'>
          <Coin face={coinFace} isFlipping={isFlipping} />
        </div>

        <BetSelector
          betAmount={betAmount}
          onChange={setBetAmount}
          disabled={isFlipping}
          balance={balance}
        />

        <Buttons
          onChoice={handleChoice}
          disabled={isFlipping || balance < betAmount}
          isFlipping={isFlipping}
        />

        <Result result={result} betAmount={betAmount} />

        <Stats wins={wins} losses={losses} streak={streak} />
      </div>
    </div>
  )
}

export default App
