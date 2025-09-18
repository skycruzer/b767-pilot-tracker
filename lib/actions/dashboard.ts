import { createServerComponentClient } from '@/lib/supabase/server'
import { differenceInDays } from 'date-fns'

export async function getDashboardStats() {
  const supabase = await createServerComponentClient()

  // Get active pilots count
  const { data: pilots, error: pilotsError } = await supabase
    .from('pilots')
    .select('*', { count: 'exact' })
    .eq('status', 'active')

  // Get all pilot checks
  const { data: checks, error: checksError } = await supabase
    .from('pilot_checks')
    .select(`
      *,
      check_types (
        code,
        description,
        warning_days,
        critical_days
      )
    `)

  // Get fleet data
  const { data: fleet, error: fleetError } = await supabase
    .from('fleet')
    .select('*', { count: 'exact' })
    .eq('status', 'active')

  // Get system requirements
  const { data: requirements, error: reqError } = await supabase
    .from('system_requirements')
    .select('*')

  // Call stored functions for compliance
  const { data: pilotRatio } = await supabase
    .rpc('calculate_pilot_to_hull_ratio')

  const { data: triTreCompliance } = await supabase
    .rpc('check_tri_tre_compliance')

  // Calculate expiry statistics
  let expiringIn60Days = 0
  let expired = 0
  let upcomingRenewals = 0

  const today = new Date()

  if (checks) {
    checks.forEach((check) => {
      const daysUntilExpiry = differenceInDays(new Date(check.expiry_date), today)

      if (daysUntilExpiry < 0) {
        expired++
      } else if (daysUntilExpiry <= 60) {
        expiringIn60Days++
      }

      if (daysUntilExpiry >= 0 && daysUntilExpiry <= 30) {
        upcomingRenewals++
      }
    })
  }

  // Get TRI/TRE counts
  const { data: triCount } = await supabase
    .from('pilots')
    .select('*', { count: 'exact' })
    .eq('status', 'active')
    .eq('is_tri', true)

  const { data: treCount } = await supabase
    .from('pilots')
    .select('*', { count: 'exact' })
    .eq('status', 'active')
    .eq('is_tre', true)

  // Get Captain and First Officer counts
  const { data: captains } = await supabase
    .from('pilots')
    .select('*', { count: 'exact' })
    .eq('status', 'active')
    .eq('role', 'CPT')

  const { data: firstOfficers } = await supabase
    .from('pilots')
    .select('*', { count: 'exact' })
    .eq('status', 'active')
    .eq('role', 'FO')

  return {
    activePilots: pilots?.length || 0,
    captainCount: captains?.length || 0,
    firstOfficerCount: firstOfficers?.length || 0,
    expiringIn60Days,
    expired,
    upcomingRenewals,
    activeAircraft: fleet?.length || 0,
    pilotRatio: pilotRatio?.[0] || null,
    triTreCompliance: triTreCompliance?.[0] || null,
    triCount: triCount?.length || 0,
    treCount: treCount?.length || 0,
    checks: checks || [],
  }
}

export async function getExpiryChartData() {
  const supabase = await createServerComponentClient()

  const { data: checks } = await supabase
    .from('pilot_checks')
    .select(`
      expiry_date,
      status,
      check_types (
        category
      )
    `)

  if (!checks) return { monthlyExpiries: [], categoryDistribution: [] }

  // Group by month
  const monthlyData: { [key: string]: number } = {}
  const categoryData: { [key: string]: number } = {}

  checks.forEach((check) => {
    // Monthly grouping
    const month = new Date(check.expiry_date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    })
    monthlyData[month] = (monthlyData[month] || 0) + 1

    // Category grouping
    const category = check.check_types?.category || 'Other'
    categoryData[category] = (categoryData[category] || 0) + 1
  })

  // Convert to array format for charts
  const monthlyExpiries = Object.entries(monthlyData)
    .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
    .slice(0, 12) // Next 12 months
    .map(([month, count]) => ({ month, count }))

  const categoryDistribution = Object.entries(categoryData)
    .map(([category, count]) => ({ category, count }))

  return { monthlyExpiries, categoryDistribution }
}