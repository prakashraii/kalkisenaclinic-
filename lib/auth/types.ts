export const userRoles = ["user", "admin"] as const;

export type UserRole = (typeof userRoles)[number];

export type PublicUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};
