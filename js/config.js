/* Where the site's content lives.
   This key is the public one. It can only read, never change anything (see the
   security rules in supabase/portfolio-house.sql). Never put the service_role key here. */
const SUPABASE_CONFIG = {
  url: "https://mvhbtfelhbbvkwnegzhu.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12aGJ0ZmVsaGJidmt3bmVnemh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcxOTAxNTAsImV4cCI6MjEwMjc2NjE1MH0.XY7S_11PoIiUe-CU3Kmy1t0pUZpT7zAFPpTVP5BQIJk"
};

const IS_SUPABASE_CONFIGURED =
  SUPABASE_CONFIG.url !== "YOUR_SUPABASE_URL" &&
  SUPABASE_CONFIG.anonKey !== "YOUR_SUPABASE_ANON_KEY" &&
  SUPABASE_CONFIG.url.length > 0 &&
  SUPABASE_CONFIG.anonKey.length > 0;
