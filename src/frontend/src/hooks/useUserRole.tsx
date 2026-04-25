import type { UserRole } from "@/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const ROLE_STORAGE_KEY = "contractforge_role";

function getStoredRole(): UserRole {
  const stored = localStorage.getItem(ROLE_STORAGE_KEY);
  if (stored === "admin" || stored === "freelancer") return stored;
  return "freelancer";
}

// ── Context ────────────────────────────────────────────────────────────────

interface UserRoleContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  toggleRole: () => void;
  isAdmin: boolean;
}

export const UserRoleContext = createContext<UserRoleContextValue | null>(null);

// ── Provider ───────────────────────────────────────────────────────────────

export function UserRoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>(getStoredRole);

  // Sync across tabs
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === ROLE_STORAGE_KEY) {
        const val = e.newValue;
        if (val === "admin" || val === "freelancer") setRoleState(val);
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setRole = useCallback((newRole: UserRole) => {
    localStorage.setItem(ROLE_STORAGE_KEY, newRole);
    setRoleState(newRole);
  }, []);

  const toggleRole = useCallback(() => {
    setRoleState((prev) => {
      const next: UserRole = prev === "admin" ? "freelancer" : "admin";
      localStorage.setItem(ROLE_STORAGE_KEY, next);
      return next;
    });
  }, []);

  return (
    <UserRoleContext.Provider
      value={{ role, setRole, toggleRole, isAdmin: role === "admin" }}
    >
      {children}
    </UserRoleContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────────────────

export function useUserRole() {
  const ctx = useContext(UserRoleContext);
  if (!ctx) {
    throw new Error("useUserRole must be used within a UserRoleProvider");
  }
  return ctx;
}
