import { getPilotById } from '@/lib/actions/pilots'
import { PilotForm } from '@/components/pilots/pilot-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { notFound } from 'next/navigation'

interface PageParams {
  params: Promise<{ id: string }>
}

export default async function EditPilotPage({ params }: PageParams) {
  const { id } = await params
  const pilot = await getPilotById(id)

  if (!pilot) {
    notFound()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/pilots/${id}`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Pilot</h1>
          <p className="text-muted-foreground">
            Update pilot information for {pilot.first_name} {pilot.last_name}
          </p>
        </div>
      </div>

      {/* Form */}
      <PilotForm pilot={pilot} mode="edit" />
    </div>
  )
}