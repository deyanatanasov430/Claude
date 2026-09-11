import { LeadsTable } from '../../features/lead-management/ui/LeadsTable'
import { CreateDealFromLead } from '../../processes/create-deal-from-lead/ui/CreateDealFromLead'

const LeadsPage = () => (
  <div className="space-y-4">
    <LeadsTable />
    <CreateDealFromLead />
  </div>
)

export default LeadsPage
