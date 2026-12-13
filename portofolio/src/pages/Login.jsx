import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import useAuthStore from '../store/AuthStore'

function Login() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const status = useAuthStore((state) => state.status)
  const error = useAuthStore((state) => state.error)
  const login = useAuthStore((state) => state.login)
  const clearError = useAuthStore((state) => state.clearError)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (status === 'unknown') {
    return (
      <main className="grid min-h-screen place-items-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </main>
    )
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    try {
      await login({ email, password })
      navigate('/dashboard', { replace: true })
    } catch {
      // error sudah disimpan di AuthStore
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-base-300 shadow-xl md:grid-cols-2">
        <div className="hidden flex-col justify-between border-r border-base-300 p-10 md:flex">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Portofolio
          </p>
          <div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight">
              Selamat datang kembali
            </h2>
          </div>
          <p className="text-sm text-base-content/60">Ali Akbar</p>
        </div>
        <form className="card-body gap-4 p-8 sm:p-10" onSubmit={handleSubmit}>
          <div className="mb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">Login</h1>
            <p className="mt-2 text-sm text-base-content/60">
              Gunakan email dan password anda
            </p>
          </div>
          <fieldset className="fieldset">
            <label className="label" htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => {
                clearError()
                setEmail(event.target.value)
              }}
              className="input w-full"
              placeholder="nama@email.com"
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => {
                clearError()
                setPassword(event.target.value)
              }}
              className="input w-full"
              placeholder="password"
            />
          </fieldset>
          {error ? (
            <div role="alert" className="alert alert-error text-sm">
              <span>{error}</span>
            </div>
          ) : null}
          <button
            type="submit"
            className="btn btn-primary btn-block mt-2 rounded-full shadow-lg shadow-primary/30"
            disabled={submitting}
          >
            {submitting ? <span className="loading loading-spinner" /> : null}
            Masuk
          </button>
          <Link
            to="/"
            className="link link-hover text-center text-sm text-base-content/60"
          >
            kembali ke portofolio
          </Link>
        </form>
      </div>
    </main>
  )
}

export default Login
