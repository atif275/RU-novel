import { supabase } from "../supabase";

function storageBucket() {
  return (process.env.REACT_APP_SUPABASE_STORAGE_BUCKET || "ru-novel").trim();
}

function explainStorageError(err, bucket) {
  const raw = err?.message || String(err);
  if (/Bucket not found/i.test(raw) || /The resource was not found/i.test(raw)) {
    return new Error(
      `Supabase Storage: bucket "${bucket}" was not found. In the Supabase dashboard create that bucket (or rename yours) and set REACT_APP_SUPABASE_STORAGE_BUCKET in frontend/.env if the name differs.`
    );
  }
  if (/row-level security|violates row-level|RLS|not authorized|JWT expired|Invalid JWT/i.test(raw)) {
    return new Error(
      `Supabase Storage blocked the upload (RLS / auth). Open Storage → your bucket "${bucket}" → Policies and allow INSERT (upload) for the anon key, or adjust policies for path prefixes like ads/, profiles/, etc. Raw error: ${raw}`
    );
  }
  return new Error(raw);
}

/** Uploads an image to Supabase Storage and returns a public URL. */
export const uploadImageToSupabase = async (file, folder = "covers") => {
  if (!file) {
    return null;
  }

  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Set real values for REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in frontend/.env (not placeholders), then restart `npm start`."
    );
  }

  const bucket = storageBucket();
  const fileExt = file.name.includes(".") ? file.name.split(".").pop() : "jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    console.error("Supabase upload error:", error);
    throw explainStorageError(error, bucket);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
};