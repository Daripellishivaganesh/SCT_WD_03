import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BackgroundAnimation from '../components/BackgroundAnimation'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Categories from '../pages/Categories'
import CreateQuiz from '../pages/CreateQuiz'
import Quiz from '../pages/Quiz'
import Results from '../pages/Results'
import Dashboard from '../pages/Dashboard'
import Leaderboard from '../pages/Leaderboard'
import Profile from '../pages/Profile'
import Settings from '../pages/Settings'
import Bookmarks from '../pages/Bookmarks'

function Layout() {
  return (
    <>
      <BackgroundAnimation />
      <div className="app-shell">
        <Navbar />
        <motion.main className="app-main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </>
  )
}

export default function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/create-quiz" element={<CreateQuiz />} />
          <Route path="/quiz/:categorySlug" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}
