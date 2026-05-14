import React from 'react'

function Controls ({ choice, setChoice, flipCoin, bet, setBet }) {
  return (
    <div>
      {/* CHOICE */}
      <div className='choice-group'>
        <button
          className={`choice-btn ${choice === 'Heads' ? 'active' : ''}`}
          onClick={() => setChoice('Heads')}
        >
          Heads
        </button>

        <button
          className={`choice-btn ${choice === 'Tails' ? 'active' : ''}`}
          onClick={() => setChoice('Tails')}
        >
          Tails
        </button>
      </div>

      {/* BET */}
      <div className='bet-box'>
        <input
          type='number'
          value={bet}
          onChange={e => setBet(Number(e.target.value))}
          placeholder='Enter bet amount'
        />
      </div>

      {/* ACTION */}
      <button className='flip-btn' onClick={flipCoin}>
        Flip Coin
      </button>
    </div>
  )
}

export default Controls
