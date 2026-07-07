import "server-only";
import { createClient } from "@supabase/supabase-js";

// Server-only Supabase client using the secret (service role) key.
// NEVER import this from a client component.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_KEY!;

export const supabaseAdmin = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

export type Application = {
  id: string;
  created_at: string;
  first_name: string;
  surname: string;
  other_names: string | null;
  email: string;
  date_of_birth: string;
  age_range: string;
  gender: string;
  nin: string;
  marital_status: string;
  whatsapp_number: string;
  education: string;
  state_of_residence: string;
  state_of_origin: string;
  lga_of_origin: string;
  lga_of_residence: string;
  residential_address: string;
  proficiency: string;
  skill_frequency: string;
  selection_reason: string;
  guarantor_details: string;
  guarantor_phone: string;
  guarantor_relationship: string;
  dress_decently: string;
  photo_url: string | null;
};
