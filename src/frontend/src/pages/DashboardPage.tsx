import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useContracts } from "@/hooks/useContracts";
import { useUserRole } from "@/hooks/useUserRole";
import type { Contract } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Archive,
  BookOpen,
  CheckCircle,
  Clock,
  FileText,
  Layout,
  PenLine,
  Vault,
} from "lucide-react";
import { motion } from "motion/react";

// ── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon: Icon,
  delay,
}: {
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Card className="bg-card border-border">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              {label}
            </span>
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon className="w-4 h-4 text-primary" />
            </div>
          </div>
          <p className="font-display text-3xl font-semibold text-foreground">
            {value}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ── Quick Action Card ───────────────────────────────────────────────────────
interface QuickActionProps {
  label: string;
  desc: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  primary?: boolean;
  ocid: string;
  delay: number;
}

function QuickActionCard({
  label,
  desc,
  to,
  icon: Icon,
  primary = false,
  ocid,
  delay,
}: QuickActionProps) {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -2 }}
    >
      <Card
        className={`cursor-pointer group transition-smooth hover:shadow-md ${primary ? "bg-primary/5 border-primary/25 hover:border-primary/50" : "bg-card border-border hover:border-primary/30"}`}
        onClick={() => navigate({ to })}
        data-ocid={ocid}
      >
        <CardContent className="p-5 flex flex-col gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-smooth group-hover:scale-110 ${primary ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display font-semibold text-sm text-foreground mb-0.5">
              {label}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {desc}
            </p>
          </div>
          <Button
            variant={primary ? "default" : "outline"}
            size="sm"
            className="self-start mt-auto transition-smooth"
          >
            {primary ? "Get started" : "Open"}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ── Contract Row ────────────────────────────────────────────────────────────
