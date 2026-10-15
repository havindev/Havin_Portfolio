"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { defaultContent } from "@/lib/default-content";
import { getJobRoles } from "@/lib/roles";

export function useAdminRoles() {
  const [roles, setRoles] = useState(getJobRoles(defaultContent.profile));
  useEffect(() => {
    createClient().from("profile").select("*").limit(1).maybeSingle().then(({ data }) => {
      if (data) setRoles(getJobRoles(data));
    });
  }, []);
  return roles;
}
