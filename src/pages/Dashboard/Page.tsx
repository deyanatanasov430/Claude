import { ActivitiesList } from '../../features/task-planner/ui/ActivitiesList'
import { NotificationsPanel } from '../../features/notifications/ui/NotificationsPanel'
import { KpiCards } from '../../widgets/KpiCards'
import { QuickActions } from '../../widgets/QuickActions'
import { SalesChart } from '../../widgets/SalesChart'

const DashboardPage = () => (
  <>
    <KpiCards />
    <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
      <SalesChart />
      <QuickActions />
    </div>
    <div className="grid gap-4 xl:grid-cols-2">
      <ActivitiesList />
      <NotificationsPanel />
    </div>
  </>
)

export default DashboardPage
