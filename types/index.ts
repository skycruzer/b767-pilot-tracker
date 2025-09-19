import { Database, Tables } from './database'

// Base table types
export type Pilot = Tables<'pilots'>
export type PilotCheck = Tables<'pilot_checks'>
export type CheckType = Tables<'check_types'>
export type Fleet = Tables<'fleet'>
export type PilotFleetAssignment = Tables<'pilot_fleet_assignments'>
export type SystemRequirement = Tables<'system_requirements'>
export type ExpiryNotification = Tables<'expiry_notifications'>

// Insert/Update types
export type PilotInsert = Database['public']['Tables']['pilots']['Insert']
export type PilotUpdate = Database['public']['Tables']['pilots']['Update']
export type PilotCheckInsert = Database['public']['Tables']['pilot_checks']['Insert']
export type PilotCheckUpdate = Database['public']['Tables']['pilot_checks']['Update']
export type FleetInsert = Database['public']['Tables']['fleet']['Insert']
export type FleetUpdate = Database['public']['Tables']['fleet']['Update']

// Extended types with relationships
export interface PilotWithRelations extends Pilot {
  pilot_fleet_assignments?: Array<PilotFleetAssignment & {
    fleet?: Fleet
  }>
  pilot_checks?: Array<PilotCheck & {
    check_types?: CheckType
  }>
}

export interface PilotCheckWithRelations extends PilotCheck {
  check_types?: CheckType
  pilots?: Pilot
}

export interface FleetWithAssignments extends Fleet {
  pilot_fleet_assignments?: Array<PilotFleetAssignment & {
    pilots?: Pilot
  }>
}

// Enhanced pilot type with computed fields
export interface PilotSummary extends Pilot {
  assignedAircraft: string
  totalChecks: number
  expiredChecks: number
  expiringChecks: number
}

// Dashboard statistics types
export interface DashboardStats {
  activePilots: number
  captainCount: number
  firstOfficerCount: number
  triCount: number
  treCount: number
  expired: number
  expiringIn60Days: number
  upcomingRenewals: number
  activeAircraft: number
  pilotRatio: PilotRatioResult | null
  triTreCompliance: TriTreComplianceResult | null
  checks: PilotCheckWithRelations[]
}

// Database function return types
export interface PilotRatioResult {
  active_pilots: number
  active_aircraft: number
  required_ratio: number
  pilots_needed: number
  surplus_shortage: number
  status: string
}

export interface TriTreComplianceResult {
  total_pilots: number
  total_tri: number
  total_tre: number
  tri_required: number
  tre_required: number
  tri_surplus_shortage: number
  tre_surplus_shortage: number
  tri_status: string
  tre_status: string
}

export interface PilotStatisticsResult {
  active_pilots: number
  captain_count: number
  first_officer_count: number
  tri_count: number
  tre_count: number
}

export interface ExpiryStatisticsResult {
  expired_count: number
  expiring_in_60_days: number
  upcoming_renewals: number
}

export interface MonthlyExpiryData {
  month: string
  count: number
}

export interface CategoryDistributionData {
  category: string
  count: number
}

export interface ChartData {
  monthlyExpiries: MonthlyExpiryData[]
  categoryDistribution: CategoryDistributionData[]
}

// Form data types
export interface PilotFormData {
  employee_id: string
  first_name: string
  last_name: string
  email?: string
  phone?: string
  birth_date?: string
  passport_number?: string
  passport_issue_date?: string
  passport_expiry_date?: string
  status?: 'active' | 'inactive' | 'on_leave'
  is_tri?: boolean
  is_tre?: boolean
  tri_expiry_date?: string
  tre_expiry_date?: string
  role?: 'CPT' | 'FO'
}

export interface FleetFormData {
  aircraft_registration: string
  aircraft_type?: string
  status?: 'active' | 'maintenance' | 'stored'
  date_acquired?: string
  notes?: string
}

export interface CheckFormData {
  pilot_id: string
  check_type_id: string
  expiry_date: string
  renewal_date?: string
  completed_date?: string
  status?: 'valid' | 'expiring_soon' | 'expired'
  notes?: string
}

// Enum types for better type safety
export type PilotStatus = 'active' | 'inactive' | 'on_leave'
export type PilotRole = 'CPT' | 'FO'
export type FleetStatus = 'active' | 'maintenance' | 'stored'
export type CheckStatus = 'valid' | 'expiring_soon' | 'expired'
export type NotificationType = 'warning' | 'critical' | 'expired'

// API response types
export interface ApiResponse<T> {
  data?: T
  error?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  pageSize: number
  totalPages: number
}

// Error types
export interface AppError {
  message: string
  code?: string
  details?: unknown
}

// User authentication types
export interface UserRole {
  role: 'admin' | 'user'
}

export interface AuthUser {
  id: string
  email: string
  user_metadata: UserRole & {
    full_name?: string
  }
}

// Table filter and sort types
export interface TableFilters {
  status?: string[]
  role?: string[]
  search?: string
}

export interface TableSort {
  column: string
  direction: 'asc' | 'desc'
}