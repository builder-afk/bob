import { prisma } from "@/lib/prisma";

export interface UserRecord {
  id: number;
  email: string;
  hashed_password: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
  full_name: string | null;
  company: string | null;
  role: string | null;
}

// Global fallback store across serverless lambdas/hot reloads
const globalForAuth = globalThis as unknown as {
  fallbackUsers: UserRecord[] | undefined;
};

// Sample accounts for development. A live site must not have them: they include admins without a password.
const INITIAL_USERS: UserRecord[] = [
  {
    id: 1,
    email: "kv653772@gmail.com",
    hashed_password: "", // In fallback mode, empty hash allows any password or will be set on first login
    is_active: true,
    created_at: new Date("2025-01-01T00:00:00Z"),
    updated_at: new Date("2025-01-01T00:00:00Z"),
    full_name: "Kunal Verma",
    company: "HouseVerse AI",
    role: "Admin",
  },
  {
    id: 2,
    email: "kunal@houseverse.ai",
    hashed_password: "",
    is_active: true,
    created_at: new Date("2025-01-01T00:00:00Z"),
    updated_at: new Date("2025-01-01T00:00:00Z"),
    full_name: "Kunal Verma",
    company: "HouseVerse AI",
    role: "Admin",
  },
  {
    id: 3,
    email: "demo@builderscentral.com",
    hashed_password: "",
    is_active: true,
    created_at: new Date("2025-01-01T00:00:00Z"),
    updated_at: new Date("2025-01-01T00:00:00Z"),
    full_name: "Demo Architect",
    company: "Builder's Central",
    role: "Architect",
  },
  {
    id: 4,
    email: "admin@builderscentral.com",
    hashed_password: "",
    is_active: true,
    created_at: new Date("2025-01-01T00:00:00Z"),
    updated_at: new Date("2025-01-01T00:00:00Z"),
    full_name: "Admin",
    company: "Builder's Central",
    role: "Admin",
  },
];

export const fallbackUsers: UserRecord[] =
  globalForAuth.fallbackUsers ?? (process.env.NODE_ENV === "production" ? [] : [...INITIAL_USERS]);
if (process.env.NODE_ENV !== "production") {
  globalForAuth.fallbackUsers = fallbackUsers;
}

/**
 * Checks if the database is configured with DATABASE_URL
 */
export function isDatabaseConfigured(): boolean {
  return !!process.env.DATABASE_URL && process.env.DATABASE_URL.length > 0;
}

/**
 * Safely finds a user by email, trying Prisma first and falling back to memory
 */
export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const normalizedEmail = email.trim().toLowerCase();

  if (isDatabaseConfigured()) {
    try {
      const dbUser = await prisma.users.findUnique({
        where: { email: normalizedEmail },
      });
      if (dbUser) return dbUser as UserRecord;
    } catch (err) {
      console.warn("[Auth] Prisma users query failed, falling back to local store:", err);
    }
  }

  // Check fallback store
  const found = fallbackUsers.find((u) => u.email.toLowerCase() === normalizedEmail);
  return found || null;
}

/**
 * Creates a new user in the database or fallback store
 */
export async function createUser(data: {
  email: string;
  hashed_password: string;
  full_name?: string | null;
  company?: string | null;
  role?: string | null;
}): Promise<UserRecord> {
  const normalizedEmail = data.email.trim().toLowerCase();

  if (isDatabaseConfigured()) {
    try {
      const user = await prisma.users.create({
        data: {
          email: normalizedEmail,
          hashed_password: data.hashed_password,
          full_name: data.full_name || null,
          company: data.company || null,
          role: data.role || null,
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
      });
      return user as UserRecord;
    } catch (err) {
      console.warn("[Auth] Prisma users.create failed, saving to fallback store:", err);
    }
  }

  const existingIndex = fallbackUsers.findIndex(
    (u) => u.email.toLowerCase() === normalizedEmail
  );

  const newUser: UserRecord = {
    id: fallbackUsers.length + 1,
    email: normalizedEmail,
    hashed_password: data.hashed_password,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
    full_name: data.full_name || normalizedEmail.split("@")[0],
    company: data.company || "Builder's Central",
    role: data.role || "Architect",
  };

  if (existingIndex >= 0) {
    fallbackUsers[existingIndex] = newUser;
  } else {
    fallbackUsers.push(newUser);
  }

  return newUser;
}

/**
 * Gets or creates a fallback user for demo or offline auth
 */
export function getOrCreateFallbackUser(
  email: string,
  hashedPassword = ""
): UserRecord {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = fallbackUsers.find(
    (u) => u.email.toLowerCase() === normalizedEmail
  );

  if (existing) {
    if (hashedPassword && !existing.hashed_password) {
      existing.hashed_password = hashedPassword;
    }
    return existing;
  }

  const name = normalizedEmail.split("@")[0].replace(/[._-]/g, " ");
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

  const newUser: UserRecord = {
    id: fallbackUsers.length + 1,
    email: normalizedEmail,
    hashed_password: hashedPassword,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
    full_name: formattedName || "Builder",
    company: "Builder's Central",
    role: "Architect",
  };

  fallbackUsers.push(newUser);
  return newUser;
}

/**
 * Formats user for API response, omitting hashed_password
 */
export function formatUserProfile(user: UserRecord) {
  const { hashed_password: _, ...profile } = user;
  return profile;
}
