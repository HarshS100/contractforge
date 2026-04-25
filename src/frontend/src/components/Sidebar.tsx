import { useUserRole } from "@/hooks/useUserRole";
import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Archive,
  FilePlus,
  FileText,
  FolderOpen,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Templates", to: "/templates", icon: FileText },
  { label: "New Contract", to: "/contracts/new", icon: FilePlus },
  { label: "My Contracts", to: "/contracts", icon: FolderOpen },
  { label: "Document Vault", to: "/vault", icon: Archive },
  {
    label: "Template Management",
    to: "/templates/manage",
    icon: ShieldCheck,
    adminOnly: true,
  },
];

export function Sidebar() {
  const { pathname } = useLocation();
  const { isAdmin, role, toggleRole } = useUserRole();
  const navigate = useNavigate();

  return (
    <aside
      className="w-56 flex flex-col bg-card border-r border-border h-screen sticky top-0 shrink-0"
      data-ocid="sidebar-nav"
    >
      {/* Logo */}
      <button
        type="button"
        className="flex items-center gap-2.5 h-16 px-5 border-b border-border cursor-pointer w-full text-left"
        onClick={() => navigate({ to: "/" })}
      >
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <FileText className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-display font-semibold text-base tracking-tight text-foreground">
          Contract<span className="text-primary">Forge</span>
        </span>
      </button>

      {/* Navigation */}
      <nav className="flex-1 py-3 overflow-y-auto" aria-label="Main navigation">
        {navItems
          .filter((item) => !item.adminOnly || isAdmin)
          .map((item) => {
            const isActive =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm font-medium transition-smooth",
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
                data-ocid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
      </nav>

      {/* Role Toggle */}
      <div className="p-4 border-t border-border space-y-2">
        <p className="text-xs text-muted-foreground uppercase tracking-wider px-1">
          View As
        </p>
        <button
          type="button"
          onClick={toggleRole}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-smooth border",
            role === "admin"
              ? "bg-accent/15 text-accent border-accent/30"
              : "bg-muted/60 text-muted-foreground border-border hover:text-foreground",
          )}
          data-ocid="role-toggle"
          aria-label={`Switch to ${role === "admin" ? "Freelancer" : "Admin"} view`}
        >
          <span>{role === "admin" ? "Admin View" : "Freelancer View"}</span>
          <div
            className={cn(
              "w-8 h-4 rounded-full relative transition-smooth",
              role === "admin" ? "bg-accent" : "bg-muted",
            )}
          >
            <div
              className={cn(
                "absolute top-0.5 w-3 h-3 rounded-full bg-card transition-smooth",
                role === "admin" ? "left-4" : "left-0.5",
              )}
            />
          </div>
        </button>
      </div>
    </aside>
  );
}
