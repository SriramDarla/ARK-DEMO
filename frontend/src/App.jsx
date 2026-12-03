import { useEffect, useState } from 'react'
import { AuthProvider } from './auth.jsx'
import { VoiceProvider } from './voice.jsx'
import Sidebar from './components/Sidebar.jsx'
import Landing from './pages/Landing.jsx'
import Resume from './pages/Resume.jsx'
import Vault from './pages/Vault.jsx'
import Interview from './pages/Interview.jsx'
import InterviewHistory from './pages/InterviewHistory.jsx'
import Progress from './pages/Progress.jsx'
import CodeMode from './pages/CodeMode.jsx'
import Observability from './pages/Observability.jsx'
import Courses from './pages/Courses.jsx'
import Login from './pages/Login.jsx'
import Hackathons from './pages/Hackathons.jsx'
import Jobs from './pages/Jobs.jsx'
import Applications from './pages/Applications.jsx'
import Whackiest from './pages/Whackiest.jsx'

export const ROUTES = {
  home: Landing,
  resume: Resume,
  vault: Vault,
  interview: Interview,
  interviews: InterviewHistory,
  progress: Progress,
  codemode: CodeMode,
  observability: Observability,
  courses: Courses,
  hackathons: Hackathons,
  jobs: Jobs,
  applications: Applications,
  whackiest: Whackiest,
  login: Login,
}
const read = () => (location.hash.slice(1) in ROUTES ? location.hash.slice(1) : 'home')

export default function App() {
  const [page, setPage] = useState(read)
  const [visited, setVisited] = useState(() => [read()])
  useEffect(() => {
    const f = () => {
      const next = read()
      setPage(next)
      setVisited((prev) => (prev.includes(next) ? prev : [...prev, next]))
    }
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  const go = (p) => {
    location.hash = p
  }
  return (
    <AuthProvider>
      <VoiceProvider onNavigate={go}>
        <div className="shell">
          <Sidebar page={page} />
          <main className="stage">
            {visited.map((id) => {
              const Page = ROUTES[id]
              return (
                <div key={id} style={{ display: id === page ? 'contents' : 'none' }}>
                  <Page go={go} />
                </div>
              )
            })}
          </main>
        </div>
      </VoiceProvider>
    </AuthProvider>
  )
}
