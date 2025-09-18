import { createServerComponentClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { differenceInDays, format, addDays } from 'date-fns'
import {
  AlertCircle,
  Calendar,
  Clock,
  FileWarning,
  CheckCircle2,
  TrendingDown,
  Users,
  Filter
} from 'lucide-react'

async function getChecksData() {
  const supabase = await createServerComponentClient()

  const { data: checks } = await supabase
    .from('pilot_checks')
    .select(`
      *,
      pilots (
        id,
        employee_id,
        first_name,
        last_name,
        status
      ),
      check_types (
        code,
        description,
        category,
        warning_days,
        critical_days
      )
    `)
    .order('expiry_date', { ascending: true })

  const { data: checkTypes } = await supabase
    .from('check_types')
    .select('*')
    .eq('is_active', true)

  return { checks: checks || [], checkTypes: checkTypes || [] }
}

export default async function ChecksPage() {
  const { checks, checkTypes } = await getChecksData()

  // Calculate statistics
  const today = new Date()
  const expired = checks.filter(c =>
    differenceInDays(new Date(c.expiry_date), today) < 0
  )
  const expiringSoon = checks.filter(c => {
    const days = differenceInDays(new Date(c.expiry_date), today)
    return days >= 0 && days <= 60
  })
  const expiringCritical = checks.filter(c => {
    const days = differenceInDays(new Date(c.expiry_date), today)
    return days >= 0 && days <= 14
  })

  // Group checks by category
  const checksByCategory = checks.reduce((acc: any, check: any) => {
    const category = check.check_types?.category || 'Other'
    if (!acc[category]) acc[category] = []
    acc[category].push(check)
    return acc
  }, {})

  // Group checks by pilot
  const checksByPilot = checks.reduce((acc: any, check: any) => {
    const pilotName = check.pilots
      ? `${check.pilots.first_name} ${check.pilots.last_name}`
      : 'Unknown'
    if (!acc[pilotName]) acc[pilotName] = []
    acc[pilotName].push(check)
    return acc
  }, {})

  const getStatusBadge = (check: any) => {
    const days = differenceInDays(new Date(check.expiry_date), today)

    if (days < 0) {
      return <Badge variant="destructive">Expired</Badge>
    } else if (days <= (check.check_types?.critical_days || 14)) {
      return <Badge className="bg-red-500">Critical</Badge>
    } else if (days <= (check.check_types?.warning_days || 60)) {
      return <Badge className="bg-yellow-500">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-500">Valid</Badge>
  }

  const getDaysRemaining = (expiryDate: string) => {
    const days = differenceInDays(new Date(expiryDate), today)
    if (days < 0) {
      return <span className="text-red-600 font-medium">{Math.abs(days)} days overdue</span>
    } else if (days === 0) {
      return <span className="text-red-600 font-medium">Expires today</span>
    } else if (days <= 14) {
      return <span className="text-red-600 font-medium">{days} days left</span>
    } else if (days <= 60) {
      return <span className="text-yellow-600 font-medium">{days} days left</span>
    }
    return <span className="text-green-600 font-medium">{days} days left</span>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Checks & Expiries</h1>
        <p className="text-muted-foreground">
          Monitor and manage all pilot certifications and check expiries
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Checks</CardTitle>
            <FileWarning className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{checks.length}</div>
            <p className="text-xs text-muted-foreground">
              Across {checkTypes.length} check types
            </p>
          </CardContent>
        </Card>

        <Card className={expired.length > 0 ? "border-red-200 bg-red-50" : ""}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{expired.length}</div>
            <p className="text-xs text-muted-foreground">
              Require immediate renewal
            </p>
          </CardContent>
        </Card>

        <Card className={expiringCritical.length > 0 ? "border-yellow-200 bg-yellow-50" : ""}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical (≤14 days)</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{expiringCritical.length}</div>
            <p className="text-xs text-muted-foreground">
              Urgent attention required
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring (≤60 days)</CardTitle>
            <TrendingDown className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{expiringSoon.length}</div>
            <p className="text-xs text-muted-foreground">
              Plan renewal soon
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Critical Alerts */}
      {(expired.length > 0 || expiringCritical.length > 0) && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-700">⚠️ Critical Alerts</CardTitle>
            <CardDescription>
              Immediate action required for these checks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {expired.slice(0, 5).map((check: any) => (
                <div key={check.id} className="flex items-center justify-between p-2 bg-white rounded-md">
                  <div>
                    <span className="font-medium">
                      {check.pilots?.first_name} {check.pilots?.last_name}
                    </span>
                    <span className="text-sm text-muted-foreground ml-2">
                      ({check.check_types?.code})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-red-600">
                      Expired {Math.abs(differenceInDays(new Date(check.expiry_date), today))} days ago
                    </span>
                    {getStatusBadge(check)}
                  </div>
                </div>
              ))}
              {expired.length > 5 && (
                <p className="text-sm text-red-600 font-medium">
                  +{expired.length - 5} more expired checks
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabs for different views */}
      <Tabs defaultValue="by-date" className="space-y-4">
        <TabsList>
          <TabsTrigger value="by-date">By Expiry Date</TabsTrigger>
          <TabsTrigger value="by-category">By Category</TabsTrigger>
          <TabsTrigger value="by-pilot">By Pilot</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>

        {/* By Date View */}
        <TabsContent value="by-date" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Expiries</CardTitle>
              <CardDescription>
                All checks sorted by expiry date
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {checks.slice(0, 20).map((check: any) => (
                  <div key={check.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">
                        {check.pilots?.first_name} {check.pilots?.last_name}
                        <span className="text-sm text-muted-foreground ml-2">
                          ({check.pilots?.employee_id})
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {check.check_types?.description}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm">
                          {format(new Date(check.expiry_date), 'PPP')}
                        </div>
                        <div className="text-xs">
                          {getDaysRemaining(check.expiry_date)}
                        </div>
                      </div>
                      {getStatusBadge(check)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* By Category View */}
        <TabsContent value="by-category" className="space-y-4">
          {Object.entries(checksByCategory).map(([category, categoryChecks]: [string, any]) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle>{category}</CardTitle>
                <CardDescription>
                  {categoryChecks.length} checks in this category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {categoryChecks.slice(0, 10).map((check: any) => (
                    <div key={check.id} className="flex items-center justify-between p-2 border-b">
                      <div>
                        <span className="font-medium">
                          {check.pilots?.first_name} {check.pilots?.last_name}
                        </span>
                        <span className="text-sm text-muted-foreground ml-2">
                          - {check.check_types?.code}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">
                          {format(new Date(check.expiry_date), 'PP')}
                        </span>
                        {getStatusBadge(check)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* By Pilot View */}
        <TabsContent value="by-pilot" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Checks by Pilot</CardTitle>
              <CardDescription>
                View all checks grouped by pilot
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(checksByPilot).slice(0, 10).map(([pilotName, pilotChecks]: [string, any]) => {
                  const expiredCount = pilotChecks.filter((c: any) =>
                    differenceInDays(new Date(c.expiry_date), today) < 0
                  ).length

                  return (
                    <div key={pilotName} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{pilotName}</h3>
                        <div className="flex gap-2">
                          <Badge variant="outline">{pilotChecks.length} checks</Badge>
                          {expiredCount > 0 && (
                            <Badge variant="destructive">{expiredCount} expired</Badge>
                          )}
                        </div>
                      </div>
                      <div className="grid gap-1">
                        {pilotChecks.slice(0, 3).map((check: any) => (
                          <div key={check.id} className="text-sm flex justify-between">
                            <span className="text-muted-foreground">
                              {check.check_types?.code}
                            </span>
                            <span>{getDaysRemaining(check.expiry_date)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Calendar View */}
        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Expiry Calendar</CardTitle>
              <CardDescription>
                Visual calendar of upcoming expiries (next 30 days)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 30 }, (_, i) => {
                  const date = addDays(today, i)
                  const dayChecks = checks.filter(c =>
                    format(new Date(c.expiry_date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
                  )

                  return (
                    <div
                      key={i}
                      className={`p-2 border rounded-md text-center ${
                        dayChecks.length > 0 ? 'bg-red-50 border-red-300' : ''
                      }`}
                    >
                      <div className="text-xs text-muted-foreground">
                        {format(date, 'MMM d')}
                      </div>
                      {dayChecks.length > 0 && (
                        <div className="text-sm font-medium text-red-600">
                          {dayChecks.length}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}