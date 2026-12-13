import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import useAuthStore from '../store/AuthStore'
import Header from './_components/Header'
import Sidebar from './_components/Sidebar'

function Layout() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-base-200/80 via-base-200/40 to-base-200/80 text-base-content selection:bg-primary/20 selection:text-primary">
      <Sidebar open={sidebarOpen} />
      <div className="flex min-w-0 flex-1 flex-col transition-all duration-300">
        <Header
          user={user}
          onLogout={handleLogout}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout