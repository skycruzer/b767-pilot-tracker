import { createServerComponentClient } from '@/lib/supabase/server'
import { differenceInDays } from 'date-fns'
import type {
  DashboardStats,
  PilotStatisticsResult,
  ExpiryStatisticsResult,
  PilotRatioResult,
  TriTreComplianceResult,
  ChartData,
  MonthlyExpiryData,
  CategoryDistributionData,
  PilotCheckWithRelations
} from '@/types'

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createServerComponentClient()

  // Execute all queries in parallel for maximum performance
  const [
    { data: pilotStats },
    { data: expiryStats },
    { data: fleet },
    { data: requirements },
    { data: pilotRatio },
    { data: triTreCompliance },
    { data: checks }
  ] = await Promise.all([
    // Get aggregated pilot statistics using optimized database function
    supabase.rpc('get_pilot_statistics'),

    // Get expiry statistics using optimized database function
    supabase.rpc('get_expiry_statistics'),

    // Get active fleet count
    supabase
      .from('fleet')
      .select('id')
      .eq('status', 'active'),

    // Get system requirements
    supabase
      .from('system_requirements')
      .select('*'),

    // Call stored functions for compliance in parallel
    supabase.rpc('calculate_pilot_to_hull_ratio'),
    supabase.rpc('check_tri_tre_compliance'),

    // Get minimal check data for additional processing if needed
    supabase
      .from('pilot_checks')
      .select(`
        expiry_date,
        check_types (
          code,
          description
        )
      `)
      .limit(1000) // Limit to prevent excessive data transfer
  ])

  // Extract statistics from database functions - map database field names
  const pilotData = pilotStats?.[0] || {
    total_pilots: 0,
    active_pilots: 0,
    inactive_pilots: 0,
    on_leave_pilots: 0,
    captains: 0,
    first_officers: 0,
    tri_count: 0,
    tre_count: 0
  }

  const expiryData = expiryStats?.[0] || {
    expired_checks: 0,
    expiring_soon_checks: 0,
    valid_checks: 0,
    total_checks: 0
  }

  return {
    activePilots: Number(pilotData.active_pilots),
    captainCount: Number(pilotData.captains),
    firstOfficerCount: Number(pilotData.first_officers),
    triCount: Number(pilotData.tri_count),
    treCount: Number(pilotData.tre_count),
    expired: Number(expiryData.expired_checks),
    expiringIn60Days: Number(expiryData.expiring_soon_checks),
    upcomingRenewals: Number(expiryData.valid_checks),
    activeAircraft: fleet?.length || 0,
    pilotRatio: pilotRatio?.[0] || null,
    triTreCompliance: triTreCompliance?.[0] || null,
    checks: (checks as PilotCheckWithRelations[]) || [],
  }
}

export async function getExpiryChartData(): Promise<ChartData> {
  const supabase = await createServerComponentClient()

  // Execute both chart data queries in parallel using optimized database functions
  const [
    { data: monthlyData },
    { data: categoryData }
  ] = await Promise.all([
    supabase.rpc('get_monthly_expiry_data'),
    supabase.rpc('get_check_category_distribution')
  ])

  // Convert database results to chart format
  const monthlyExpiries: MonthlyExpiryData[] = (monthlyData || []).map(item => ({
    month: item.month,
    count: Number(item.expiring_count)
  }))

  const categoryDistribution: CategoryDistributionData[] = (categoryData || []).map(item => ({
    category: item.category,
    count: Number(item.count)
  }))

  return { monthlyExpiries, categoryDistribution }
}