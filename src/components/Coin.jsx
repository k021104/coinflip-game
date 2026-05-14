function Coin ({ face, isFlipping }) {
  return (
    <div className='coin-container'>
      <div className='coin-scene'>
        <div className={`coin-3d ${isFlipping ? 'flipping' : ''}`}>
          {/* Metallic rim */}
          <div className='coin-rim' />

          {/* Front – Heads */}
          <div className='coin-face front'>
            <svg className='coin-engrave' viewBox='0 0 130 130'>
              <circle
                cx='65'
                cy='65'
                r='58'
                fill='none'
                stroke='rgba(180,100,0,0.25)'
                strokeWidth='1'
              />
              <circle
                cx='65'
                cy='65'
                r='50'
                fill='none'
                stroke='rgba(254,243,199,0.18)'
                strokeWidth='0.6'
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => {
                const rad = (angle * Math.PI) / 180
                const x1 = 65 + 54 * Math.cos(rad)
                const y1 = 65 + 54 * Math.sin(rad)
                const x2 = 65 + 48 * Math.cos(rad)
                const y2 = 65 + 48 * Math.sin(rad)
                return (
                  <line
                    key={angle}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke='rgba(180,100,0,0.3)'
                    strokeWidth='0.8'
                  />
                )
              })}
              <polygon
                points='65,28 68,58 98,58 74,74 82,104 65,88 48,104 56,74 32,58 62,58'
                fill='none'
                stroke='rgba(180,100,0,0.2)'
                strokeWidth='0.7'
              />
            </svg>
            <span className='coin-letter'>{face === 'Heads' ? 'H' : 'T'}</span>
          </div>

          {/* Back – Tails */}
          <div className='coin-face back'>
            <svg className='coin-engrave' viewBox='0 0 130 130'>
              <circle
                cx='65'
                cy='65'
                r='58'
                fill='none'
                stroke='rgba(180,100,0,0.25)'
                strokeWidth='1'
              />
              <circle
                cx='65'
                cy='65'
                r='50'
                fill='none'
                stroke='rgba(254,243,199,0.18)'
                strokeWidth='0.6'
              />
              <circle
                cx='65'
                cy='65'
                r='22'
                fill='none'
                stroke='rgba(180,100,0,0.2)'
                strokeWidth='0.7'
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => {
                const rad = (angle * Math.PI) / 180
                const x1 = 65 + 54 * Math.cos(rad)
                const y1 = 65 + 54 * Math.sin(rad)
                const x2 = 65 + 48 * Math.cos(rad)
                const y2 = 65 + 48 * Math.sin(rad)
                return (
                  <line
                    key={angle}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke='rgba(180,100,0,0.3)'
                    strokeWidth='0.8'
                  />
                )
              })}
            </svg>
            <span className='coin-letter'>{face === 'Heads' ? 'T' : 'H'}</span>
          </div>
        </div>
      </div>
      <div className={`coin-shadow ${isFlipping ? 'shadow-shrink' : ''}`} />
    </div>
  )
}

export default Coin
