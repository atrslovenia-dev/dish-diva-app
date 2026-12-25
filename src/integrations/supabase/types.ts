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
      artists: {
        Row: {
          bio: string | null
          created_at: string
          id: string
          name: string
          slug: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          id?: string
          name: string
          slug?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          id?: string
          name?: string
          slug?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          ends_at: string | null
          id: string
          image_url: string | null
          leader: string | null
          location: string | null
          map_url: string | null
          price: number | null
          published: boolean
          starts_at: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          image_url?: string | null
          leader?: string | null
          location?: string | null
          map_url?: string | null
          price?: number | null
          published?: boolean
          starts_at: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          image_url?: string | null
          leader?: string | null
          location?: string | null
          map_url?: string | null
          price?: number | null
          published?: boolean
          starts_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      item_media: {
        Row: {
          alt_text: string | null
          caption: string | null
          created_at: string
          file_name: string | null
          height: number | null
          id: string
          is_primary: boolean
          item_id: string
          kind: Database["public"]["Enums"]["media_kind"]
          mime_type: string | null
          position: number
          size_bytes: number | null
          storage_path: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          file_name?: string | null
          height?: number | null
          id?: string
          is_primary?: boolean
          item_id: string
          kind?: Database["public"]["Enums"]["media_kind"]
          mime_type?: string | null
          position?: number
          size_bytes?: number | null
          storage_path: string
          width?: number | null
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          file_name?: string | null
          height?: number | null
          id?: string
          is_primary?: boolean
          item_id?: string
          kind?: Database["public"]["Enums"]["media_kind"]
          mime_type?: string | null
          position?: number
          size_bytes?: number | null
          storage_path?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "item_media_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "items"
            referencedColumns: ["id"]
          },
        ]
      }
      items: {
        Row: {
          artist_id: string | null
          attributes: NonNullable<Json>
          auction_current_bid: number | null
          auction_end_at: string | null
          auction_final_price: number | null
          auction_start_at: string | null
          auction_starting_price: number | null
          category: Database["public"]["Enums"]["item_category"]
          created_at: string
          created_by: string | null
          currency: string
          depth_cm: number | null
          description: string | null
          edition_number: number | null
          edition_size: number | null
          height_cm: number | null
          id: string
          inventory_count: number
          is_auction: boolean
          is_unique: boolean
          materials: string | null
          notes: string | null
          price: number | null
          published: boolean
          short_description: string | null
          show_in_vr: boolean
          sku: string | null
          slug: string | null
          status: Database["public"]["Enums"]["item_status"]
          subcategory: string | null
          tags: string[]
          technique: string | null
          title: string
          updated_at: string
          weight_g: number | null
          width_cm: number | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          artist_id?: string | null
          attributes?: NonNullable<Json>
          auction_current_bid?: number | null
          auction_end_at?: string | null
          auction_final_price?: number | null
          auction_start_at?: string | null
          auction_starting_price?: number | null
          category: Database["public"]["Enums"]["item_category"]
          created_at?: string
          created_by?: string | null
          currency?: string
          depth_cm?: number | null
          description?: string | null
          edition_number?: number | null
          edition_size?: number | null
          height_cm?: number | null
          id?: string
          inventory_count?: number
          is_auction?: boolean
          is_unique?: boolean
          materials?: string | null
          notes?: string | null
          price?: number | null
          published?: boolean
          short_description?: string | null
          show_in_vr?: boolean
          sku?: string | null
          slug?: string | null
          status?: Database["public"]["Enums"]["item_status"]
          subcategory?: string | null
          tags?: string[]
          technique?: string | null
          title: string
          updated_at?: string
          weight_g?: number | null
          width_cm?: number | null
          year?: number | null
        }
        Update: {
          artist_id?: string | null
          attributes?: NonNullable<Json>
          auction_current_bid?: number | null
          auction_end_at?: string | null
          auction_final_price?: number | null
          auction_start_at?: string | null
          auction_starting_price?: number | null
          category?: Database["public"]["Enums"]["item_category"]
          created_at?: string
          created_by?: string | null
          currency?: string
          depth_cm?: number | null
          description?: string | null
          edition_number?: number | null
          edition_size?: number | null
          height_cm?: number | null
          id?: string
          inventory_count?: number
          is_auction?: boolean
          is_unique?: boolean
          materials?: string | null
          notes?: string | null
          price?: number | null
          published?: boolean
          short_description?: string | null
          show_in_vr?: boolean
          sku?: string | null
          slug?: string | null
          status?: Database["public"]["Enums"]["item_status"]
          subcategory?: string | null
          tags?: string[]
          technique?: string | null
          title?: string
          updated_at?: string
          weight_g?: number | null
          width_cm?: number | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "items_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      storage_asset_is_published: {
        Args: { asset_bucket: string; asset_path: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "editor"
      item_category:
        | "painting"
        | "work_on_paper"
        | "graphic"
        | "illustration"
        | "art_print"
        | "sculpture"
        | "ceramic_utility"
        | "stone_product"
        | "wine"
        | "juice"
        | "praline"
        | "magnet"
        | "card"
        | "notebook"
        | "other_gift"
      item_status: "draft" | "available" | "reserved" | "sold" | "archived"
      media_kind:
        | "image"
        | "video"
        | "audio"
        | "document"
        | "model_3d"
        | "other"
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
    Enums: {
      app_role: ["admin", "editor"],
      item_category: [
        "painting",
        "work_on_paper",
        "graphic",
        "illustration",
        "art_print",
        "sculpture",
        "ceramic_utility",
        "stone_product",
        "wine",
        "juice",
        "praline",
        "magnet",
        "card",
        "notebook",
        "other_gift",
      ],
      item_status: ["draft", "available", "reserved", "sold", "archived"],
      media_kind: ["image", "video", "audio", "document", "model_3d", "other"],
    },
  },
} as const
