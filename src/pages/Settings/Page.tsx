import { useTheme } from '../../app/providers/theme-provider'
import { Button } from '../../shared/ui'

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-semibold text-slate-900">Settings</h2>
      <p className="mt-1 text-sm text-slate-600">Theme, role preferences and interface options.</p>
      <Button className="mt-4" onClick={toggleTheme} variant="secondary">
        Current theme: {theme}
      </Button>
    </section>
  )
}

export default SettingsPage
