import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { MessengerProvider } from './context/MessengerContext'
import LoginPage from './pages/Login'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Friends from './pages/Friends'
import Watch from './pages/Watch'
import WatchVideoDetail from './pages/WatchVideoDetail'
import LivePage from './pages/Live'
import JobBoard from './pages/JobBoard'
import Events from './pages/Events'
import AIContent from './pages/AIContent'
import Marketplace from './pages/Marketplace'
import MarketplaceItemDetail from './pages/MarketplaceItemDetail'
import Groups from './pages/Groups'
import GroupDetail from './pages/GroupDetail'
import MessagesPage from './pages/Messages'
import NotificationsPage from './pages/Notifications'
import Settings from './pages/Settings'
import PagesPage from './pages/Pages'
import PageDetail from './pages/PageDetail'
import ChatBox from './components/messenger/ChatBox'
import BottomNav from './components/layout/BottomNav'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <MessengerProvider userId={user?.id || ''}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/news" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/friends" element={<ProtectedRoute><Friends /></ProtectedRoute>} />
        <Route path="/watch" element={<ProtectedRoute><Watch /></ProtectedRoute>} />
        <Route path="/watch/:id" element={<ProtectedRoute><WatchVideoDetail /></ProtectedRoute>} />
        <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
        <Route path="/marketplace/:id" element={<ProtectedRoute><MarketplaceItemDetail /></ProtectedRoute>} />
        <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
        <Route path="/groups/:id" element={<ProtectedRoute><GroupDetail /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/pages" element={<ProtectedRoute><PagesPage /></ProtectedRoute>} />
        <Route path="/pages/:id" element={<ProtectedRoute><PageDetail /></ProtectedRoute>} />
        <Route path="/live" element={<ProtectedRoute><LivePage /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute><JobBoard /></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path="/ai" element={<ProtectedRoute><AIContent /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BottomNav />
      <ChatBox />
    </MessengerProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
