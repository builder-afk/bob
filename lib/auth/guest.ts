import crypto from "crypto";
import { signAccessToken, signRefreshToken } from "./jwt";

export interface GuestProfile {
  id: string;
  email: string;
  full_name: string;
  company: string;
  role: "guest";
  is_guest: true;
  permissions: {
    can_view_showcase: boolean;
    can_view_tours: boolean;
    can_test_quantity_surveyor: boolean;
    can_test_staging: boolean;
    can_view_builders: boolean;
    can_save_projects: boolean;
    can_export_drawings: boolean;
    can_access_billing: boolean;
    can_invite_team: boolean;
  };
}

export function generateGuestId(): string {
  const rand = crypto.randomUUID().replace(/-/g, "").substring(0, 10);
  return `guest_${rand}`;
}

export function isGuestId(id: string | number): boolean {
  return typeof id === "string" && id.startsWith("guest_");
}

export function buildGuestProfile(guestId: string): GuestProfile {
  const shortCode = guestId.replace("guest_", "").substring(0, 6);
  return {
    id: guestId,
    email: `${guestId}@guest.houseverse.local`,
    full_name: `Guest Explorer (${shortCode.toUpperCase()})`,
    company: "Guest Sandbox",
    role: "guest",
    is_guest: true,
    permissions: {
      can_view_showcase: true,
      can_view_tours: true,
      can_test_quantity_surveyor: true,
      can_test_staging: true,
      can_view_builders: true,
      can_save_projects: false,
      can_export_drawings: false,
      can_access_billing: false,
      can_invite_team: false,
    },
  };
}

export async function createGuestTokens(guestId = generateGuestId()): Promise<{
  profile: GuestProfile;
  accessToken: string;
  refreshToken: string;
}> {
  const profile = buildGuestProfile(guestId);

  const claims = {
    sub: profile.id,
    id: profile.id,
    email: profile.email,
    role: profile.role,
    full_name: profile.full_name,
    company: profile.company,
    is_guest: true as const,
  };

  const accessToken = await signAccessToken(claims);
  const refreshToken = await signRefreshToken({
    sub: profile.id,
    id: profile.id,
    email: profile.email,
    role: profile.role,
    is_guest: true,
  });

  return { profile, accessToken, refreshToken };
}
