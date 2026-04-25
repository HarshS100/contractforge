import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useUserRole } from "@/hooks/useUserRole";
import { cn } from "@/lib/utils";
import { LogOut, User } from "lucide-react";

export function Header() {
  const { logout, identity } = useAuth();
  const { role } = useUserRole();

  const principalShort = identity
    ? `${identity.getPrincipal().toText().slice(0, 10)}...`
    : null;

  return (
    <header
      className="h-16 flex items-center justify-between px-6 bg-card border-b border-border shrink-0 sticky top-0 z-10"
      data-ocid="app-header"
    >
      <div className="flex items-center gap-2">
        {/* Breadcrumb slot – pages can portal their title here via document.title */}
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Role badge */}
        <Badge
          className={cn(
            "text-xs font-medium capitalize px-2.5",
            role === "admin"
              ? "bg-accent/15 text-accent border-accent/30"
              : "bg-primary/10 text-primary border-primary/20",
          )}
          variant="outline"
          data-ocid="role-badge"
        >
          {role === "admin" ? "Admin" : "Freelancer"}
        </Badge>

        {/* User */}
        {principalShort && (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/40 border border-border"
            data-ocid="user-identity"
          >
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground font-mono">
              {principalShort}
            </span>
          </div>
        )}

        {/* Logout */}
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="text-muted-foreground hover:text-foreground gap-2"
          data-ocid="logout-btn"
          aria-label="Log out"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline text-xs">Sign out</span>
        </Button>
      </div>
    </header>
  );
}
