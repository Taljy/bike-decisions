import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Bike,
  MapPin,
  Activity,
  BarChart2,
  Map,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react'
import { Button } from './ui/button'

const NAV = [
  { to: '/', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/bikes', label: 'Bikes', Icon: Bike },
  { to: '/spots', label: 'Spots', Icon: MapPin },
  { to: '/sessions', label: 'Sessions', Icon: Activity },
  { to: '/compare', label: 'Vergleich', Icon: BarChart2 },
  { to: '/trips', label: 'Trips', Icon: Map },
]

interface LayoutProps {
  children: React.ReactNode
  dark: boolean
  onToggleDark: () => void
}

export function Layout({ children, dark, onToggleDark }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = (
    <nav className="flex flex-col gap-1 p-3">
      {NAV.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
            }`
          }
          onClick={() => setMobileOpen(false)}
        >
          <Icon className="h-4 w-4 shrink-0" />
          {label}
        </NavLink>
      ))}
    </nav>
  )

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Desktop sidebar */}
      <aside className="hidden w-52 shrink-0 border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 md:flex md:flex-col">
        <div className="flex items-center gap-2 border-b border-gray-200 px-4 py-4 dark:border-gray-700">
          <Bike className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-gray-900 dark:text-gray-100">BikeDecisions</span>
        </div>
        <div className="flex-1 overflow-y-auto">{navItems}</div>
        <div className="border-t border-gray-200 p-3 dark:border-gray-700">
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={onToggleDark}>
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {dark ? 'Light Mode' : 'Dark Mode'}
          </Button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900 md:hidden">
        <div className="flex items-center gap-2">
          <Bike className="h-5 w-5 text-blue-600" />
          <span className="font-semibold dark:text-gray-100">BikeDecisions</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onToggleDark}>
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-14 w-52 bg-white dark:bg-gray-900">{navItems}</div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-4 pt-16 md:p-6 md:pt-6">{children}</main>
    </div>
  )
}
