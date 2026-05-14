function Balance ({ balance, betAmount, flash }) {
  return (
    <div className='balance-panel'>
      <div className='balance-left'>
        <div className='balance-label'>Total BALANCE</div>
        <div className={`balance-amount ${flash ? `flash-${flash}` : ''}`}>
          ₹ {balance.toLocaleString('en-IN')}
        </div>
        <div className='balance-sub'>
          Bet: <span className='bet-highlight'>₹{betAmount}</span> per flip
        </div>
      </div>
      <div className='balance-icon-wrap'>
        <svg width='36' height='36' viewBox='0 0 36 36' fill='none'>
          <circle cx='18' cy='18' r='16' fill='url(#coinGrad)' />
          <circle
            cx='18'
            cy='18'
            r='12'
            fill='none'
            stroke='rgba(180,100,0,0.4)'
            strokeWidth='1'
          />
          <text
            x='18'
            y='23'
            textAnchor='middle'
            fill='rgba(120,60,0,0.8)'
            fontSize='13'
            fontWeight='800'
          >
            ₹
          </text>
          <defs>
            <radialGradient id='coinGrad' cx='35%' cy='30%'>
              <stop offset='0%' stopColor='#fef3c7' />
              <stop offset='40%' stopColor='#fbbf24' />
              <stop offset='100%' stopColor='#92400e' />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}

export default Balance
