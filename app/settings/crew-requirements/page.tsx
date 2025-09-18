'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import Link from 'next/link'
import { ArrowLeft, Save, Info, Users, UserCheck, Plane } from 'lucide-react'

export default function CrewRequirementsPage() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [requirements, setRequirements] = React.useState({
    captainsPerAircraft: 7,
    firstOfficersPerAircraft: 7,
    triRatio: 3/11, // 3 TRI per 11 pilots
    treRatio: 3/11, // 3 TRE per 11 pilots
    minPilotsActive: 10,
    maxPilotsPerAircraft: 14,
    warningThreshold: 0.75,
    criticalThreshold: 0.5
  })

  const handleSave = async () => {
    setIsLoading(true)
    try {
      // In a real application, this would save to the database
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Crew requirements updated successfully')
    } catch (error) {
      toast.error('Failed to update requirements')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    const numValue = parseFloat(value)
    if (!isNaN(numValue)) {
      setRequirements(prev => ({
        ...prev,
        [field]: numValue
      }))
    }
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
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Crew Requirements</h1>
          <p className="text-muted-foreground">
            Configure pilot staffing ratios and requirements
          </p>
        </div>
        <Button onClick={handleSave} disabled={isLoading}>
          <Save className="mr-2 h-4 w-4" />
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      {/* Basic Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Basic Staffing Requirements
            </div>
          </CardTitle>
          <CardDescription>
            Define the standard pilot-to-aircraft ratios
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="captainsPerAircraft">
                Captains per Aircraft
              </Label>
              <Input
                id="captainsPerAircraft"
                type="number"
                value={requirements.captainsPerAircraft}
                onChange={(e) => handleInputChange('captainsPerAircraft', e.target.value)}
                min="1"
                max="10"
              />
              <p className="text-sm text-muted-foreground">
                Number of Captains required per aircraft (default: 7)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="firstOfficersPerAircraft">
                First Officers per Aircraft
              </Label>
              <Input
                id="firstOfficersPerAircraft"
                type="number"
                value={requirements.firstOfficersPerAircraft}
                onChange={(e) => handleInputChange('firstOfficersPerAircraft', e.target.value)}
                min="1"
                max="10"
              />
              <p className="text-sm text-muted-foreground">
                Number of First Officers required per aircraft (default: 7)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="minPilotsActive">
                Minimum Active Pilots
              </Label>
              <Input
                id="minPilotsActive"
                type="number"
                value={requirements.minPilotsActive}
                onChange={(e) => handleInputChange('minPilotsActive', e.target.value)}
                min="1"
                max="10"
              />
              <p className="text-sm text-muted-foreground">
                Minimum pilots required for aircraft to be operational
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxPilotsPerAircraft">
                Maximum Pilots per Aircraft
              </Label>
              <Input
                id="maxPilotsPerAircraft"
                type="number"
                value={requirements.maxPilotsPerAircraft}
                onChange={(e) => handleInputChange('maxPilotsPerAircraft', e.target.value)}
                min="1"
                max="15"
              />
              <p className="text-sm text-muted-foreground">
                Maximum number of pilots that can be assigned to one aircraft
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Instructor Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5" />
              Instructor Requirements
            </div>
          </CardTitle>
          <CardDescription>
            Set the required ratios for Type Rating Instructors and Examiners
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="triRatio">
                TRI Ratio (Type Rating Instructor)
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="triRatio"
                  type="number"
                  value={requirements.triRatio}
                  onChange={(e) => handleInputChange('triRatio', e.target.value)}
                  min="0"
                  max="1"
                  step="0.01"
                />
                <Badge variant="secondary">
                  {(requirements.triRatio * 100).toFixed(0)}%
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Ratio of TRI qualified pilots (3 per 11 pilots = 27.3%)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="treRatio">
                TRE Ratio (Type Rating Examiner)
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="treRatio"
                  type="number"
                  value={requirements.treRatio}
                  onChange={(e) => handleInputChange('treRatio', e.target.value)}
                  min="0"
                  max="1"
                  step="0.01"
                />
                <Badge variant="secondary">
                  {(requirements.treRatio * 100).toFixed(0)}%
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Ratio of TRE qualified pilots (3 per 11 pilots = 27.3%)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alert Thresholds */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Alert Thresholds
            </div>
          </CardTitle>
          <CardDescription>
            Configure when to trigger staffing alerts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="warningThreshold">
                Warning Threshold
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="warningThreshold"
                  type="number"
                  value={requirements.warningThreshold}
                  onChange={(e) => handleInputChange('warningThreshold', e.target.value)}
                  min="0"
                  max="1"
                  step="0.05"
                />
                <Badge className="bg-yellow-500">
                  {(requirements.warningThreshold * 100).toFixed(0)}%
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Show warning when staffing falls below this percentage of target
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="criticalThreshold">
                Critical Threshold
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="criticalThreshold"
                  type="number"
                  value={requirements.criticalThreshold}
                  onChange={(e) => handleInputChange('criticalThreshold', e.target.value)}
                  min="0"
                  max="1"
                  step="0.05"
                />
                <Badge variant="destructive">
                  {(requirements.criticalThreshold * 100).toFixed(0)}%
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Show critical alert when staffing falls below this percentage
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle>Current Status</CardTitle>
          <CardDescription>
            Based on current settings and fleet data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 text-sm">
            <div className="space-y-1">
              <div className="text-muted-foreground">Total Pilots per Aircraft</div>
              <div className="text-2xl font-bold">
                {requirements.captainsPerAircraft + requirements.firstOfficersPerAircraft}
              </div>
              <div className="text-xs text-muted-foreground">
                {requirements.captainsPerAircraft} CPT + {requirements.firstOfficersPerAircraft} FO
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">Required for 8 Aircraft</div>
              <div className="text-2xl font-bold">
                {8 * (requirements.captainsPerAircraft + requirements.firstOfficersPerAircraft)}
              </div>
              <div className="text-xs text-muted-foreground">
                {8 * requirements.captainsPerAircraft} Captains + {8 * requirements.firstOfficersPerAircraft} FOs
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">Required TRIs</div>
              <div className="text-2xl font-bold">
                {Math.ceil(8 * (requirements.captainsPerAircraft + requirements.firstOfficersPerAircraft) * requirements.triRatio)}
              </div>
              <div className="text-xs text-muted-foreground">
                3 per 11 pilots (27.3%)
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">Required TREs</div>
              <div className="text-2xl font-bold">
                {Math.ceil(8 * (requirements.captainsPerAircraft + requirements.firstOfficersPerAircraft) * requirements.treRatio)}
              </div>
              <div className="text-xs text-muted-foreground">
                3 per 11 pilots (27.3%)
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}