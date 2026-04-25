import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useTemplates } from "@/hooks/useTemplates";
import { useUserRole } from "@/hooks/useUserRole";
import type { Template, TemplateCategory, TemplateId } from "@/types";
import { TEMPLATE_CATEGORY_LABELS } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { FilePlus, FileText, Pencil, Search, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type FilterTab = "all" | TemplateCategory;

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "freelanceAgreement", label: "Freelance Agreement" },
  { key: "nda", label: "NDA" },
  { key: "serviceAgreement", label: "Service Agreement" },
  { key: "statementOfWork", label: "Statement of Work" },
  { key: "custom", label: "Custom" },
];

function TemplateCard({
  template,
  isAdmin,
  onEdit,
  onDelete,
  onUse,
  delay,
}: {
  template: Template;
  isAdmin: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onUse: () => void;
  delay: number;
}) {
  const canManage = isAdmin && !template.isPreBuilt;

  return (
    <motion.div
      key={String(template.id)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
    >
      <Card
        className="bg-card border-border hover:border-primary/40 transition-smooth group h-full flex flex-col"
        data-ocid={`template-card-${String(template.id)}`}
      >
        <CardContent className="p-5 flex flex-col h-full">
          {/* Top row: icon + badges */}
          <div className="flex items-start justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-primary" />
            </div>
            <div className="flex items-center gap-1.5 ml-2">
              {template.isPreBuilt && (
                <Badge
                  variant="outline"
                  className="text-xs bg-accent/10 border-accent/20 text-accent"
                >
                  Pre-built
                </Badge>
              )}
            </div>
          </div>

          {/* Name + category */}
          <div className="flex-1 min-w-0 space-y-1.5 mb-4">
            <h3
              className="font-medium text-foreground text-sm leading-snug line-clamp-2"
              title={template.name}
            >
              {template.name}
            </h3>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge
                variant="outline"
                className="text-xs bg-muted/50 border-border text-muted-foreground"
              >
                {TEMPLATE_CATEGORY_LABELS[template.category]}
              </Badge>
            </div>
            {template.placeholders.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {template.placeholders.length} placeholder
                {template.placeholders.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 mt-auto">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 text-xs border-border hover:border-primary/40 hover:text-primary transition-smooth"
              onClick={onUse}
              data-ocid={`use-template-btn-${String(template.id)}`}
            >
              Use Template
            </Button>
            {canManage && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground transition-smooth"
                  onClick={onEdit}
                  aria-label="Edit template"
                  data-ocid={`template-edit-btn-${String(template.id)}`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive transition-smooth"
                  onClick={onDelete}
                  aria-label="Delete template"
                  data-ocid={`template-delete-btn-${String(template.id)}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function TemplatesPage() {
  const navigate = useNavigate();
  const { isAdmin } = useUserRole();
  const { data: templates, isLoading, deleteTemplate } = useTemplates();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [deleteTarget, setDeleteTarget] = useState<TemplateId | null>(null);

  const allTemplates = templates ?? [];

  const filtered = allTemplates.filter((t) => {
    const matchesTab = activeTab === "all" || t.category === activeTab;
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Count per tab for badge counts
  const countByTab = (tab: FilterTab) => {
    if (tab === "all") return allTemplates.length;
    return allTemplates.filter((t) => t.category === tab).length;
  };

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteTemplate.mutateAsync(deleteTarget);
      toast.success("Template deleted");
    } catch {
      toast.error("Failed to delete template");
    }
    setDeleteTarget(null);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5" data-ocid="templates-page">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-foreground">
            Templates
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {isAdmin
              ? "Manage and create contract templates"
              : "Choose a template to start a new contract"}
          </p>
        </div>
        {isAdmin && (
          <Button
            onClick={() => navigate({ to: "/templates/new" })}
            className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            data-ocid="new-template-btn"
          >
            <FilePlus className="w-4 h-4" />
            New Template
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search templates…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-card border-border"
          data-ocid="template-search"
        />
      </div>

      {/* Category filter tabs */}
      <div
        className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide"
        data-ocid="category-tabs"
      >
        {FILTER_TABS.map((tab) => {
          const count = countByTab(tab.key);
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={[
                "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-smooth shrink-0",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground",
              ].join(" ")}
              data-ocid={`category-tab-${tab.key}`}
            >
              {tab.label}
              {!isLoading && (
                <span
                  className={[
                    "text-xs rounded-full px-1.5 py-0.5 font-mono leading-none",
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  ].join(" ")}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(["a", "b", "c", "d", "e", "f"] as const).map((id) => (
            <Skeleton key={`skel-${id}`} className="h-44 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="templates-empty"
        >
          <div className="w-14 h-14 rounded-xl bg-muted/60 flex items-center justify-center mb-4">
            <FileText className="w-7 h-7 text-muted-foreground" />
          </div>
          <p className="font-medium text-foreground mb-1">No templates found</p>
          <p className="text-sm text-muted-foreground mb-5">
            {search
              ? "Try a different search term"
              : activeTab !== "all"
                ? `No ${TEMPLATE_CATEGORY_LABELS[activeTab as TemplateCategory]} templates yet`
                : "Create your first template to get started"}
          </p>
          {isAdmin && !search && (
            <Button
              onClick={() => navigate({ to: "/templates/new" })}
              variant="outline"
              data-ocid="empty-new-template-btn"
            >
              Create template
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((template: Template, i) => (
            <TemplateCard
              key={String(template.id)}
              template={template}
              isAdmin={isAdmin}
              delay={i * 0.05}
              onEdit={() =>
                navigate({
                  to: `/templates/${String(template.id)}/edit`,
                })
              }
              onDelete={() => setDeleteTarget(template.id)}
              onUse={() =>
                navigate({
                  to: "/contracts/new",
                  search: { templateId: String(template.id) },
                })
              }
            />
          ))}
        </div>
      )}

      {/* Delete confirmation */}
      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={() => setDeleteTarget(null)}
      >
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete template?</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              This action cannot be undone. Existing contracts using this
              template will not be affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-btn"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
