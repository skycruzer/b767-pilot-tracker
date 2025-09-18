import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Settings,
  Users,
  FileCheck,
  Bell,
  Shield,
  Database,
  Plane,
  ChevronRight
} from 'lucide-react'

const settingsCategories = [
  {
    title: 'Fleet Configuration',
    description: 'Set the number of aircraft in your B767 fleet',
    icon: Plane,
    href: '/settings/fleet-config',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  },
  {
    title: 'Crew Requirements',
    description: 'Configure pilot-to-aircraft ratios and staffing requirements',
    icon: Users,
    href: '/settings/crew-requirements',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    title: 'Check Types',
    description: 'Manage certification types, expiry periods, and warning thresholds',
    icon: FileCheck,
    href: '/settings/check-types',
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  },
  {
    title: 'Notifications',
    description: 'Configure email alerts for expiring certifications and compliance issues',
    icon: Bell,
    href: '/settings/notifications',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50'
  }
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Configure system settings and manage application preferences
        </p>
      </div>

      {/* Settings Categories Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {settingsCategories.map((category) => {
          const Icon = category.icon
          return (
            <Link key={category.href} href={category.href}>
              <Card className="h-full transition-all hover:shadow-md cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${category.bgColor}`}>
                      <Icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="mt-4">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          )
        })}
      </div>

    </div>
  )
}