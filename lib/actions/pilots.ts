import { createServerComponentClient } from '@/lib/supabase/server'
import { createClient } from '@/lib/supabase/client'

export async function getPilots() {
  const supabase = await createServerComponentClient()

  const { data: pilots, error } = await supabase
    .from('pilots')
    .select(`
      *,
      pilot_fleet_assignments (
        aircraft_id,
        fleet (
          aircraft_registration
        )
      ),
      pilot_checks (
        id,
        expiry_date,
        status,
        check_types (
          code,
          description
        )
      )
    `)
    .order('employee_id')

  if (error) {
    console.error('Error fetching pilots:', error)
    return []
  }

  // Process pilot data to include summary information
  return pilots.map(pilot => ({
    ...pilot,
    assignedAircraft: pilot.pilot_fleet_assignments?.map((a: any) =>
      a.fleet?.aircraft_registration
    ).filter(Boolean).join(', ') || 'Unassigned',
    totalChecks: pilot.pilot_checks?.length || 0,
    expiredChecks: pilot.pilot_checks?.filter((c: any) =>
      c.status === 'expired'
    ).length || 0,
    expiringChecks: pilot.pilot_checks?.filter((c: any) =>
      c.status === 'expiring_soon'
    ).length || 0,
  }))
}

export async function getPilotById(id: string) {
  const supabase = await createServerComponentClient()

  const { data: pilot, error } = await supabase
    .from('pilots')
    .select(`
      *,
      pilot_fleet_assignments (
        *,
        fleet (*)
      ),
      pilot_checks (
        *,
        check_types (*)
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching pilot:', error)
    return null
  }

  return pilot
}

export async function createPilot(data: any) {
  const supabase = createClient()

  const { data: pilot, error } = await supabase
    .from('pilots')
    .insert(data)
    .select()
    .single()

  if (error) {
    throw error
  }

  return pilot
}

export async function updatePilot(id: string, data: any) {
  const supabase = createClient()

  const { data: pilot, error } = await supabase
    .from('pilots')
    .update(data)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return pilot
}

export async function deletePilot(id: string) {
  const supabase = createClient()

  const { error } = await supabase
    .from('pilots')
    .delete()
    .eq('id', id)

  if (error) {
    throw error
  }

  return true
}