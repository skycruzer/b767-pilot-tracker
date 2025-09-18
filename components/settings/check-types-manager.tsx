'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react'

interface CheckType {
  id: string
  code: string
  description: string | null
  category: string | null
  validity_period_months: number | null
  validity_period_days?: number | null
  warning_days: number | null
  critical_days: number | null
  requires_medical?: boolean | null
  is_active: boolean | null
  [key: string]: any // Allow additional properties
}

interface CheckTypesManagerProps {
  initialCheckTypes: CheckType[]
}

export function CheckTypesManager({ initialCheckTypes }: CheckTypesManagerProps) {
  const [checkTypes, setCheckTypes] = React.useState<CheckType[]>(initialCheckTypes)
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false)
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all')
  const [newCheckType, setNewCheckType] = React.useState<Partial<CheckType>>({
    code: '',
    description: '',
    category: 'License',
    validity_period_months: null,
    validity_period_days: null,
    warning_days: 60,
    critical_days: 14,
    requires_medical: false,
    is_active: true
  })

  const categories = Array.from(new Set(checkTypes.map(ct => ct.category || 'Other').filter(Boolean)))
  const filteredCheckTypes = selectedCategory === 'all' 
    ? checkTypes 
    : checkTypes.filter(ct => ct.category === selectedCategory)

  const handleEdit = (checkType: CheckType) => {
    setEditingId(checkType.id)
  }

  const handleSave = async (checkType: CheckType) => {
    try {
      // In a real app, this would update the database
      toast.success(`Updated ${checkType.code} successfully`)
      setEditingId(null)
    } catch (error) {
      toast.error('Failed to update check type')
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    // Reset any unsaved changes
    setCheckTypes(initialCheckTypes)
  }

  const handleDelete = async (id: string) => {
    try {
      setCheckTypes(prev => prev.filter(ct => ct.id !== id))
      toast.success('Check type deleted')
    } catch (error) {
      toast.error('Failed to delete check type')
    }
  }

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      setCheckTypes(prev => prev.map(ct => 
        ct.id === id ? { ...ct, is_active: isActive } : ct
      ))
      toast.success(`Check type ${isActive ? 'activated' : 'deactivated'}`)
    } catch (error) {
      toast.error('Failed to update check type')
    }
  }

  const handleAddCheckType = async () => {
    try {
      // In a real app, this would add to the database
      const newId = Date.now().toString()
      setCheckTypes(prev => [...prev, { ...newCheckType, id: newId } as CheckType])
      setIsAddDialogOpen(false)
      setNewCheckType({
        code: '',
        description: '',
        category: 'License',
        validity_period_months: null,
        validity_period_days: null,
        warning_days: 60,
        critical_days: 14,
        requires_medical: false,
        is_active: true
      })
      toast.success('Check type added successfully')
    } catch (error) {
      toast.error('Failed to add check type')
    }
  }

  const handleFieldChange = (id: string, field: keyof CheckType, value: any) => {
    setCheckTypes(prev => prev.map(ct => 
      ct.id === id ? { ...ct, [field]: value } : ct
    ))
  }

  const getCategoryBadge = (category: string | null) => {
    const categoryName = category || 'Other'
    const colors: Record<string, string> = {
      'License': 'bg-blue-500',
      'Medical': 'bg-red-500',
      'Training': 'bg-green-500',
      'Passport/Visa': 'bg-purple-500',
      'Route': 'bg-orange-500',
      'Other': 'bg-gray-500'
    }
    return <Badge className={colors[categoryName] || 'bg-gray-500'}>{categoryName}</Badge>
  }

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Check Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{checkTypes.length}</div>
            <p className="text-xs text-muted-foreground">
              {checkTypes.filter(ct => ct.is_active === true).length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categories.length}</div>
            <p className="text-xs text-muted-foreground">Different types</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Medical Required</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {checkTypes.filter(ct => ct.requires_medical === true).length}
            </div>
            <p className="text-xs text-muted-foreground">Check types</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Inactive</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {checkTypes.filter(ct => ct.is_active === false).length}
            </div>
            <p className="text-xs text-muted-foreground">Disabled types</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Check Type Configuration</CardTitle>
              <CardDescription>
                Configure validity periods and warning thresholds for each check type
              </CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Check Type
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                  <DialogTitle>Add New Check Type</DialogTitle>
                  <DialogDescription>
                    Create a new certification or check type
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="code" className="text-right">
                      Code
                    </Label>
                    <Input
                      id="code"
                      value={newCheckType.code || ''}
                      onChange={(e) => setNewCheckType(prev => ({ ...prev, code: e.target.value }))}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="description" className="text-right">
                      Description
                    </Label>
                    <Input
                      id="description"
                      value={newCheckType.description || ''}
                      onChange={(e) => setNewCheckType(prev => ({ ...prev, description: e.target.value }))}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">
                      Category
                    </Label>
                    <Select
                      value={newCheckType.category || 'License'}
                      onValueChange={(value) => setNewCheckType(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="License">License</SelectItem>
                        <SelectItem value="Medical">Medical</SelectItem>
                        <SelectItem value="Training">Training</SelectItem>
                        <SelectItem value="Passport/Visa">Passport/Visa</SelectItem>
                        <SelectItem value="Route">Route</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="validity_months" className="text-right">
                      Validity (months)
                    </Label>
                    <Input
                      id="validity_months"
                      type="number"
                      value={newCheckType.validity_period_months || ''}
                      onChange={(e) => setNewCheckType(prev => ({ 
                        ...prev, 
                        validity_period_months: e.target.value ? parseInt(e.target.value) : null 
                      }))}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="warning_days" className="text-right">
                      Warning (days)
                    </Label>
                    <Input
                      id="warning_days"
                      type="number"
                      value={newCheckType.warning_days || 60}
                      onChange={(e) => setNewCheckType(prev => ({ 
                        ...prev, 
                        warning_days: parseInt(e.target.value) || 60 
                      }))}
                      className="col-span-3"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddCheckType}>Add Check Type</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Category Tabs */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Categories</TabsTrigger>
              {categories.map(category => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={selectedCategory} className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Validity</TableHead>
                      <TableHead>Warning</TableHead>
                      <TableHead>Critical</TableHead>
                      <TableHead>Medical</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCheckTypes.map((checkType) => {
                      const isEditing = editingId === checkType.id
                      return (
                        <TableRow key={checkType.id}>
                          <TableCell className="font-medium">
                            {checkType.code}
                          </TableCell>
                          <TableCell>
                            {isEditing ? (
                              <Input
                                value={checkType.description || ''}
                                onChange={(e) => handleFieldChange(checkType.id, 'description', e.target.value)}
                                className="h-8"
                              />
                            ) : (
                              checkType.description
                            )}
                          </TableCell>
                          <TableCell>
                            {getCategoryBadge(checkType.category)}
                          </TableCell>
                          <TableCell>
                            {isEditing ? (
                              <Input
                                type="number"
                                value={checkType.validity_period_months || ''}
                                onChange={(e) => handleFieldChange(
                                  checkType.id, 
                                  'validity_period_months', 
                                  e.target.value ? parseInt(e.target.value) : null
                                )}
                                className="h-8 w-20"
                              />
                            ) : (
                              <span>
                                {checkType.validity_period_months 
                                  ? `${checkType.validity_period_months} mo` 
                                  : checkType.validity_period_days 
                                    ? `${checkType.validity_period_days} days`
                                    : 'N/A'}
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            {isEditing ? (
                              <Input
                                type="number"
                                value={checkType.warning_days || 60}
                                onChange={(e) => handleFieldChange(
                                  checkType.id, 
                                  'warning_days', 
                                  parseInt(e.target.value) || 60
                                )}
                                className="h-8 w-16"
                              />
                            ) : (
                              `${checkType.warning_days}d`
                            )}
                          </TableCell>
                          <TableCell>
                            {isEditing ? (
                              <Input
                                type="number"
                                value={checkType.critical_days || 14}
                                onChange={(e) => handleFieldChange(
                                  checkType.id, 
                                  'critical_days', 
                                  parseInt(e.target.value) || 14
                                )}
                                className="h-8 w-16"
                              />
                            ) : (
                              `${checkType.critical_days}d`
                            )}
                          </TableCell>
                          <TableCell>
                            <Switch
                              checked={checkType.requires_medical === true}
                              onCheckedChange={(checked) => handleFieldChange(
                                checkType.id, 
                                'requires_medical', 
                                checked
                              )}
                              disabled={!isEditing}
                            />
                          </TableCell>
                          <TableCell>
                            <Switch
                              checked={checkType.is_active === true}
                              onCheckedChange={(checked) => handleToggleActive(checkType.id, checked)}
                            />
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              {isEditing ? (
                                <>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleSave(checkType)}
                                  >
                                    <Save className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={handleCancel}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </>
                              ) : (
                                <>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleEdit(checkType)}
                                  >
                                    <Edit2 className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleDelete(checkType.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}