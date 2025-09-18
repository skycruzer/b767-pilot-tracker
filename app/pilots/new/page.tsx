import { PilotForm } from '@/components/pilots/pilot-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NewPilotPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/pilots">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Pilot</h1>
          <p className="text-muted-foreground">
            Create a new pilot record in the system
          </p>
        </div>
      </div>

      {/* Form */}
      <PilotForm mode="create" />
    </div>
  )
}