import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { Menu, User } from 'lucide-react'
import ThemeToggle from '../../components/ThemeToggle'
import useAuthStore from '../../store/AuthStore'

function Header({ user, onLogout, onToggleSidebar }) {
  const updateProfile = useAuthStore((state) => state.updateProfile)
  const [open, setOpen] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (open) {
      setName(user?.name || '')
      setEmail(user?.email || '')
      setCurrentPassword('')
      setNewPassword('')
      setError('')
      setSuccess('')
    }
  }, [open, user?.name, user?.email])

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      await updateProfile({ name, email, currentPassword, newPassword })
      setSuccess('Profil berhasil diperbaharui')
      setCurrentPassword('')
      setNewPassword('')
    } catch (saveError) {
      setError(saveError.message || 'Gagal memperbaharui profil')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="navbar bg-base-100 border-b border-base-300">
      <div className="navbar-start">
        <button
          type="button"
          className="btn btn-ghost btn-square"
          onClick={onToggleSidebar}
        >
          <Menu className="size-5" />
        </button>
        <span className="font-medium">{user?.name || 'Dashboard'}</span>
      </div>
      <div className="navbar-end">
        <ThemeToggle />
        <button type="button" className="btn btn-ghost" onClick={() => setOpen(true)}>
          <User className="size-4" />
          Akun
        </button>
        <Link to="/" className="btn btn-ghost">
          Lihat situs
        </Link>
        <button type="button" className="btn btn-outline" onClick={onLogout}>
          Logout
        </button>
      </div>
      {open ? (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-lg font-bold">Edit akun</h3>
            <p className="mt-1 text-sm text-base-content/60">
              Ubah nama, email, dan password baru (opsional)
            </p>
            <form className="mt-4 space-y-3 text-gray-500" onSubmit={handleSubmit}>
              <fieldset className="fieldset">
                <label className="label" htmlFor="account-name">Nama</label>
                <input
                  id="account-name"
                  className="input w-full"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="account-email">Email</label>
                <input
                  id="account-email"
                  type="email"
                  className="input w-full"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="current-password">Password saat ini</label>
                <input
                  id="current-password"
                  type="password"
                  className="input w-full"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="wajib jika ganti password"
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="new-password">Password baru</label>
                <input
                  id="new-password"
                  type="password"
                  className="input w-full"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="kosongkan jika tidak diganti"
                />
              </fieldset>
              {error ? (
                <div className="alert alert-error text-sm" role="alert">
                  <span>{error}</span>
                </div>
              ) : null}
              {success ? (
                <div className="alert alert-success text-sm" role="status">
                  <span>{success}</span>
                </div>
              ) : null}
              <div className="modal-action">
                <button type="button" className="btn" onClick={() => setOpen(false)}>Tutup</button>
                <button type="submit" disabled={saving}>
                  {saving ? <span className="loading loading-spinner" /> : null}
                  Simpan
                </button>
              </div>
            </form>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button type="button" onClick={() => setOpen(false)}>Close</button>
          </form>
        </dialog>
      ) : null}
    </div>
  )
}

export default Header