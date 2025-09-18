import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import Link from 'next/link'
import { Plane, Users, AlertTriangle, Info } from 'lucide-react'

export default async function FleetPage() {
  const requiredPilotsPerAircraft = 14 // 7 Captains + 7 First Officers
  const requiredCaptainsPerAircraft = 7
  const requiredFOsPerAircraft = 7


  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Fleet Management</h1>
        <p className="text-muted-foreground">
          Manage aircraft and pilot assignments
        </p>
      </div>

      {/* No Aircraft Alert */}
      <Alert className="border-blue-200 bg-blue-50">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertTitle>Fleet Management</AlertTitle>
        <AlertDescription>
          No aircraft are currently registered in the system. Aircraft can be added through the settings page when needed.
        </AlertDescription>
      </Alert>

      {/* Requirements Information */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Required per Aircraft</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requiredPilotsPerAircraft} Pilots</div>
            <p className="text-xs text-muted-foreground">
              {requiredCaptainsPerAircraft} Captains + {requiredFOsPerAircraft} First Officers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Captain Requirement</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requiredCaptainsPerAircraft}</div>
            <p className="text-xs text-muted-foreground">
              Captains per aircraft
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">First Officer Requirement</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requiredFOsPerAircraft}</div>
            <p className="text-xs text-muted-foreground">
              First Officers per aircraft
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Information Card */}
      <Card>
        <CardHeader>
          <CardTitle>Fleet Requirements</CardTitle>
          <CardDescription>
            Standard crew requirements for B767 operations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Per Aircraft Requirements:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>7 Captains (CPT)</li>
              <li>7 First Officers (FO)</li>
              <li>Total: 14 pilots per aircraft</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Instructor Requirements:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>3 TRI (Type Rating Instructors) per 11 pilots</li>
              <li>3 TRE (Type Rating Examiners) per 11 pilots</li>
              <li>Ratio: 27.3% of pilot workforce</li>
            </ul>
          </div>
          <div className="pt-4">
            <Link href="/settings/crew-requirements">
              <Button variant="outline" className="w-full">
                Configure Requirements
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}