import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useTemplates } from "@/hooks/useTemplates";
import { useUserRole } from "@/hooks/useUserRole";
import type { TemplateCategory } from "@/types";
import { TEMPLATE_CATEGORY_LABELS } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import { AlertCircle, ChevronLeft, Code2, Eye, Save, Tag } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const CATEGORIES = Object.entries(TEMPLATE_CATEGORY_LABELS) as [
  TemplateCategory,
  string,
][];

// Renders {{PLACEHOLDER}} tokens as highlighted accent spans (no dangerouslySetInnerHTML)
function PreviewContent({ body }: { body: string }) {
  const parts = body.split(/(\{\{[^}]+\}\})/g);
  return (
    <div className="text-sm text-foreground leading-relaxed whitespace-pre-wrap font-body">
      {parts.map((part, idx) => {
        const match = part.match(/^\{\{([^}]+)\}\}$/);
        if (match) {
          const key = `ph-${match[1]}-${idx}`;
          return (
            <span key={key} className="placeholder-tag">
              {match[1]}
            </span>
          );
        }
        // biome-ignore lint/suspicious/noArrayIndexKey: non-interactive text segment
        return <span key={`txt-${idx}`}>{part}</span>;
      })}
    </div>
  );
}

function extractPlaceholders(body: string): string[] {
  const matches = body.match(/\{\{([^}]+)\}\}/g) ?? [];
  return [...new Set(matches.map((m) => m.slice(2, -2).trim()))].filter(
    Boolean,
  );
}

// Non-admin access denied screen
function AccessDenied() {
  const navigate = useNavigate();
  return (
    <div
      className="flex flex-col items-center justify-center py-24 text-center"
      data-ocid="access-denied"
    >
      <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
        <AlertCircle className="w-7 h-7 text-destructive" />
      </div>
      <h2 className="font-display text-lg font-semibold text-foreground mb-2">
        Admin access required
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        Only admins can create or edit templates.
      </p>
      <Button variant="outline" onClick={() => navigate({ to: "/templates" })}>
        Back to Templates
      </Button>
    </div>
  );
}

