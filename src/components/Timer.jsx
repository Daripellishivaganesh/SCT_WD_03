export default function Timer({ secondsLeft, totalSeconds = 300 }) {
  const isLow = secondsLeft <= 15
  const radius = 24
  const strokeWidth = 4
  const circumference = 2 * Math.PI * radius
  
  // Prevent division by zero
  const safeTotal = totalSeconds > 0 ? totalSeconds : 1
  const percentage = Math.max(0, Math.min(1, secondsLeft / safeTotal))
  const strokeDashoffset = circumference * (1 - percentage)

  return (
    <div className="circular-timer-container" aria-live="polite">
      <svg className="circular-timer-svg" viewBox="0 0 60 60">
        {/* Background Circle */}
        <circle
          className="timer-circle-bg"
          cx="30"
          cy="30"
          r={radius}
        />
        {/* Foreground Animated Fill */}
        <circle
          className={`timer-circle-fill ${isLow ? 'timer-low' : ''}`}
          cx="30"
          cy="30"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      {/* Time in center */}
      <span className="timer-text-center" style={{ color: isLow ? '#ef4444' : 'var(--heading)' }}>
        {secondsLeft}
      </span>
    </div>
  )
}
