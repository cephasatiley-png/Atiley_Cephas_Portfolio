/*
  Gallery connection settings.
  Fill these in once (see SETUP-GUIDE.md, Step 2). Both values are safe to be public:
  the database rules (Row Level Security) decide who may upload or delete.
  NEVER paste a "service_role" / "secret" key here.
*/
window.SITE_CONFIG = {
  SUPABASE_URL: "https://YOUR-PROJECT-ID.supabase.co",
  SUPABASE_ANON_KEY: "YOUR-ANON-OR-PUBLISHABLE-KEY",
  BUCKET: "gallery",
  MAX_MB: 50 // Supabase free plan limit per file. Raise it only if you upgrade your plan.
};
