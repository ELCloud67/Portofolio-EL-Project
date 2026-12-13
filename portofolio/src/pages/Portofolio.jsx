import {
  Navbar,
  Hero,
  About,
  Skills,
  Projects,
  Services,
  Testimonials,
  Contact,
  Footer,
} from '../components'
import { useProtofolioData } from '../hooks/usePortofolioData'
import { sendContactMessage } from '../dashboard/pages/Messages'

function Portofolio() {
  const { data, loading, error, retry } = useProtofolioData()

  if (loading && !data) {
    return (
      <main className="grid min-h-screen place-items-center bg-base-100 text-base-content">
        <span className="loading loading-spinner loading-lg text-primary" />
      </main>
    )
  }

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-base-100 text-base-content">
        <div className="max-w-md text-center">
          <h1 className="text-xl font-bold">Data Portofolio gagal dimuat</h1>
          <p className="mt-2 text-sm text-base-content/70">{error.message}</p>
          <button type="button" onClick={retry} className="btn btn-primary mt-5">
            coba lagi
          </button>
        </div>
      </main>
    )
  }

  if (!data) return null

  const {
    brand = { name: 'portofolio', href: '#home' },
    navLinks = [],
    socials = [],
    hero = {},
    about = {},
    skillGroups = [],
    projects = [],
    services = [],
    testimonials = [],
    contact = {},
  } = data

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Navbar brand={brand} links={navLinks} />
      <main>
        <Hero {...hero} socials={socials} />
        <About {...about} />
        <Skills groups={skillGroups} />
        <Projects projects={projects} />
        <Services services={services} />
        <Testimonials items={testimonials} />
        <Contact
          contact={contact}
          socials={socials}
          onSubmit={(formData) => sendContactMessage(formData)}
        />
      </main>
      <Footer brand={brand.name} builtWith="React, Next.js, Tailwindcss" />
    </div>
  )
}

export default Portofolio
