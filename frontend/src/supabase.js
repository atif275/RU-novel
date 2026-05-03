import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY?.trim();

/** Null when env is missing — avoids crashing the whole app on import (createClient throws if URL is empty). */
export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

if (!supabase && process.env.NODE_ENV === "development") {
  // eslint-disable-next-line no-console
  console.warn(
    "[supabase] REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY are not set. Add them to frontend/.env — image uploads will not work until then."
  );
}