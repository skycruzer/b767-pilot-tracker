import { getPilots } from '@/lib/actions/pilots'
import { PilotsTable } from '@/components/pilots/pilots-table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, UserCheck, Award, AlertCircle } from 'lucide-react'

export default async function PilotsPage() {
  const pilots = await getPilots()

  // Calculate statistics
  const stats = {
    total: pilots.length,
    active: pilots.filter((p: any) => p.status === 'active').length,
    captains: pilots.filter((p: any) => p.role === 'CPT').length,
    firstOfficers: pilots.filter((p: any) => p.role === 'FO').length,
    tri: pilots.filter((p: any) => p.is_tri).length,
    tre: pilots.filter((p: any) => p.is_tre).length,
    withExpiredChecks: pilots.filter((p: any) => p.expiredChecks > 0).length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pilots Management</h1>
        <p className="text-muted-foreground">
          Manage pilot information, qualifications, and certifications
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pilots</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.captains} CPT, {stats.firstOfficers} FO
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TRI Qualified</CardTitle>
            <Award className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.tri}</div>
            <p className="text-xs text-muted-foreground">
              Type Rating Instructors
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TRE Qualified</CardTitle>
            <UserCheck className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.tre}</div>
            <p className="text-xs text-muted-foreground">
              Type Rating Examiners
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Need Attention</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.withExpiredChecks}</div>
            <p className="text-xs text-muted-foreground">
              Pilots with expired checks
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Pilots Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Pilots</CardTitle>
          <CardDescription>
            View and manage all pilot records in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PilotsTable pilots={pilots} />
        </CardContent>
      </Card>
    </div>
  )
}