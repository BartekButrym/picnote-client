import { redirect } from "react-router";
import { PATHS } from "@/constants/paths";
import { sessionQuery } from "@/lib/auth";
import { queryClient } from "@/lib/query-client";

// Returns the cached session while it is fresh (staleTime in sessionQuery), otherwise calls /auth/me.
const getSession = () => queryClient.query(sessionQuery);

/** "/" → /posts when logged in, otherwise /register. */
export const rootRedirectLoader = async () => {
  const session = await getSession();
  return redirect(session ? PATHS.POSTS : PATHS.REGISTER);
};

/** Pages only for logged-in users. A guest is sent to /register. */
export const protectedLoader = async () => {
  const session = await getSession();
  if (!session) throw redirect(PATHS.REGISTER);
  return { session };
};

/** Pages only for guests (register, login). A logged-in user is sent to /posts. */
export const guestOnlyLoader = async () => {
  const session = await getSession();
  if (session) throw redirect(PATHS.POSTS);
  return null;
};
