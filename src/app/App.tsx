import { AppProviders } from './providers/app-providers'
import { AppRouterProvider } from './providers/router-provider'

const App = () => (
  <AppProviders>
    <AppRouterProvider />
  </AppProviders>
)

export default App
