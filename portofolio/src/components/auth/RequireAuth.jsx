import { Navigate, Outlet } from 'react-router'
import useAuthStore from '../../store/AuthStore'

function RequireAuth() {
  const status = useAuthStore((state) => state.status)

  if (status === 'unknown') {
    return (
      <main className="grid min-h-screen place-items-center bg-base-100">
        <span
          className="loading loading-spinner loading-lg text-primary"
          aria-label="memeriksa sesi"
        />
      </main>
    )
  }

  if (status !== 'authenticated') {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default RequireAuth
