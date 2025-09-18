'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'
import { Users, Plane, AlertCircle, CheckCircle2, Star } from 'lucide-react'

interface Pilot {
  id: string
  employee_id: string
  first_name: string
  last_name: string
  status: string
  is_tri: boolean
  is_tre: boolean
}

interface Aircraft {
  id: string
  aircraft_registration: string
  aircraft_type: string
  status: string
}

interface Assignment {
  pilot_id: string
  aircraft_id: string
  is_primary: boolean
}

interface AssignmentGridProps {
  pilots: Pilot[]
  fleet: Aircraft[]
  assignments: Assignment[]
  onAssignmentChange: (pilotId: string, aircraftId: string, assigned: boolean, isPrimary?: boolean) => Promise<void>
}

export function AssignmentGrid({
  pilots,
  fleet,
  assignments,
  onAssignmentChange,
}: AssignmentGridProps) {
  const [selectedAssignments, setSelectedAssignments] = React.useState<Set<string>>(
    new Set(assignments.map(a => `${a.pilot_id}-${a.aircraft_id}`))
  )
  const [primaryAssignments, setPrimaryAssignments] = React.useState<Set<string>>(
    new Set(assignments.filter(a => a.is_primary).map(a => `${a.pilot_id}-${a.aircraft_id}`))
  )
  const [isUpdating, setIsUpdating] = React.useState(false)
  const [confirmDialog, setConfirmDialog] = React.useState<{
    open: boolean
    pilotId: string
    aircraftId: string
    action: 'assign' | 'remove'
    isPrimary?: boolean
  }>({
    open: false,
    pilotId: '',
    aircraftId: '',
    action: 'assign',
  })

  const activeAircraft = fleet.filter(a => a.status === 'active')
  const activePilots = pilots.filter(p => p.status === 'active')

  const isAssigned = (pilotId: string, aircraftId: string) => {
    return selectedAssignments.has(`${pilotId}-${aircraftId}`)
  }

  const isPrimary = (pilotId: string, aircraftId: string) => {
    return primaryAssignments.has(`${pilotId}-${aircraftId}`)
  }

  const getPilotAssignmentCount = (pilotId: string) => {
    return Array.from(selectedAssignments).filter(key =>
      key.startsWith(`${pilotId}-`)
    ).length
  }

  const getAircraftAssignmentCount = (aircraftId: string) => {
    return Array.from(selectedAssignments).filter(key =>
      key.endsWith(`-${aircraftId}`)
    ).length
  }

  const getAircraftPrimaryCount = (aircraftId: string) => {
    return Array.from(primaryAssignments).filter(key =>
      key.endsWith(`-${aircraftId}`)
    ).length
  }

  const handleAssignmentToggle = async (
    pilotId: string,
    aircraftId: string,
    checked: boolean
  ) => {
    if (checked) {
      setConfirmDialog({
        open: true,
        pilotId,
        aircraftId,
        action: 'assign',
      })
    } else {
      setConfirmDialog({
        open: true,
        pilotId,
        aircraftId,
        action: 'remove',
      })
    }
  }

  const handlePrimaryToggle = async (
    pilotId: string,
    aircraftId: string,
    checked: boolean
  ) => {
    const key = `${pilotId}-${aircraftId}`

    if (!isAssigned(pilotId, aircraftId)) {
      toast.error('Pilot must be assigned first')
      return
    }

    setIsUpdating(true)
    try {
      await onAssignmentChange(pilotId, aircraftId, true, checked)

      if (checked) {
        setPrimaryAssignments(prev => new Set([...prev, key]))
      } else {
        setPrimaryAssignments(prev => {
          const newSet = new Set(prev)
          newSet.delete(key)
          return newSet
        })
      }

      toast.success(checked ? 'Set as primary pilot' : 'Removed as primary pilot')
    } catch (error) {
      toast.error('Failed to update assignment')
    } finally {
      setIsUpdating(false)
    }
  }

  const confirmAssignment = async () => {
    const { pilotId, aircraftId, action } = confirmDialog
    const key = `${pilotId}-${aircraftId}`

    setIsUpdating(true)
    try {
      if (action === 'assign') {
        await onAssignmentChange(pilotId, aircraftId, true)
        setSelectedAssignments(prev => new Set([...prev, key]))
        toast.success('Pilot assigned successfully')
      } else {
        await onAssignmentChange(pilotId, aircraftId, false)
        setSelectedAssignments(prev => {
          const newSet = new Set(prev)
          newSet.delete(key)
          return newSet
        })
        setPrimaryAssignments(prev => {
          const newSet = new Set(prev)
          newSet.delete(key)
          return newSet
        })
        toast.success('Pilot removed successfully')
      }
    } catch (error) {
      toast.error('Failed to update assignment')
    } finally {
      setIsUpdating(false)
      setConfirmDialog(prev => ({ ...prev, open: false }))
    }
  }

  return (
    <>
      <div className="space-y-6">
        {/* Summary */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Pilots</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activePilots.length}</div>
              <p className="text-xs text-muted-foreground">
                Available for assignment
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Aircraft</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeAircraft.length}</div>
              <p className="text-xs text-muted-foreground">
                Requiring pilot coverage
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{selectedAssignments.size}</div>
              <p className="text-xs text-muted-foreground">
                Active pilot-aircraft pairs
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Assignment Grid */}
        <Card>
          <CardHeader>
            <CardTitle>Pilot-Aircraft Assignment Matrix</CardTitle>
            <CardDescription>
              Check to assign pilots to aircraft. Star indicates primary pilot.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="sticky left-0 bg-white z-10 min-w-[200px]">
                      Pilot
                    </TableHead>
                    {activeAircraft.map((aircraft) => (
                      <TableHead key={aircraft.id} className="text-center min-w-[120px]">
                        <div>
                          <div className="font-medium">{aircraft.aircraft_registration}</div>
                          <div className="text-xs text-muted-foreground">
                            {getAircraftAssignmentCount(aircraft.id)} assigned
                          </div>
                          <div className="text-xs text-blue-600">
                            {getAircraftPrimaryCount(aircraft.id)} primary
                          </div>
                        </div>
                      </TableHead>
                    ))}
                    <TableHead className="text-center">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activePilots.map((pilot) => (
                    <TableRow key={pilot.id}>
                      <TableCell className="sticky left-0 bg-white z-10">
                        <div>
                          <div className="font-medium">
                            {pilot.first_name} {pilot.last_name}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {pilot.employee_id}
                          </div>
                          <div className="flex gap-1 mt-1">
                            {pilot.is_tri && (
                              <Badge variant="secondary" className="text-xs">
                                TRI
                              </Badge>
                            )}
                            {pilot.is_tre && (
                              <Badge variant="secondary" className="text-xs">
                                TRE
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      {activeAircraft.map((aircraft) => {
                        const assigned = isAssigned(pilot.id, aircraft.id)
                        const primary = isPrimary(pilot.id, aircraft.id)

                        return (
                          <TableCell key={aircraft.id} className="text-center">
                            <div className="flex flex-col items-center gap-1">
                              <Checkbox
                                checked={assigned}
                                onCheckedChange={(checked) =>
                                  handleAssignmentToggle(
                                    pilot.id,
                                    aircraft.id,
                                    checked as boolean
                                  )
                                }
                                disabled={isUpdating}
                              />
                              {assigned && (
                                <Button
                                  size="sm"
                                  variant={primary ? "default" : "ghost"}
                                  className="h-6 w-6 p-0"
                                  onClick={() =>
                                    handlePrimaryToggle(pilot.id, aircraft.id, !primary)
                                  }
                                  disabled={isUpdating}
                                >
                                  <Star
                                    className={`h-3 w-3 ${
                                      primary ? 'fill-white' : ''
                                    }`}
                                  />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        )
                      })}
                      <TableCell className="text-center">
                        <Badge variant="outline">
                          {getPilotAssignmentCount(pilot.id)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Checkbox checked disabled />
                <span>Assigned</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current" />
                <span>Primary Pilot</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  TRI
                </Badge>
                <span>Type Rating Instructor</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  TRE
                </Badge>
                <span>Type Rating Examiner</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog
        open={confirmDialog.open}
        onOpenChange={(open) =>
          setConfirmDialog(prev => ({ ...prev, open }))
        }
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirmDialog.action === 'assign'
                ? 'Confirm Assignment'
                : 'Remove Assignment'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirmDialog.action === 'assign'
                ? 'Are you sure you want to assign this pilot to the aircraft?'
                : 'Are you sure you want to remove this pilot from the aircraft? This will also remove any primary designation.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpdating}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmAssignment} disabled={isUpdating}>
              {isUpdating ? 'Updating...' : 'Confirm'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}