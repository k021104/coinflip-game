function Stats ({ wins, losses, streak }) {
  const total = wins + losses
  const winRate = total > 0 ? Math.round((wins / total) * 100) : null

  const streakLabel =
    streak === 0 ? '—' : streak > 0 ? `🔥 +${streak}` : `❄️ ${streak}`

  return (
    <div className='stats-bar'>
      <div className='stat'>
        <div className='stat-value stat-win'>{wins}</div>
        <div className='stat-label'>Wins</div>
      </div>
      <div className='stat-divider' />
      <div className='stat'>
        <div className='stat-value stat-loss'>{losses}</div>
        <div className='stat-label'>Losses</div>
      </div>
      <div className='stat-divider' />
      <div className='stat'>
        <div className='stat-value'>{streakLabel}</div>
        <div className='stat-label'>Streak</div>
      </div>
      <div className='stat-divider' />
      <div className='stat'>
        <div className='stat-value'>
          {winRate !== null ? `${winRate}%` : '—'}
        </div>
        <div className='stat-label'>Win Rate</div>
      </div>
    </div>
  )
}

export default Stats
