import { createServerComponentClient } from '@/lib/supabase/server'

export async function getFleet() {
  const supabase = await createServerComponentClient()

  const { data: fleet, error } = await supabase
    .from('fleet')
    .select(`
      *,
      pilot_fleet_assignments (
        id,
        pilot_id,
        is_primary,
        pilots (
          id,
          employee_id,
          first_name,
          last_name,
          status
        )
      )
    `)
    .order('aircraft_registration')

  if (error) {
    console.error('Error fetching fleet:', error)
    return []
  }

  // Process fleet data to include pilot counts
  return fleet.map(aircraft => ({
    ...aircraft,
    assignedPilots: aircraft.pilot_fleet_assignments?.length || 0,
    primaryPilots: aircraft.pilot_fleet_assignments?.filter((a: any) =>
      a.is_primary && a.pilots?.status === 'active'
    ).length || 0,
    pilots: aircraft.pilot_fleet_assignments?.map((a: any) => ({
      ...a.pilots,
      is_primary: a.is_primary
    })).filter(Boolean) || []
  }))
}

export async function getAircraftById(id: string) {
  const supabase = await createServerComponentClient()

  const { data: aircraft, error } = await supabase
    .from('fleet')
    .select(`
      *,
      pilot_fleet_assignments (
        *,
        pilots (*)
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching aircraft:', error)
    return null
  }

  return aircraft
}

export async function getAvailablePilots(aircraftId?: string) {
  const supabase = await createServerComponentClient()

  // Get all active pilots
  const { data: pilots } = await supabase
    .from('pilots')
    .select(`
      *,
      pilot_fleet_assignments (
        aircraft_id
      )
    `)
    .eq('status', 'active')
    .order('last_name')

  if (!pilots) return []

  // If aircraftId provided, mark which pilots are already assigned
  if (aircraftId) {
    return pilots.map(pilot => ({
      ...pilot,
      isAssigned: pilot.pilot_fleet_assignments?.some(
        (a: any) => a.aircraft_id === aircraftId
      ) || false
    }))
  }

  return pilots
}

export async function assignPilotToAircraft(
  pilotId: string,
  aircraftId: string,
  isPrimary: boolean = false
) {
  const supabase = await createServerComponentClient()

  // Check if assignment already exists
  const { data: existing } = await supabase
    .from('pilot_fleet_assignments')
    .select('id')
    .eq('pilot_id', pilotId)
    .eq('aircraft_id', aircraftId)
    .single()

  if (existing) {
    // Update existing assignment
    const { error } = await supabase
      .from('pilot_fleet_assignments')
      .update({ is_primary: isPrimary })
      .eq('id', existing.id)

    if (error) throw error
  } else {
    // Create new assignment
    const { error } = await supabase
      .from('pilot_fleet_assignments')
      .insert({
        pilot_id: pilotId,
        aircraft_id: aircraftId,
        is_primary: isPrimary
      })

    if (error) throw error
  }

  return true
}

export async function removePilotFromAircraft(pilotId: string, aircraftId: string) {
  const supabase = await createServerComponentClient()

  const { error } = await supabase
    .from('pilot_fleet_assignments')
    .delete()
    .eq('pilot_id', pilotId)
    .eq('aircraft_id', aircraftId)

  if (error) throw error

  return true
}