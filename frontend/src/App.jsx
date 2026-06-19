import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import TopicPage from './pages/TopicPage'
import LabPage from './pages/LabPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/topic/:slug" element={<TopicPage />} />
        <Route path="/topic/:slug/:index" element={<LabPage />} />
      </Routes>
    </BrowserRouter>
  )
}
