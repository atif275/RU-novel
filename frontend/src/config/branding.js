/**
 * Site logos (Firebase URLs removed — use local /public files or Supabase public URLs).
 *
 * Local: drop PNG/JPEG into frontend/public/ (e.g. logo-wide.png) and set defaults below or open /logo-wide.png in the browser.
 * Supabase: Storage → your bucket → upload → file menu → Copy public URL → set REACT_APP_* in frontend/.env → restart npm start.
 */

function envUrl(key, fallback) {
  const v = process.env[key]?.trim();
  return v || fallback;
}

/** Wide / banner logo — admin header, expanded admin sidebar, login & signup */
export const LOGO_WIDE_SRC = envUrl("REACT_APP_LOGO_WIDE_URL", "/logo1.png");

/** Compact logo — main site header, admin sidebar when collapsed, status page */
export const LOGO_ICON_SRC = envUrl("REACT_APP_LOGO_ICON_URL", "/logo3.png");

/** Placeholders when creating admin/moderator users (override via env or add files under public/) */
export const AVATAR_DEFAULT_ADMIN_MALE = envUrl(
  "REACT_APP_AVATAR_ADMIN_MALE_URL",
  "/icon.png"
);
export const AVATAR_DEFAULT_ADMIN_FEMALE = envUrl(
  "REACT_APP_AVATAR_ADMIN_FEMALE_URL",
  "/icon.png"
);
export const AVATAR_DEFAULT_MODERATOR = envUrl(
  "REACT_APP_AVATAR_MODERATOR_URL",
  "/icon.png"
);
