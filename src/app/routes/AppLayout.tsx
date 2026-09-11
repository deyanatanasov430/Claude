import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../providers/auth-provider'
import { useTheme } from '../providers/theme-provider'
import { APP_NAME, NAV_ITEMS } from '../../shared/config/constants'
import { Button, Drawer } from '../../shared/ui'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

const Navigation = ({ onNavigate }: { onNavigate?: () => void }) => (
  <nav className="flex flex-col gap-1">
    {NAV_ITEMS.map((item) => (
      <NavLink className={navLinkClass} key={item.path} onClick={onNavigate} to={item.path}>
        {item.label}
      </NavLink>
    ))}
  </nav>
)

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
          <div className="flex items-center gap-2">
            <button className="rounded-lg border px-2 py-1 md:hidden" onClick={() => setMobileOpen(true)} type="button">
              ☰
            </button>
            <p className="text-lg font-bold">{APP_NAME}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={toggleTheme} variant="ghost">
              {theme === 'light' ? 'Dark' : 'Light'}
            </Button>
            <span className="hidden text-sm text-slate-500 sm:inline">{user?.name ?? 'Guest'}</span>
            <Button
              onClick={() => {
                signOut()
                navigate('/auth')
              }}
              variant="secondary"
            >
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[220px_1fr] lg:px-6">
        <aside className="hidden rounded-2xl border border-slate-200 bg-white p-3 md:block dark:border-slate-700 dark:bg-slate-800">
          <Navigation />
        </aside>
        <main className="space-y-6">
          <Outlet />
        </main>
      </div>

      <Drawer onClose={() => setMobileOpen(false)} open={mobileOpen}>
        <div className="mb-4 flex items-center justify-between">
          <p className="font-semibold">Menu</p>
          <button className="text-slate-500" onClick={() => setMobileOpen(false)} type="button">
            ✕
          </button>
        </div>
        <Navigation onNavigate={() => setMobileOpen(false)} />
      </Drawer>
    </div>
  )
}