export default function TemplateBuilderPage() {
  const navigate = useNavigate();
  const { isAdmin } = useUserRole();
  const { templateId } = useParams({ strict: false });
  const { data: templates, createTemplate, updateTemplate } = useTemplates();

  const editingId = templateId ? BigInt(templateId) : null;
  const existing =
    editingId !== null
      ? (templates ?? []).find((t) => t.id === editingId)
      : null;

  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<TemplateCategory>("custom");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setName(existing.name);
      setBody(existing.body);
      setCategory(existing.category);
    }
  }, [existing]);

  const placeholders = extractPlaceholders(body);
  const isValid = name.trim().length > 0 && body.trim().length > 0;

  const handleSave = useCallback(async () => {
    if (!isValid) {
      toast.error("Template name and body are required");
      return;
    }
    setIsSaving(true);
    try {
      if (editingId !== null && existing) {
        await updateTemplate.mutateAsync({
          id: editingId,
          name: name.trim(),
          body,
          placeholders,
          category,
        });
        toast.success("Template updated successfully");
      } else {
        await createTemplate.mutateAsync({
          name: name.trim(),
          body,
          placeholders,
          category,
        });
        toast.success("Template created successfully");
      }
      navigate({ to: "/templates" });
    } catch {
      toast.error("Failed to save template — please try again");
    } finally {
      setIsSaving(false);
    }
  }, [
    isValid,
    name,
    body,
    placeholders,
    category,
    editingId,
    existing,
    createTemplate,
    updateTemplate,
    navigate,
  ]);

  if (!isAdmin) return <AccessDenied />;

  return (
    <div
      className="max-w-6xl mx-auto space-y-5"
      data-ocid="template-builder-page"
    >
      {/* Page header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => navigate({ to: "/templates" })}
            className="gap-1 text-muted-foreground hover:text-foreground shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>
          <Separator orientation="vertical" className="h-5" />
          <div className="min-w-0">
            <h1 className="font-display text-xl font-semibold text-foreground truncate">
              {editingId ? "Edit Template" : "New Template"}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Use{" "}
              <code className="font-mono bg-muted/60 px-1 rounded text-accent">
                {"{{PLACEHOLDER}}"}
              </code>{" "}
              syntax for dynamic fields
            </p>
          </div>
        </div>
        <Button
          onClick={handleSave}
          disabled={!isValid || isSaving}
          className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
          data-ocid="save-template-btn"
        >
          <Save className="w-4 h-4" />
          {isSaving ? "Saving…" : "Save Template"}
        </Button>
      </div>

      {/* Name + Category row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label
            htmlFor="tpl-name"
            className="text-xs text-muted-foreground font-medium"
          >
            Template Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="tpl-name"
            placeholder="e.g. Freelance Development Agreement"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-card border-input"
            data-ocid="template-name-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor="tpl-category"
            className="text-xs text-muted-foreground font-medium"
          >
            Category
          </Label>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as TemplateCategory)}
          >
            <SelectTrigger
              id="tpl-category"
              className="bg-card border-input"
              data-ocid="template-category-select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {CATEGORIES.map(([val, label]) => (
                <SelectItem key={val} value={val}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Detected placeholder chips */}
      {placeholders.length > 0 && (
        <div
          className="flex items-center gap-2 flex-wrap bg-accent/5 border border-accent/20 rounded-lg px-4 py-3"
          data-ocid="placeholder-chips"
        >
          <Tag className="w-3.5 h-3.5 text-accent shrink-0" />
          <span className="text-xs text-muted-foreground font-medium">
            Detected placeholders:
          </span>
          {placeholders.map((ph) => (
            <Badge
              key={ph}
              variant="outline"
              className="text-xs bg-accent/10 border-accent/20 text-accent font-mono"
            >
              {`{{${ph}}}`}
            </Badge>
          ))}
        </div>
      )}

      {/* Split pane: editor + live preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: editor */}
        <Card className="bg-card border-border" data-ocid="template-editor">
          <CardHeader className="pb-2 flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Code2 className="w-4 h-4 text-muted-foreground" />
              Template Body
              <span className="text-destructive text-xs font-normal ml-0.5">
                *
              </span>
            </CardTitle>
            <span className="text-xs text-muted-foreground font-mono bg-muted/50 px-2 py-0.5 rounded">
              {body.length} chars
            </span>
          </CardHeader>
          <CardContent className="p-3 pt-0">
            <Textarea
              placeholder={`This FREELANCE AGREEMENT is entered into between {{CLIENT_NAME}} (the "Client") and {{FREELANCER_NAME}} (the "Freelancer").\n\nProject Scope:\n{{PROJECT_DESCRIPTION}}\n\nPayment:\n{{PAYMENT_AMOUNT}} due within {{PAYMENT_TERMS}} days of project completion.\n\nDeadline: {{DEADLINE_DATE}}`}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="bg-background border-input font-mono text-sm resize-none h-96 leading-relaxed"
              data-ocid="template-body-input"
            />
          </CardContent>
        </Card>

        {/* Right: live preview */}
        <Card
          className="bg-card border-border"
          data-ocid="template-live-preview"
        >
          <CardHeader className="pb-2 flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Eye className="w-4 h-4 text-muted-foreground" />
              Live Preview
            </CardTitle>
            {placeholders.length > 0 && (
              <span className="text-xs text-muted-foreground">
                {placeholders.length} placeholder
                {placeholders.length !== 1 ? "s" : ""}
              </span>
            )}
          </CardHeader>
          <ScrollArea className="h-96">
            <CardContent className="p-4 pt-2">
              {body.trim() ? (
                <PreviewContent body={body} />
              ) : (
                <div className="flex flex-col items-center justify-center h-72 text-center">
                  <Eye className="w-8 h-8 text-muted-foreground/30 mb-3" />
                  <p className="text-xs text-muted-foreground italic">
                    Start typing in the editor to see a live preview…
                  </p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    Placeholders will be highlighted in{" "}
                    <span className="text-accent">amber</span>
                  </p>
                </div>
              )}
            </CardContent>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}
