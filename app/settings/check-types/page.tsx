import { createServerComponentClient } from '@/lib/supabase/server'
import { CheckTypesManager } from '@/components/settings/check-types-manager'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

async function getCheckTypes() {
  const supabase = await createServerComponentClient()
  
  const { data: checkTypes } = await supabase
    .from('check_types')
    .select('*')
    .order('category', { ascending: true })
    .order('code', { ascending: true })
  
  return checkTypes || []
}

export default async function CheckTypesPage() {
  const checkTypes = await getCheckTypes()
  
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
          <h1 className="text-3xl font-bold tracking-tight">Check Types</h1>
          <p className="text-muted-foreground">
            Manage certification types and expiry thresholds
          </p>
        </div>
      </div>
      
      {/* Check Types Manager Component */}
      <CheckTypesManager initialCheckTypes={checkTypes} />
    </div>
  )
}