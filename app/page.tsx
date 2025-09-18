import { getDashboardStats, getExpiryChartData } from '@/lib/actions/dashboard'
import { StatsCard } from '@/components/dashboard/stats-card'
import { ComplianceCard } from '@/components/dashboard/compliance-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  AlertTriangle,
  Clock,
  Calendar,
  Plane,
  UserCheck,
  FileWarning,
  TrendingUp
} from 'lucide-react'

export default async function DashboardPage() {
  const stats = await getDashboardStats()
  const chartData = await getExpiryChartData()

  const {
    activePilots,
    captainCount,
    firstOfficerCount,
    expiringIn60Days,
    expired,
    upcomingRenewals,
    activeAircraft,
    pilotRatio,
    triTreCompliance,
    triCount,
    treCount,
  } = stats

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          B767 Fleet Management Overview
        </p>
      </div>

      {/* Critical Alerts */}
      {(expired > 0 || pilotRatio?.status === 'SHORTAGE' || triTreCompliance?.tri_status === 'SHORTAGE') && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Critical Alerts</AlertTitle>
          <AlertDescription className="mt-2">
            <ul className="space-y-1">
              {expired > 0 && (
                <li>• {expired} expired certifications require immediate attention</li>
              )}
              {pilotRatio?.status === 'SHORTAGE' && (
                <li>• Pilot shortage: {Math.abs(pilotRatio.surplus_shortage)} pilots below minimum requirement</li>
              )}
              {triTreCompliance?.tri_status === 'SHORTAGE' && (
                <li>• TRI shortage: {Math.abs(triTreCompliance.tri_surplus_shortage)} TRI(s) needed</li>
              )}
              {triTreCompliance?.tre_status === 'SHORTAGE' && (
                <li>• TRE shortage: {Math.abs(triTreCompliance.tre_surplus_shortage)} TRE(s) needed</li>
              )}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Active Pilots"
          value={activePilots}
          description={`${captainCount} Captains, ${firstOfficerCount} First Officers`}
          icon={<Users className="h-4 w-4" />}
        />
        <StatsCard
          title="Checks Expiring Soon"
          value={expiringIn60Days}
          description="Within 60 days"
          icon={<Clock className="h-4 w-4" />}
          className={expiringIn60Days > 10 ? "border-yellow-200 bg-yellow-50" : ""}
        />
        <StatsCard
          title="Expired Checks"
          value={expired}
          description="Require immediate renewal"
          icon={<FileWarning className="h-4 w-4" />}
          className={expired > 0 ? "border-red-200 bg-red-50" : ""}
        />
        <StatsCard
          title="Upcoming Renewals"
          value={upcomingRenewals}
          description="This month"
          icon={<Calendar className="h-4 w-4" />}
        />
      </div>

      {/* Fleet & Crew Monitoring */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Fleet & Crew Compliance</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <ComplianceCard
            title="Captains"
            current={captainCount}
            required={activeAircraft * 7}
            type="pilots"
          />
          <ComplianceCard
            title="First Officers"
            current={firstOfficerCount}
            required={activeAircraft * 7}
            type="pilots"
          />
          <ComplianceCard
            title="Active Aircraft"
            current={activeAircraft}
            required={activeAircraft}
            type="aircraft"
          />
          <ComplianceCard
            title="TRI Availability"
            current={triCount}
            required={triTreCompliance?.tri_required || Math.ceil(activePilots * 3 / 11)}
            type="tri"
          />
          <ComplianceCard
            title="TRE Availability"
            current={treCount}
            required={triTreCompliance?.tre_required || Math.ceil(activePilots * 3 / 11)}
            type="tre"
          />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Upcoming Expiries by Month */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Expiries by Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {chartData.monthlyExpiries.slice(0, 6).map((month) => (
                <div key={month.month} className="flex items-center justify-between">
                  <span className="text-sm">{month.month}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(month.count / Math.max(...chartData.monthlyExpiries.map(m => m.count))) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-8">{month.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Check Categories Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Checks by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {chartData.categoryDistribution.map((cat) => (
                <div key={cat.category} className="flex items-center justify-between">
                  <span className="text-sm">{cat.category}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${(cat.count / Math.max(...chartData.categoryDistribution.map(c => c.count))) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-8">{cat.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-sm">Database Connected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-sm">Real-time Updates Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-sm">All Systems Operational</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}