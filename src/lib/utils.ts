import { createClient } from "@/utils/supabase/client";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getUserId = async () => {
  const supabase = await createClient();
  try {
    //Get the authenticated user
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) {
      console.error("Error fetching authenticated user:", authError?.message);
      return;
    }

    const authId = authData.user.id;

    // Step 2: Fetch user ID from the "users" table
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("id")
      .eq("auth_id", authId)
      .limit(1) // Ensure no multi-row errors
      .single(); // Safe because we use limit(1)

    if (userError || !userData) {
      console.error(
        "Error fetching user from users table:",
        userError?.message
      );
      return;
    }
    return userData;
  } catch (err) {
    console.error(err);
  }
};
