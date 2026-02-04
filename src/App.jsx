import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Schedule from './pages/Schedule'
import Register from './pages/Register'
import Attendance from './pages/Attendance'
import Dashboard from './pages/Dashboard'
import Certificates from './pages/Certificates'
import Feedback from './pages/Feedback'
import Quiz from './pages/Quiz'
import Content from './pages/Content'
import FAQ from './pages/FAQ'
import EventManage from './pages/EventManage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="register" element={<Register />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="content" element={<Content />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="admin" element={<EventManage />} />
      </Route>
    </Routes>
  )
}
