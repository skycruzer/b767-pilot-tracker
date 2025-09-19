import { getPilotById } from '@/lib/actions/pilots'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { differenceInDays, format } from 'date-fns'
import {
  ArrowLeft,
  Edit,
  Mail,
  Phone,
  Calendar,
  Award,
  Plane,
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
} from 'lucide-react'

export default async function PilotProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const pilot = await getPilotById(id)

  if (!pilot) {
    notFound()
  }

  const getCheckStatusBadge = (status: string) => {
    switch (status) {
      case 'valid':
        return <Badge className="bg-green-500">Valid</Badge>
      case 'expiring_soon':
        return <Badge className="bg-yellow-500">Expiring Soon</Badge>
      case 'expired':
        return <Badge variant="destructive">Expired</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getDaysUntilExpiry = (expiryDate: string) => {
    const days = differenceInDays(new Date(expiryDate), new Date())
    return days
  }

  const getDaysColor = (days: number) => {
    if (days < 0) return 'text-red-600'
    if (days <= 14) return 'text-red-600'
    if (days <= 60) return 'text-yellow-600'
    return 'text-green-600'
  }

  // Group checks by category
  const checksByCategory = pilot.pilot_checks?.reduce((acc: any, check: any) => {
    const category = check.check_types?.category || 'Other'
    if (!acc[category]) acc[category] = []
    acc[category].push(check)
    return acc
  }, {}) || {}

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/pilots">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {pilot.first_name} {pilot.last_name}
            </h1>
            <p className="text-muted-foreground">Employee ID: {pilot.employee_id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/pilots/${pilot.id}/edit`}>
            <Button>
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge
              className={
                pilot.status === 'active'
                  ? 'bg-green-500'
                  : pilot.status === 'inactive'
                  ? 'bg-gray-500'
                  : 'bg-yellow-500'
              }
            >
              {pilot.status?.replace('_', ' ').toUpperCase()}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Qualifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-1">
              {pilot.is_tri && (
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  TRI
                </Badge>
              )}
              {pilot.is_tre && (
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  TRE
                </Badge>
              )}
              {!pilot.is_tri && !pilot.is_tre && (
                <span className="text-sm text-muted-foreground">None</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Checks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pilot.pilot_checks?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Expired Checks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {pilot.pilot_checks?.filter((c: any) => c.status === 'expired').length || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="personal" className="space-y-4">
        <TabsList>
          <TabsTrigger value="personal">Personal Information</TabsTrigger>
          <TabsTrigger value="checks">Checks & Certifications</TabsTrigger>
          <TabsTrigger value="aircraft">Aircraft Assignments</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Personal Information Tab */}
        <TabsContent value="personal" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{pilot.email || 'No email provided'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{pilot.phone || 'No phone provided'}</span>
                </div>
                {pilot.birth_date && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Born: {format(new Date(pilot.birth_date), 'PPP')}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Passport Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Passport Number</p>
                  <p className="font-medium">{pilot.passport_number || 'Not provided'}</p>
                </div>
                {pilot.passport_expiry_date && (
                  <div>
                    <p className="text-sm text-muted-foreground">Expiry Date</p>
                    <p className="font-medium">
                      {format(new Date(pilot.passport_expiry_date), 'PPP')}
                    </p>
                    <p className={`text-sm ${getDaysColor(getDaysUntilExpiry(pilot.passport_expiry_date))}`}>
                      {getDaysUntilExpiry(pilot.passport_expiry_date) > 0
                        ? `${getDaysUntilExpiry(pilot.passport_expiry_date)} days remaining`
                        : 'Expired'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {(pilot.is_tri || pilot.is_tre) && (
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Instructor/Examiner Qualifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {pilot.is_tri && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Award className="h-4 w-4 text-blue-600" />
                          <span className="font-medium">Type Rating Instructor (TRI)</span>
                        </div>
                        {pilot.tri_expiry_date && (
                          <p className="text-sm text-muted-foreground">
                            Expires: {format(new Date(pilot.tri_expiry_date), 'PPP')}
                          </p>
                        )}
                      </div>
                    )}
                    {pilot.is_tre && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Award className="h-4 w-4 text-purple-600" />
                          <span className="font-medium">Type Rating Examiner (TRE)</span>
                        </div>
                        {pilot.tre_expiry_date && (
                          <p className="text-sm text-muted-foreground">
                            Expires: {format(new Date(pilot.tre_expiry_date), 'PPP')}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Checks & Certifications Tab */}
        <TabsContent value="checks" className="space-y-4">
          {Object.entries(checksByCategory).map(([category, checks]: [string, any]) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle>{category}</CardTitle>
                <CardDescription>
                  {checks.length} check{checks.length !== 1 ? 's' : ''} in this category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Check Type</TableHead>
                      <TableHead>Expiry Date</TableHead>
                      <TableHead>Days Remaining</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {checks.map((check: any) => {
                      const daysRemaining = getDaysUntilExpiry(check.expiry_date)
                      return (
                        <TableRow key={check.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{check.check_types?.code}</p>
                              <p className="text-sm text-muted-foreground">
                                {check.check_types?.description}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            {format(new Date(check.expiry_date), 'PPP')}
                          </TableCell>
                          <TableCell>
                            <span className={getDaysColor(daysRemaining)}>
                              {daysRemaining > 0
                                ? `${daysRemaining} days`
                                : `${Math.abs(daysRemaining)} days overdue`}
                            </span>
                          </TableCell>
                          <TableCell>{getCheckStatusBadge(check.status)}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              Update
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Aircraft Assignments Tab */}
        <TabsContent value="aircraft" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Aircraft Assignments</CardTitle>
              <CardDescription>
                Aircraft this pilot is assigned to fly
              </CardDescription>
            </CardHeader>
            <CardContent>
              {(pilot.pilot_fleet_assignments?.length ?? 0) > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Registration</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Assignment Date</TableHead>
                      <TableHead>Primary</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pilot.pilot_fleet_assignments?.map((assignment: any) => (
                      <TableRow key={assignment.id}>
                        <TableCell className="font-medium">
                          {assignment.fleet?.aircraft_registration}
                        </TableCell>
                        <TableCell>{assignment.fleet?.aircraft_type}</TableCell>
                        <TableCell>
                          {format(new Date(assignment.assignment_date), 'PPP')}
                        </TableCell>
                        <TableCell>
                          {assignment.is_primary ? (
                            <Badge className="bg-green-500">Primary</Badge>
                          ) : (
                            <Badge variant="outline">Secondary</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-muted-foreground">
                  No aircraft assignments found
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity History</CardTitle>
              <CardDescription>
                Recent changes and updates to this pilot's record
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                History tracking will be available in a future update
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}