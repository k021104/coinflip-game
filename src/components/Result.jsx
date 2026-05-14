function Result ({ result, betAmount }) {
  if (!result) return <div className='result-placeholder' />

  return (
    <div
      className={`result-pill result-${result}`}
      key={`${result}-${Date.now()}`}
    >
      <span className='result-dot' />
      {result === 'win'
        ? `🎉 You won +₹${betAmount}!`
        : `💸 You lost −₹${betAmount}`}
    </div>
  )
}

export default Result
