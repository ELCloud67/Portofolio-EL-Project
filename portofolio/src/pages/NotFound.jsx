import { Link } from 'react-router'

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-base-100 px-6 text-base-content">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold">Halaman tidak ditemukan</h1>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/" className="btn btn-primary rounded-full">
            Ke portofolio
          </Link>
          <Link to="/login" className="btn btn-outline rounded-full">
            Ke login
          </Link>
        </div>
      </div>
    </main>
  )
}

export default NotFound
