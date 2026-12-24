export type UserRole = "Admin" | "Developer" | "Builder" | "Architect" | "User" | "Guest";

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  Admin: 100,
  Developer: 80,
  Builder: 60,
  Architect: 40,
  User: 20,
  Guest: 0,
};

export const ADMIN_ONLY_ROUTES = [
  "/dashboard/team",
  "/dashboard/billing",
  "/api/v1/admin",
];

export function hasMinimumRole(userRole: string | undefined | null, minimumRole: UserRole): boolean {
  if (!userRole) return false;
  const userRank = ROLE_HIERARCHY[userRole as UserRole] ?? 0;
  const requiredRank = ROLE_HIERARCHY[minimumRole] ?? 100;
  return userRank >= requiredRank;
}

export function isRoleAllowed(userRole: string | undefined | null, allowedRoles: UserRole[]): boolean {
  if (!userRole) return false;
  if (userRole === "Admin") return true; // Superuser bypass
  return allowedRoles.includes(userRole as UserRole);
}
