function Buttons ({ onChoice, disabled, isFlipping }) {
  return (
    <div className='buttons-row'>
      <button
        className={`choice-btn btn-heads ${disabled ? 'btn-disabled' : ''}`}
        onClick={() => onChoice('Heads')}
        disabled={disabled}
      >
        {isFlipping ? (
          <span className='btn-spinner' />
        ) : (
          <>
            <span className='btn-icon'>👑</span>
            <span className='btn-main'>Heads</span>
            <span className='btn-sub'>Obverse</span>
          </>
        )}
      </button>

      <button
        className={`choice-btn btn-tails ${disabled ? 'btn-disabled' : ''}`}
        onClick={() => onChoice('Tails')}
        disabled={disabled}
      >
        {isFlipping ? (
          <span className='btn-spinner' />
        ) : (
          <>
            <span className='btn-icon'>⚡</span>
            <span className='btn-main'>Tails</span>
            <span className='btn-sub'>Reverse</span>
          </>
        )}
      </button>
    </div>
  )
}

export default Buttons
