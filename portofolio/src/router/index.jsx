import { createBrowserRouter } from 'react-router'
import App from '../App'
import Layout from '../dashboard/Layout'
import NotFound from '../pages/NotFound'
import DashboardHome from '../dashboard/DashboardHome'
import RequireAuth from '../components/auth/RequireAuth'
import Login from '../pages/Login'
import Portofolio from '../pages/Portofolio'
import Brand from '../dashboard/pages/Brand'
import HeroPage from '../dashboard/pages/HeroPage'
import AboutPage from '../dashboard/pages/AboutPage'
import ContactPage from '../dashboard/pages/ContactPage'
import NavLinksPage from '../dashboard/pages/NavLinksPage'
import Socials from '../dashboard/pages/Socials'
import Skills from '../dashboard/pages/Skills'
import Projects from '../dashboard/pages/Projects'
import Services from '../dashboard/pages/Services'
import Testimonials from '../dashboard/pages/Testimonials'
import Messages from '../dashboard/pages/Messages'

// basename conditional:
// - Dev (import.meta.env.PROD = false): basename '/' -> routes at /login, /dashboard
// - Production (import.meta.env.PROD = true): basename '/Portofolio-EL-Project'
//   -> routes at /Portofolio-EL-Project/login, /Portofolio-EL-Project/dashboard
export const router = createBrowserRouter(
  [
    {
      element: <App />,
      children: [
        { path: '/', element: <Portofolio /> },
        {
          element: <RequireAuth />,
          children: [
            {
              path: '/dashboard',
              element: <Layout />,
              children: [
                { index: true, element: <DashboardHome /> },
                { path: 'brand', element: <Brand /> },
                { path: 'hero', element: <HeroPage /> },
                { path: 'about', element: <AboutPage /> },
                { path: 'contact', element: <ContactPage /> },
                { path: 'navlinks', element: <NavLinksPage /> },
                { path: 'socials', element: <Socials /> },
                { path: 'skills', element: <Skills /> },
                { path: 'projects', element: <Projects /> },
                { path: 'services', element: <Services /> },
                { path: 'testimonials', element: <Testimonials /> },
                { path: 'messages', element: <Messages /> },
              ],
            },
          ],
        },
        { path: '/login', element: <Login /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  {
    basename: import.meta.env.PROD ? '/Portofolio-EL-Project' : '/',
  },
)
