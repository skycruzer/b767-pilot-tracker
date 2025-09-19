export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      check_types: {
        Row: {
          category: string | null
          code: string
          created_at: string | null
          critical_days: number | null
          description: string | null
          id: string
          is_active: boolean | null
          validity_period_months: number | null
          warning_days: number | null
        }
        Insert: {
          category?: string | null
          code: string
          created_at?: string | null
          critical_days?: number | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          validity_period_months?: number | null
          warning_days?: number | null
        }
        Update: {
          category?: string | null
          code?: string
          created_at?: string | null
          critical_days?: number | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          validity_period_months?: number | null
          warning_days?: number | null
        }
        Relationships: []
      }
      expiry_notifications: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          id: string
          notification_type: string | null
          pilot_check_id: string | null
          sent_at: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          id?: string
          notification_type?: string | null
          pilot_check_id?: string | null
          sent_at?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          id?: string
          notification_type?: string | null
          pilot_check_id?: string | null
          sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expiry_notifications_pilot_check_id_fkey"
            columns: ["pilot_check_id"]
            isOneToOne: false
            referencedRelation: "pilot_checks"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet: {
        Row: {
          aircraft_registration: string
          aircraft_type: string | null
          created_at: string | null
          date_acquired: string | null
          id: string
          notes: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          aircraft_registration: string
          aircraft_type?: string | null
          created_at?: string | null
          date_acquired?: string | null
          id?: string
          notes?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          aircraft_registration?: string
          aircraft_type?: string | null
          created_at?: string | null
          date_acquired?: string | null
          id?: string
          notes?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      pilot_checks: {
        Row: {
          check_type_id: string | null
          completed_date: string | null
          created_at: string | null
          expiry_date: string
          id: string
          notes: string | null
          pilot_id: string | null
          renewal_date: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          check_type_id?: string | null
          completed_date?: string | null
          created_at?: string | null
          expiry_date: string
          id?: string
          notes?: string | null
          pilot_id?: string | null
          renewal_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          check_type_id?: string | null
          completed_date?: string | null
          created_at?: string | null
          expiry_date?: string
          id?: string
          notes?: string | null
          pilot_id?: string | null
          renewal_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pilot_checks_check_type_id_fkey"
            columns: ["check_type_id"]
            isOneToOne: false
            referencedRelation: "check_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pilot_checks_pilot_id_fkey"
            columns: ["pilot_id"]
            isOneToOne: false
            referencedRelation: "pilots"
            referencedColumns: ["id"]
          },
        ]
      }
      pilot_fleet_assignments: {
        Row: {
          aircraft_id: string | null
          assignment_date: string | null
          created_at: string | null
          id: string
          is_primary: boolean | null
          pilot_id: string | null
        }
        Insert: {
          aircraft_id?: string | null
          assignment_date?: string | null
          created_at?: string | null
          id?: string
          is_primary?: boolean | null
          pilot_id?: string | null
        }
        Update: {
          aircraft_id?: string | null
          assignment_date?: string | null
          created_at?: string | null
          id?: string
          is_primary?: boolean | null
          pilot_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pilot_fleet_assignments_aircraft_id_fkey"
            columns: ["aircraft_id"]
            isOneToOne: false
            referencedRelation: "fleet"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pilot_fleet_assignments_pilot_id_fkey"
            columns: ["pilot_id"]
            isOneToOne: false
            referencedRelation: "pilots"
            referencedColumns: ["id"]
          },
        ]
      }
      pilots: {
        Row: {
          birth_date: string | null
          created_at: string | null
          email: string | null
          employee_id: string
          first_name: string
          id: string
          is_tre: boolean | null
          is_tri: boolean | null
          last_name: string
          passport_expiry_date: string | null
          passport_issue_date: string | null
          passport_number: string | null
          phone: string | null
          status: string | null
          tre_expiry_date: string | null
          tri_expiry_date: string | null
          updated_at: string | null
        }
        Insert: {
          birth_date?: string | null
          created_at?: string | null
          email?: string | null
          employee_id: string
          first_name: string
          id?: string
          is_tre?: boolean | null
          is_tri?: boolean | null
          last_name: string
          passport_expiry_date?: string | null
          passport_issue_date?: string | null
          passport_number?: string | null
          phone?: string | null
          status?: string | null
          tre_expiry_date?: string | null
          tri_expiry_date?: string | null
          updated_at?: string | null
        }
        Update: {
          birth_date?: string | null
          created_at?: string | null
          email?: string | null
          employee_id?: string
          first_name?: string
          id?: string
          is_tre?: boolean | null
          is_tri?: boolean | null
          last_name?: string
          passport_expiry_date?: string | null
          passport_issue_date?: string | null
          passport_number?: string | null
          phone?: string | null
          status?: string | null
          tre_expiry_date?: string | null
          tri_expiry_date?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      system_requirements: {
        Row: {
          description: string | null
          id: string
          requirement_type: string
          updated_at: string | null
          updated_by: string | null
          value: number
        }
        Insert: {
          description?: string | null
          id?: string
          requirement_type: string
          updated_at?: string | null
          updated_by?: string | null
          value: number
        }
        Update: {
          description?: string | null
          id?: string
          requirement_type?: string
          updated_at?: string | null
          updated_by?: string | null
          value?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_pilot_to_hull_ratio: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_aircraft: number
          active_pilots: number
          pilots_needed: number
          required_ratio: number
          status: string
          surplus_shortage: number
        }[]
      }
      check_tri_tre_compliance: {
        Args: Record<PropertyKey, never>
        Returns: {
          total_pilots: number
          total_tre: number
          total_tri: number
          tre_required: number
          tre_status: string
          tre_surplus_shortage: number
          tri_required: number
          tri_status: string
          tri_surplus_shortage: number
        }[]
      }
      days_until_expiry: {
        Args: { expiry_date: string }
        Returns: number
      }
      get_pilot_statistics: {
        Args: Record<PropertyKey, never>
        Returns: {
          total_pilots: number
          active_pilots: number
          inactive_pilots: number
          on_leave_pilots: number
          captains: number
          first_officers: number
          tri_count: number
          tre_count: number
        }[]
      }
      get_expiry_statistics: {
        Args: Record<PropertyKey, never>
        Returns: {
          expired_checks: number
          expiring_soon_checks: number
          valid_checks: number
          total_checks: number
        }[]
      }
      get_monthly_expiry_data: {
        Args: Record<PropertyKey, never>
        Returns: {
          month: string
          expiring_count: number
          categories: string[]
        }[]
      }
      get_check_category_distribution: {
        Args: Record<PropertyKey, never>
        Returns: {
          category: string
          count: number
        }[]
      }
      user_has_admin_role: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']