"use client";

import { createAuthClient } from "better-auth/client";
import { usernameClient } from "better-auth/client/plugins";

const baseURL =
  process.env.NEXT_PUBLIC_AUTH_BASE_URL || "http://localhost:3001/api/auth";

export const authClient = createAuthClient({
  baseURL,
  plugins: [usernameClient()],
});


