export default function ProgressBar({ value }) {
  return (
    <div className="progress-shell" aria-hidden="true">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  )
}
