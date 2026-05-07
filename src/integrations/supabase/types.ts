export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          user_id: string
          role: Database["public"]["Enums"]["user_role"]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          role?: Database["public"]["Enums"]["user_role"]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          role?: Database["public"]["Enums"]["user_role"]
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      products: {
        Row: {
          id: string
          name: string
          price: number
          category: string
          images: Json
          description: string | null
          dimensions: string | null
          care: string | null
          in_stock: boolean
          is_new: boolean
          collection: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          price: number
          category: string
          images?: Json
          description?: string | null
          dimensions?: string | null
          care?: string | null
          in_stock?: boolean
          is_new?: boolean
          collection?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          price?: number
          category?: string
          images?: Json
          description?: string | null
          dimensions?: string | null
          care?: string | null
          in_stock?: boolean
          is_new?: boolean
          collection?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      workshops: {
        Row: {
          id: string
          title: string
          date: string
          time: string
          duration: string
          format: string
          price: number
          max_participants: number
          current_participants: number
          description: string | null
          includes: Json
          level: string | null
          what_you_create: string | null
          take_home: string | null
          result_image: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          title: string
          date: string
          time: string
          duration: string
          format: string
          price: number
          max_participants: number
          current_participants?: number
          description?: string | null
          includes?: Json
          level?: string | null
          what_you_create?: string | null
          take_home?: string | null
          result_image?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          date?: string
          time?: string
          duration?: string
          format?: string
          price?: number
          max_participants?: number
          current_participants?: number
          description?: string | null
          includes?: Json
          level?: string | null
          what_you_create?: string | null
          take_home?: string | null
          result_image?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      workshop_bookings: {
        Row: {
          id: string
          user_id: string
          workshop_id: string
          workshop_title: string
          workshop_date: string
          workshop_time: string
          selected_format: string
          level: string | null
          price: number
          payment_status: string
          customer_name: string
          customer_phone: string
          customer_email: string
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          workshop_id: string
          workshop_title: string
          workshop_date: string
          workshop_time: string
          selected_format: string
          level?: string | null
          price: number
          payment_status?: string
          customer_name: string
          customer_phone: string
          customer_email: string
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          workshop_id?: string
          workshop_title?: string
          workshop_date?: string
          workshop_time?: string
          selected_format?: string
          level?: string | null
          price?: number
          payment_status?: string
          customer_name?: string
          customer_phone?: string
          customer_email?: string
          comment?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "workshop_bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workshop_bookings_workshop_id_fkey"
            columns: ["workshop_id"]
            isOneToOne: false
            referencedRelation: "workshops"
            referencedColumns: ["id"]
          }
        ]
      }
      feedback_requests: {
        Row: {
          id: string
          user_id: string | null
          name: string
          email: string
          message: string
          source: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          name: string
          email: string
          message: string
          source?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          name?: string
          email?: string
          message?: string
          source?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "feedback_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      orders: {
        Row: {
          id: string
          user_id: string | null
          status: Database["public"]["Enums"]["order_status"]
          total: number
          items: Json
          customer_name: string
          customer_phone: string
          customer_email: string
          customer_type: string
          delivery_method: string
          delivery_type: string
          city: string
          full_address: string | null
          recipient_type: string
          recipient_name: string | null
          recipient_phone: string | null
          legal_company_name: string | null
          legal_inn: string | null
          contact_method: string
          payment_method: string
          comment: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          total: number
          items: Json
          customer_name: string
          customer_phone: string
          customer_email: string
          customer_type?: string
          delivery_method?: string
          delivery_type?: string
          city?: string
          full_address?: string | null
          recipient_type?: string
          recipient_name?: string | null
          recipient_phone?: string | null
          legal_company_name?: string | null
          legal_inn?: string | null
          contact_method?: string
          payment_method?: string
          comment?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          total?: number
          items?: Json
          customer_name?: string
          customer_phone?: string
          customer_email?: string
          customer_type?: string
          delivery_method?: string
          delivery_type?: string
          city?: string
          full_address?: string | null
          recipient_type?: string
          recipient_name?: string | null
          recipient_phone?: string | null
          legal_company_name?: string | null
          legal_inn?: string | null
          contact_method?: string
          payment_method?: string
          comment?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: {
      order_status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
      user_role: "admin" | "user"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
