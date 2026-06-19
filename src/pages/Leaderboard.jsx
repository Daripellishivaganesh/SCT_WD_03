import { useMemo } from 'react'
import LeaderboardTable from '../components/LeaderboardTable'
import { useQuiz } from '../context/QuizContext'

export default function Leaderboard() {
  const { leaderboard } = useQuiz()
  const entries = useMemo(() => leaderboard || [], [leaderboard])

  return (
    <div className="page-frame">
      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow">Leaderboard</span>
          <h1>Leaderboard</h1>
          <p>Your top local attempts.</p>
        </div>
        
        {entries.length === 0 ? (
          <div className="hero-loading" style={{ minHeight: '180px' }}>
            <span className="eyebrow">Empty</span>
            <h2>No attempts recorded yet</h2>
            <p className="muted-copy" style={{ marginTop: '8px' }}>
              Your quiz scores will be listed here after you complete a session.
            </p>
          </div>
        ) : (
          <LeaderboardTable entries={entries} />
        )}
      </section>
    </div>
  )
}
