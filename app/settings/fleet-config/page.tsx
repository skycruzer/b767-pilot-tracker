'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft, Plane, Save, Users, AlertTriangle, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { useToast } from '@/hooks/use-toast'

export default function FleetConfigPage() {
  const { toast } = useToast()
  const [aircraftCount, setAircraftCount] = React.useState(0)
  const [saved, setSaved] = React.useState(false)

  // Load from localStorage
  React.useEffect(() => {
    const stored = localStorage.getItem('fleet-aircraft-count')
    if (stored) {
      setAircraftCount(parseInt(stored))
    }
  }, [])

  // Calculate requirements
  const requiredPilots = aircraftCount * 14
  const requiredCaptains = aircraftCount * 7
  const requiredFOs = aircraftCount * 7
  const requiredTRI = Math.ceil((requiredPilots * 3) / 11)
  const requiredTRE = Math.ceil((requiredPilots * 3) / 11)

  const handleSave = () => {
    localStorage.setItem('fleet-aircraft-count', aircraftCount.toString())
    setSaved(true)
    toast({
      title: 'Fleet configuration saved',
      description: `Fleet size set to ${aircraftCount} aircraft`,
    })
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fleet Configuration</h1>
          <p className="text-muted-foreground">
            Set the number of aircraft in your B767 fleet
          </p>
        </div>
      </div>

      {/* Fleet Size Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="h-5 w-5" />
            Fleet Size
          </CardTitle>
          <CardDescription>
            Enter the number of B767 aircraft in your fleet
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="aircraft-count">Number of Aircraft</Label>
            <div className="flex gap-2 max-w-xs">
              <Input
                id="aircraft-count"
                type="number"
                min="0"
                max="20"
                value={aircraftCount}
                onChange={(e) => setAircraftCount(parseInt(e.target.value) || 0)}
                placeholder="Enter number"
              />
              <Button onClick={handleSave} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Enter the total number of B767 aircraft in your fleet (0-20)
            </p>
          </div>

          {saved && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Fleet configuration saved successfully!
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Requirements Calculation */}
      {aircraftCount > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Crew Requirements Calculation
            </CardTitle>
            <CardDescription>
              Based on {aircraftCount} aircraft in the fleet
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Total Requirements */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Pilots Required</p>
                  <p className="text-2xl font-bold">{requiredPilots}</p>
                  <p className="text-xs text-muted-foreground">
                    14 pilots per aircraft
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Captains Required</p>
                  <p className="text-2xl font-bold">{requiredCaptains}</p>
                  <p className="text-xs text-muted-foreground">
                    7 CPT per aircraft
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">First Officers Required</p>
                  <p className="text-2xl font-bold">{requiredFOs}</p>
                  <p className="text-xs text-muted-foreground">
                    7 FO per aircraft
                  </p>
                </div>
              </div>

              {/* Instructor Requirements */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Instructor Requirements</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">TRI Required</p>
                    <p className="text-xl font-bold">{requiredTRI}</p>
                    <p className="text-xs text-muted-foreground">
                      3 TRI per 11 pilots (27.3%)
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">TRE Required</p>
                    <p className="text-xl font-bold">{requiredTRE}</p>
                    <p className="text-xs text-muted-foreground">
                      3 TRE per 11 pilots (27.3%)
                    </p>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <Alert className="mt-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Fleet Summary:</strong> With {aircraftCount} B767 aircraft, you need a minimum of{' '}
                  {requiredPilots} pilots ({requiredCaptains} Captains and {requiredFOs} First Officers),
                  including at least {requiredTRI} TRI and {requiredTRE} TRE qualified pilots.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Status (if we have pilot data) */}
      <Card>
        <CardHeader>
          <CardTitle>Current Fleet Status</CardTitle>
          <CardDescription>
            Comparison with actual pilot numbers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm">Current Pilots</span>
              <span className="font-medium">25 (18 CPT, 7 FO)</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm">Pilots Required</span>
              <span className="font-medium">{requiredPilots || 'Set fleet size above'}</span>
            </div>
            {aircraftCount > 0 && (
              <div className="flex justify-between items-center py-2">
                <span className="text-sm">Status</span>
                {25 >= requiredPilots ? (
                  <span className="text-green-600 font-medium">✓ Sufficient crew</span>
                ) : (
                  <span className="text-red-600 font-medium">
                    ⚠ Need {requiredPilots - 25} more pilots
                  </span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}