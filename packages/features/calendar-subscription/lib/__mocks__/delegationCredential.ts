import { vi } from "vitest";

export const getCredentialForSelectedCalendar = vi.fn();

vi.mock("@meetora/app-store/delegationCredential", () => ({
  getCredentialForSelectedCalendar,
}));
