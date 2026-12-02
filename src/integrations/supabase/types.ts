export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      gem_leads: {
        Row: {
          birth_place: string | null
          birth_time: string | null
          chat: Json | null
          concern: string | null
          created_at: string
          dob: string | null
          gender: string | null
          id: string
          name: string | null
          phone: string
          recommendation: Json | null
        }
        Insert: {
          birth_place?: string | null
          birth_time?: string | null
          chat?: Json | null
          concern?: string | null
          created_at?: string
          dob?: string | null
          gender?: string | null
          id?: string
          name?: string | null
          phone: string
          recommendation?: Json | null
        }
        Update: {
          birth_place?: string | null
          birth_time?: string | null
          chat?: Json | null
          concern?: string | null
          created_at?: string
          dob?: string | null
          gender?: string | null
          id?: string
          name?: string | null
          phone?: string
          recommendation?: Json | null
        }
        Relationships: []
      }
      kundli_orders: {
        Row: {
          amount: number
          birth_place: string | null
          birth_time: string | null
          channel: string
          created_at: string
          dob: string
          email: string | null
          full_name: string
          gender: string | null
          id: string
          operator_name: string | null
          order_no: string
          payment_mode: string | null
          payment_status: string
          phone: string
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          report: Json | null
          store_id: string | null
          tier: string
        }
        Insert: {
          amount: number
          birth_place?: string | null
          birth_time?: string | null
          channel?: string
          created_at?: string
          dob: string
          email?: string | null
          full_name: string
          gender?: string | null
          id?: string
          operator_name?: string | null
          order_no: string
          payment_mode?: string | null
          payment_status?: string
          phone: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          report?: Json | null
          store_id?: string | null
          tier: string
        }
        Update: {
          amount?: number
          birth_place?: string | null
          birth_time?: string | null
          channel?: string
          created_at?: string
          dob?: string
          email?: string | null
          full_name?: string
          gender?: string | null
          id?: string
          operator_name?: string | null
          order_no?: string
          payment_mode?: string | null
          payment_status?: string
          phone?: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          report?: Json | null
          store_id?: string | null
          tier?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          amount_paise: number
          created_at: string
          currency: string
          email: string
          email_status: string
          id: string
          input_data: Json
          payment_status: string
          provider_order_id: string | null
          provider_payment_id: string | null
          report_status: string
          service_slug: string
          template_id: string | null
          user_id: string
        }
        Insert: {
          amount_paise: number
          created_at?: string
          currency?: string
          email: string
          email_status?: string
          id?: string
          input_data?: Json
          payment_status?: string
          provider_order_id?: string | null
          provider_payment_id?: string | null
          report_status?: string
          service_slug: string
          template_id?: string | null
          user_id: string
        }
        Update: {
          amount_paise?: number
          created_at?: string
          currency?: string
          email?: string
          email_status?: string
          id?: string
          input_data?: Json
          payment_status?: string
          provider_order_id?: string | null
          provider_payment_id?: string | null
          report_status?: string
          service_slug?: string
          template_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "report_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_events: {
        Row: {
          created_at: string
          event_type: string
          order_id: string | null
          provider_event_id: string
        }
        Insert: {
          created_at?: string
          event_type: string
          order_id?: string | null
          provider_event_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          order_id?: string | null
          provider_event_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          carats: number | null
          id: string
          inventory: number
          label: string
          premium: boolean
          price_paise: number | null
          product_id: string
        }
        Insert: {
          carats?: number | null
          id?: string
          inventory?: number
          label?: string
          premium?: boolean
          price_paise?: number | null
          product_id: string
        }
        Update: {
          carats?: number | null
          id?: string
          inventory?: number
          label?: string
          premium?: boolean
          price_paise?: number | null
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category: string
          certification_details: string | null
          created_at: string
          description: string
          id: string
          image_path: string | null
          name: string
          published: boolean
          slug: string
        }
        Insert: {
          category?: string
          certification_details?: string | null
          created_at?: string
          description?: string
          id?: string
          image_path?: string | null
          name: string
          published?: boolean
          slug: string
        }
        Update: {
          category?: string
          certification_details?: string | null
          created_at?: string
          description?: string
          id?: string
          image_path?: string | null
          name?: string
          published?: boolean
          slug?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string
          id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id?: string
        }
        Relationships: []
      }
      report_jobs: {
        Row: {
          attempts: number
          created_at: string
          id: string
          next_attempt_at: string | null
          order_id: string
          safe_error: string | null
          status: string
        }
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          next_attempt_at?: string | null
          order_id: string
          safe_error?: string | null
          status?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          next_attempt_at?: string | null
          order_id?: string
          safe_error?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "report_jobs_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      report_templates: {
        Row: {
          created_at: string
          id: string
          sections: Json
          service_slug: string
          title: string
          version: number
        }
        Insert: {
          created_at?: string
          id?: string
          sections?: Json
          service_slug: string
          title: string
          version?: number
        }
        Update: {
          created_at?: string
          id?: string
          sections?: Json
          service_slug?: string
          title?: string
          version?: number
        }
        Relationships: []
      }
      reports: {
        Row: {
          calculations: Json
          created_at: string
          id: string
          order_id: string
          storage_path: string
          user_id: string
        }
        Insert: {
          calculations?: Json
          created_at?: string
          id?: string
          order_id: string
          storage_path: string
          user_id: string
        }
        Update: {
          calculations?: Json
          created_at?: string
          id?: string
          order_id?: string
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      service_settings: {
        Row: {
          enabled: boolean
          price_paise: number | null
          slug: string
          updated_at: string
        }
        Insert: {
          enabled?: boolean
          price_paise?: number | null
          slug: string
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          price_paise?: number | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      studio_ai_access: {
        Row: {
          id: string
          paused: boolean
          reason: string | null
          requires: string | null
          status_code: number | null
          updated_at: string
        }
        Insert: {
          id?: string
          paused?: boolean
          reason?: string | null
          requires?: string | null
          status_code?: number | null
          updated_at?: string
        }
        Update: {
          id?: string
          paused?: boolean
          reason?: string | null
          requires?: string | null
          status_code?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      studio_reports: {
        Row: {
          calculations: Json
          client_name: string
          created_at: string
          id: string
          input_data: Json
          owner_id: string
          report_text: string
          safe_error: string | null
          service: string
          status: string
          storage_path: string | null
          updated_at: string
        }
        Insert: {
          calculations?: Json
          client_name: string
          created_at?: string
          id?: string
          input_data?: Json
          owner_id: string
          report_text?: string
          safe_error?: string | null
          service: string
          status?: string
          storage_path?: string | null
          updated_at?: string
        }
        Update: {
          calculations?: Json
          client_name?: string
          created_at?: string
          id?: string
          input_data?: Json
          owner_id?: string
          report_text?: string
          safe_error?: string | null
          service?: string
          status?: string
          storage_path?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "studio_reports_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          role: string
          user_id: string
        }
        Insert: {
          role: string
          user_id: string
        }
        Update: {
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
