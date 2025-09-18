'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
import { useToast } from '@/hooks/use-toast'
import { createClient } from '@/lib/supabase/client'
import {
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  Search,
  UserPlus,
  Download,
  Filter,
  Award,
} from 'lucide-react'

interface Pilot {
  id: string
  employee_id: string
  first_name: string
  last_name: string
  email: string | null
  phone: string | null
  role?: string | null
  status: string | null
  is_tri: boolean | null
  is_tre: boolean | null
  passport_expiry_date?: string | null
  assignedAircraft: string
  totalChecks: number
  expiredChecks: number
  expiringChecks: number
  [key: string]: any // Allow additional properties
}

interface PilotsTableProps {
  pilots: Pilot[]
}

export function PilotsTable({ pilots: initialPilots }: PilotsTableProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [pilots, setPilots] = React.useState(initialPilots)
  const [searchTerm, setSearchTerm] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState('all')
  const [qualificationFilter, setQualificationFilter] = React.useState('all')
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false)
  const [pilotToDelete, setPilotToDelete] = React.useState<Pilot | null>(null)

  // Filter pilots based on search and filters
  const filteredPilots = pilots.filter(pilot => {
    const matchesSearch =
      pilot.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pilot.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pilot.employee_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pilot.email?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'all' || pilot.status === statusFilter

    const matchesQualification =
      qualificationFilter === 'all' ||
      (qualificationFilter === 'tri' && pilot.is_tri) ||
      (qualificationFilter === 'tre' && pilot.is_tre) ||
      (qualificationFilter === 'none' && !pilot.is_tri && !pilot.is_tre)

    return matchesSearch && matchesStatus && matchesQualification
  })

  const handleDelete = async () => {
    if (!pilotToDelete) return

    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('pilots')
        .delete()
        .eq('id', pilotToDelete.id)

      if (error) throw error

      setPilots(pilots.filter(p => p.id !== pilotToDelete.id))
      toast({
        title: 'Pilot deleted',
        description: `${pilotToDelete.first_name} ${pilotToDelete.last_name} has been removed from the system.`,
      })
      setDeleteDialogOpen(false)
      setPilotToDelete(null)
      router.refresh()
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete pilot. Please try again.',
        variant: 'destructive',
      })
    }
  }

  const handleExport = () => {
    const csvContent = [
      ['Employee ID', 'Name', 'Role', 'Email', 'Phone', 'Status', 'TRI', 'TRE', 'Checks Status'],
      ...filteredPilots.map(pilot => [
        pilot.employee_id,
        `${pilot.first_name} ${pilot.last_name}`,
        pilot.role || 'FO',
        pilot.email || '',
        pilot.phone || '',
        pilot.status || '',
        pilot.is_tri ? 'Yes' : 'No',
        pilot.is_tre ? 'Yes' : 'No',
        pilot.expiredChecks > 0 ? `${pilot.expiredChecks} Expired` :
        pilot.expiringChecks > 0 ? `${pilot.expiringChecks} Expiring` : 'All Valid'
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `pilots_export_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: 'Export successful',
      description: `Exported ${filteredPilots.length} pilot records.`,
    })
  }

  const getStatusBadge = (status: string | null) => {
    if (!status) {
      return <Badge variant="outline">Unknown</Badge>
    }

    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      active: 'default',
      inactive: 'secondary',
      on_leave: 'outline',
    }

    const colors: Record<string, string> = {
      active: 'bg-green-500',
      inactive: 'bg-gray-500',
      on_leave: 'bg-yellow-500',
    }

    return (
      <Badge variant={variants[status] || 'default'} className={colors[status]}>
        {status.replace('_', ' ').toUpperCase()}
      </Badge>
    )
  }

  const getCheckStatus = (pilot: Pilot) => {
    if (pilot.expiredChecks > 0) {
      return <Badge variant="destructive">{pilot.expiredChecks} Expired</Badge>
    }
    if (pilot.expiringChecks > 0) {
      return <Badge variant="outline" className="border-yellow-500 text-yellow-700">
        {pilot.expiringChecks} Expiring
      </Badge>
    }
    return <Badge variant="outline" className="border-green-500 text-green-700">
      All Valid
    </Badge>
  }

  return (
    <div className="space-y-4">
      {/* Filters and Actions */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <Input
              placeholder="Search pilots..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Status: {statusFilter === 'all' ? 'All' : statusFilter.replace('_', ' ')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter('all')}>
                All Status
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('active')}>
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('inactive')}>
                Inactive
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('on_leave')}>
                On Leave
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Award className="mr-2 h-4 w-4" />
                Qualification
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setQualificationFilter('all')}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setQualificationFilter('tri')}>
                TRI Only
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setQualificationFilter('tre')}>
                TRE Only
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setQualificationFilter('none')}>
                None
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => router.push('/pilots/new')}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Pilot
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Qualifications</TableHead>
              <TableHead>Aircraft</TableHead>
              <TableHead>Check Status</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPilots.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                  No pilots found matching your criteria
                </TableCell>
              </TableRow>
            ) : (
              filteredPilots.map((pilot) => (
                <TableRow key={pilot.id}>
                  <TableCell className="font-medium">{pilot.employee_id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        {pilot.first_name} {pilot.last_name}
                      </div>
                      {pilot.phone && (
                        <div className="text-sm text-muted-foreground">{pilot.phone}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={pilot.role === 'CPT' ? 'default' : 'secondary'}>
                      {pilot.role || 'FO'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{pilot.email || '-'}</TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell className="text-sm">{pilot.assignedAircraft}</TableCell>
                  <TableCell>{getCheckStatus(pilot)}</TableCell>
                  <TableCell>{getStatusBadge(pilot.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => router.push(`/pilots/${pilot.id}`)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => router.push(`/pilots/${pilot.id}/edit`)}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => {
                            setPilotToDelete(pilot)
                            setDeleteDialogOpen(true)
                          }}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination info */}
      <div className="flex items-center justify-between px-2">
        <div className="text-sm text-muted-foreground">
          Showing {filteredPilots.length} of {pilots.length} pilots
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {pilotToDelete?.first_name} {pilotToDelete?.last_name}
              ({pilotToDelete?.employee_id}) from the system. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete Pilot
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}