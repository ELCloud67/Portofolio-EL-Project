import { NavLink, Link } from 'react-router'
import { sidebarItems } from '../constant'

function Sidebar({ open }) {
  const asideClass = open
    ? 'w-64 overflow-hidden transition-all duration-300 ease-in-out'
    : 'w-0 overflow-hidden transition-all duration-300 ease-in-out'

  return (
    <aside className={asideClass}>
      <div className="flex min-h-full w-64 flex-col bg-base-100">
        <div className="navbar border-b border-base-300">
          <Link to="/dashboard" className="text-lg font-bold">
            Dashboard
          </Link>
        </div>
        <ul className="menu w-full">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.to} className="w-full">
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive ? 'w-full bg-red-200' : 'w-full'
                  }
                >
                  <Icon className="size-4" />
                  {item.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