function ContractRow({
  contract,
  index,
}: {
  contract: Contract;
  index: number;
}) {
  const navigate = useNavigate();
  const date = new Date(
    Number(contract.createdAt) / 1_000_000,
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.5 + index * 0.06 }}
    >
      <button
        type="button"
        className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/40 transition-smooth text-left"
        onClick={() => navigate({ to: "/vault" })}
        data-ocid={`contract-row-${String(contract.id)}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {contract.templateName}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {contract.clientName} · {date}
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className={
            contract.status === "signed"
              ? "bg-primary/10 text-primary border-primary/20 text-xs ml-3 flex-shrink-0"
              : "bg-muted text-muted-foreground border-border text-xs ml-3 flex-shrink-0"
          }
        >
          {contract.status === "signed" ? "Signed" : "Draft"}
        </Badge>
      </button>
    </motion.div>
  );
}

// ── Empty State ─────────────────────────────────────────────────────────────
function EmptyContracts() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-12 px-6 text-center"
      data-ocid="contracts-empty"
    >
      <div className="w-14 h-14 rounded-2xl bg-muted/60 flex items-center justify-center mb-4">
        <FileText className="w-7 h-7 text-muted-foreground" />
      </div>
      <p className="text-sm font-semibold text-foreground mb-1">
        No contracts yet
      </p>
      <p className="text-xs text-muted-foreground mb-5 max-w-xs">
        Pick a template and generate your first contract in minutes.
      </p>
      <Button
        size="sm"
        onClick={() => navigate({ to: "/contracts/new" })}
        data-ocid="empty-create-btn"
      >
        <PenLine className="w-3.5 h-3.5 mr-1.5" />
        Create a contract
      </Button>
    </motion.div>
  );
}

// ── Dashboard Skeleton ──────────────────────────────────────────────────────
function DashboardSkeleton() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-52" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="h-7 w-20 rounded-full" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {(["a", "b", "c", "d"] as const).map((k) => (
          <Skeleton key={k} className="h-24 rounded-xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {(["e", "f", "g"] as const).map((k) => (
          <Skeleton key={k} className="h-40 rounded-xl" />
        ))}
      </div>
      <div className="space-y-3">
        <Skeleton className="h-5 w-40" />
        {(["h", "i", "j"] as const).map((k) => (
          <Skeleton key={k} className="h-14 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

// ── Main Page ───────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const { role } = useUserRole();
  const { data: contracts, isLoading } = useContracts();

  if (isLoading) return <DashboardSkeleton />;

  const totalContracts = contracts?.length ?? 0;
  const signedContracts =
    contracts?.filter((c) => c.status === "signed").length ?? 0;
  const draftContracts =
    contracts?.filter((c) => c.status === "draft").length ?? 0;
  const thisMonth = (contracts ?? []).filter((c) => {
    const d = new Date(Number(c.createdAt) / 1_000_000);
    const now = new Date();
    return (
      d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    );
  }).length;

  const recentContracts = [...(contracts ?? [])]
    .sort((a, b) => Number(b.createdAt - a.createdAt))
    .slice(0, 5);

  const quickActions: QuickActionProps[] = [
    {
      label: "New Contract",
      desc: "Draft a contract from a template and fill in client details.",
      to: "/contracts/new",
      icon: PenLine,
      primary: true,
      ocid: "quick-action-new-contract",
      delay: 0.28,
    },
    {
      label: "Browse Templates",
      desc: "Explore pre-built contracts or your custom template library.",
      to: "/templates",
      icon: BookOpen,
      ocid: "quick-action-browse-templates",
      delay: 0.36,
    },
    ...(role === "admin"
      ? [
          {
            label: "Manage Templates",
            desc: "Create, edit, and publish custom contract templates.",
            to: "/templates/manage",
            icon: Layout,
            ocid: "quick-action-manage-templates",
            delay: 0.44,
          } as QuickActionProps,
        ]
      : [
          {
            label: "View Vault",
            desc: "Access all your signed and draft contracts in one place.",
            to: "/vault",
            icon: Vault,
            ocid: "quick-action-vault",
            delay: 0.44,
          } as QuickActionProps,
        ]),
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6" data-ocid="dashboard-page">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start sm:items-center justify-between gap-3"
      >
        <div>
          <h1 className="font-display text-2xl font-semibold text-foreground">
            Welcome back 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {role === "admin"
              ? "Manage templates and monitor contracts"
              : "Your contracts and document activity"}
          </p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <Badge
            className={`capitalize px-3 py-1 text-sm font-medium border-0 ${
              role === "admin"
                ? "bg-accent/15 text-accent"
                : "bg-primary/15 text-primary"
            }`}
            data-ocid="role-badge"
          >
            {role === "admin" ? "Admin" : "Freelancer"}
          </Badge>
          <Button
            onClick={() => navigate({ to: "/contracts/new" })}
            className="gap-2 hidden sm:flex"
            data-ocid="new-contract-cta"
          >
            <PenLine className="w-4 h-4" />
            New Contract
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Contracts"
          value={totalContracts}
          icon={Archive}
          delay={0.06}
        />
        <StatCard
          label="Signed"
          value={signedContracts}
          icon={CheckCircle}
          delay={0.12}
        />
        <StatCard
          label="Drafts"
          value={draftContracts}
          icon={Clock}
          delay={0.18}
        />
        <StatCard
          label="This Month"
          value={thisMonth}
          icon={FileText}
          delay={0.24}
        />
      </div>

      {/* Quick Actions */}
      <section>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.26 }}
          className="font-display text-base font-semibold text-foreground mb-3"
        >
          Quick Actions
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <QuickActionCard key={action.ocid} {...action} />
          ))}
        </div>
      </section>

      {/* Recent Contracts */}
      <section data-ocid="recent-contracts">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.48 }}
          className="flex items-center justify-between mb-3"
        >
          <h2 className="font-display text-base font-semibold text-foreground">
            Recent Contracts
          </h2>
          {recentContracts.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-foreground"
              onClick={() => navigate({ to: "/vault" })}
              data-ocid="view-all-contracts"
            >
              View all
            </Button>
          )}
        </motion.div>

        <Card className="bg-card border-border overflow-hidden">
          {recentContracts.length === 0 ? (
            <EmptyContracts />
          ) : (
            <>
              <CardHeader className="px-5 py-3 bg-muted/30 border-b border-border">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Last {recentContracts.length} contract
                  {recentContracts.length !== 1 ? "s" : ""}
                </CardTitle>
              </CardHeader>
              <div className="divide-y divide-border">
                {recentContracts.map((contract, i) => (
                  <ContractRow
                    key={`contract-${String(contract.id)}`}
                    contract={contract}
                    index={i}
                  />
                ))}
              </div>
            </>
          )}
        </Card>
      </section>
    </div>
  );
}
