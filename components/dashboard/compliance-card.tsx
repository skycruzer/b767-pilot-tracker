'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { AlertTriangle, CheckCircle2, Users, Plane } from 'lucide-react'

interface ComplianceCardProps {
  title: string
  current: number
  required: number
  type: 'pilots' | 'tri' | 'tre' | 'aircraft'
}

export function ComplianceCard({ title, current, required, type }: ComplianceCardProps) {
  const surplus = current - required
  const isCompliant = surplus >= 0
  const percentage = Math.round((current / required) * 100) || 0

  const getIcon = () => {
    switch (type) {
      case 'aircraft':
        return <Plane className="h-4 w-4" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  const getStatusColor = () => {
    if (percentage >= 100) return 'text-green-600 bg-green-50'
    if (percentage >= 90) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <Badge
            variant="secondary"
            className={cn('font-normal', getStatusColor())}
          >
            {isCompliant ? (
              <CheckCircle2 className="mr-1 h-3 w-3" />
            ) : (
              <AlertTriangle className="mr-1 h-3 w-3" />
            )}
            {isCompliant ? 'Compliant' : 'Shortage'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold">{current}</div>
            <p className="text-xs text-muted-foreground">
              Required: {required}
            </p>
          </div>
          <div className="text-right">
            <div className={cn(
              'text-lg font-semibold',
              isCompliant ? 'text-green-600' : 'text-red-600'
            )}>
              {surplus > 0 ? '+' : ''}{surplus}
            </div>
            <p className="text-xs text-muted-foreground">{percentage}%</p>
          </div>
        </div>
        <div className="mt-3">
          <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full transition-all',
                percentage >= 100
                  ? 'bg-green-500'
                  : percentage >= 90
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              )}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}