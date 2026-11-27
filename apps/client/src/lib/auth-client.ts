import { createAuthClient } from "better-auth/react";

import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: "http://localhost:8000/api/auth",
  plugins: [jwtClient()],
});
