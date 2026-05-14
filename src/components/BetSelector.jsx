const BET_OPTIONS = [50, 100, 250, 500]

function BetSelector ({ betAmount, onChange, disabled, balance }) {
  return (
    <div className='bet-selector'>
      <span className='bet-selector-label'>BET</span>
      <div className='bet-chips-row'>
        {BET_OPTIONS.map(val => (
          <button
            key={val}
            className={`bet-chip ${betAmount === val ? 'active' : ''} ${
              balance < val ? 'cant-afford' : ''
            }`}
            onClick={() => !disabled && onChange(val)}
            disabled={disabled}
          >
            ₹{val}
          </button>
        ))}
      </div>
    </div>
  )
}

export default BetSelector
