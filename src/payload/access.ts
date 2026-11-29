import type { Access, FieldAccess } from "payload";

type U = { role?: "admin" | "editor" } | null | undefined;

export const isLoggedIn: Access = ({ req }) => Boolean(req.user);
export const isAdmin: Access = ({ req }) => (req.user as U)?.role === "admin";
export const isAdminField: FieldAccess = ({ req }) => (req.user as U)?.role === "admin";
export const anyone: Access = () => true;

/** Admins manage everyone; other users can only see/update their own account. */
export const adminOrSelf: Access = ({ req }) => {
  const user = req.user as (U & { id: number | string }) | null;
  if (!user) return false;
  if (user.role === "admin") return true;
  return { id: { equals: user.id } };
};

/** Public sees published documents only; logged-in editors see drafts too. */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true;
  return { _status: { equals: "published" } };
};
