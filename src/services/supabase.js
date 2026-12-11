import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.SUPABASE_URL?.trim();
const key = import.meta.env.SUPABASE_ANON_KEY?.trim();

export const supabaseConfigError =
  !url || !key ||
  url === "https://your-project.supabase.co" ||
  url === "https://placeholder.supabase.co" ||
  key === "your-anon-key" ||
  key === "placeholder-anon-key";

export const supabase = supabaseConfigError ? null : createClient(url, key);
