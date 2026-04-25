import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useContracts } from "@/hooks/useContracts";
import { useTemplates } from "@/hooks/useTemplates";
import type { PlaceholderValue, Template } from "@/types";
import { TEMPLATE_CATEGORY_LABELS } from "@/types";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  Archive,
  CalendarDays,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  FileText,
  PenLine,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────
type Step = "pick" | "fill" | "sign";

const SKEL_KEYS = ["a", "b", "c", "d", "e", "f"] as const;

// ─── Helpers ──────────────────────────────────────────────────────────────────
function extractPlaceholders(body: string): string[] {
  const matches = body.match(/\{\{([^}]+)\}\}/g) ?? [];
  return [...new Set(matches.map((m) => m.slice(2, -2).trim()))];
}

function toHumanLabel(placeholder: string): string {
  return placeholder
    .replace(/_/g, " ")
    .replace(/([A-Z])/g, " $1")
    .trim()
    .replace(
      /\w\S*/g,
      (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(),
    );
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatDateDisplay(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ─── Template preview renderer (no dangerouslySetInnerHTML) ───────────────────
function PreviewContent({
  body,
  values,
  clientName,
}: { body: string; values: PlaceholderValue[]; clientName: string }) {
  const filled = body
    .replace(/\{\{CLIENT_NAME\}\}/g, clientName || "{{CLIENT_NAME}}")
    .replace(/\{\{([^}]+)\}\}/g, (_, ph: string) => {
      const entry = values.find((v) => v.placeholder === ph);
      return entry?.value || `{{${ph}}}`;
    });

  const tokens = filled.split(/(\{\{[^}]+\}\})/g).map((part, i) => ({
    part,
    key: `seg-${i}-${part.length}`,
  }));
  return (
    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap font-body">
      {tokens.map(({ part, key }) => {
        const match = part.match(/^\{\{([^}]+)\}\}$/);
        if (match) {
          return (
            <mark key={key} className="placeholder-tag">
              {match[1]}
            </mark>
          );
        }
        return <span key={key}>{part}</span>;
      })}
    </p>
  );
}

// ─── Signature block preview ──────────────────────────────────────────────────
function SignatureBlock({
  signerName,
  dateIso,
}: { signerName: string; dateIso: string }) {
  return (
    <div className="mt-6 pt-5 border-t border-border/60">
      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4 font-medium">
        Digital Signature
      </p>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Signed by</p>
          <p className="font-display text-xl italic font-semibold text-foreground border-b border-border/50 pb-1">
            {signerName || "___________________________"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Date</p>
          <p className="text-sm text-foreground border-b border-border/50 pb-1">
            {dateIso
              ? formatDateDisplay(dateIso)
              : "___________________________"}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Step indicator ───────────────────────────────────────────────────────────
const STEPS: { id: Step; label: string }[] = [
  { id: "pick", label: "Select Template" },
  { id: "fill", label: "Fill Fields" },
  { id: "sign", label: "Sign & Save" },
];

function StepBreadcrumb({ current }: { current: Step }) {
  const idx = STEPS.findIndex((s) => s.id === current);
  return (
    <div className="flex items-center gap-2" data-ocid="step-breadcrumb">
      {STEPS.map((s, i) => (
        <div key={s.id} className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-smooth ${
              i < idx
                ? "bg-primary/15 text-primary"
                : i === idx
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/60 text-muted-foreground"
            }`}
          >
            {i < idx ? (
              <CheckCircle className="w-3.5 h-3.5" />
            ) : (
              <span className="w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                {i + 1}
              </span>
            )}
            {s.label}
          </div>
          {i < STEPS.length - 1 && (
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function NewContractPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { templateId?: string };

  const { data: templates, isLoading } = useTemplates();
  const { createContract, signContract } = useContracts();

  const [step, setStep] = useState<Step>("pick");
  const [templateSearch, setTemplateSearch] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    null,
  );
  const [clientName, setClientName] = useState("");
  const [values, setValues] = useState<PlaceholderValue[]>([]);
  const [signerName, setSignerName] = useState("");
  const [signDate, setSignDate] = useState(todayIso());
  const [createdContractId, setCreatedContractId] = useState<bigint | null>(
    null,
  );
  const [isSaving, setIsSaving] = useState(false);

  // Pre-select template from query param
  useEffect(() => {
    if (search?.templateId && templates) {
      const t = templates.find((tp) => String(tp.id) === search.templateId);
      if (t) {
        setSelectedTemplate(t);
        setStep("fill");
      }
    }
  }, [search?.templateId, templates]);

  // Sync placeholder fields when template changes
  useEffect(() => {
    if (selectedTemplate) {
      const placeholders = extractPlaceholders(selectedTemplate.body).filter(
        (p) => p !== "CLIENT_NAME",
      );
      setValues(placeholders.map((p) => ({ placeholder: p, value: "" })));
    }
  }, [selectedTemplate]);

  const filteredTemplates = (templates ?? []).filter((t) =>
    t.name.toLowerCase().includes(templateSearch.toLowerCase()),
  );

  function updateValue(placeholder: string, value: string) {
    setValues((prev) =>
      prev.map((v) => (v.placeholder === placeholder ? { ...v, value } : v)),
    );
  }

  async function handleSaveDraft() {
    if (!selectedTemplate) return;
    setIsSaving(true);
    try {
      await createContract.mutateAsync({
        templateId: selectedTemplate.id,
        clientName,
        placeholderValues: values,
      });
      toast.success("Draft saved to vault");
      navigate({ to: "/vault" });
    } catch {
      toast.error("Failed to save draft");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleProceedToSign() {
    if (!selectedTemplate) return;
    setIsSaving(true);
    try {
      const result = await createContract.mutateAsync({
        templateId: selectedTemplate.id,
        clientName,
        placeholderValues: values,
      });
      const id = (result as { id?: bigint })?.id ?? null;
      setCreatedContractId(id);
      setStep("sign");
    } catch {
      toast.error("Failed to create contract");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleSignAndSave() {
    if (!createdContractId) return;
    setIsSaving(true);
    try {
      await signContract.mutateAsync({
        contractId: createdContractId,
        signerName,
      });
      toast.success("Contract signed and saved!");
      navigate({ to: "/vault" });
    } catch {
      toast.error("Failed to sign contract");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6" data-ocid="new-contract-page">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: "/contracts" })}
          className="gap-1 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
        <div>
          <h1 className="font-display text-xl font-semibold text-foreground">
            New Contract
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {selectedTemplate
              ? selectedTemplate.name
              : "Choose a template to get started"}
          </p>
        </div>
      </div>

      {/* Breadcrumb */}
      <StepBreadcrumb current={step} />

      <AnimatePresence mode="wait">
        {/* ── Step 1: Select Template ── */}
        {step === "pick" && (
          <motion.div
            key="pick"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28 }}
            className="space-y-4"
          >
            {/* Search */}
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search templates…"
                value={templateSearch}
                onChange={(e) => setTemplateSearch(e.target.value)}
                className="pl-9 bg-card border-border"
                data-ocid="template-search"
              />
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SKEL_KEYS.map((k) => (
                  <Skeleton key={`sk-${k}`} className="h-36 rounded-xl" />
                ))}
              </div>
            ) : filteredTemplates.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 text-center"
                data-ocid="templates-empty"
              >
                <div className="w-12 h-12 rounded-xl bg-muted/60 flex items-center justify-center mb-3">
                  <FileText className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="font-medium text-foreground mb-1">
                  No templates found
                </p>
                <p className="text-sm text-muted-foreground">
                  Try a different search term
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((template: Template, i) => {
                  const isSelected = selectedTemplate?.id === template.id;
                  return (
                    <motion.div
                      key={String(template.id)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                    >
                      <Card
                        className={`bg-card border-border cursor-pointer transition-smooth hover:border-primary/40 h-full ${
                          isSelected
                            ? "border-primary ring-2 ring-primary/20 shadow-md"
                            : ""
                        }`}
                        onClick={() => setSelectedTemplate(template)}
                        data-ocid={`template-option-${String(template.id)}`}
                      >
                        <CardContent className="p-5 flex flex-col h-full">
                          <div className="flex items-start justify-between mb-3">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-smooth ${
                                isSelected
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-primary/10 text-primary"
                              }`}
                            >
                              <FileText className="w-4 h-4" />
                            </div>
                            {isSelected && (
                              <CheckCircle className="w-5 h-5 text-primary" />
                            )}
                          </div>
                          <p className="font-medium text-sm text-foreground mb-2 truncate">
                            {template.name}
                          </p>
                          <div className="flex gap-1.5 flex-wrap mt-auto">
                            <Badge
                              variant="outline"
                              className="text-xs bg-muted/40 border-border text-muted-foreground"
                            >
                              {TEMPLATE_CATEGORY_LABELS[template.category]}
                            </Badge>
                            {template.isPreBuilt && (
                              <Badge
                                variant="outline"
                                className="text-xs bg-accent/10 border-accent/20 text-accent"
                              >
                                Pre-built
                              </Badge>
                            )}
                          </div>
                          {template.placeholders.length > 0 && (
                            <p className="text-xs text-muted-foreground mt-2">
                              {template.placeholders.length} field
                              {template.placeholders.length !== 1 ? "s" : ""}
                            </p>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <Button
                disabled={!selectedTemplate}
                onClick={() => setStep("fill")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                data-ocid="next-to-fill-btn"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* ── Step 2: Fill Fields ── */}
        {step === "fill" && selectedTemplate && (
          <motion.div
            key="fill"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-5"
          >
            {/* Left: form */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-foreground">
                  Fill in the details
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {selectedTemplate.name}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Client Name always at top */}
                <div>
                  <Label
                    htmlFor="client-name"
                    className="text-xs font-medium text-foreground mb-1.5 block"
                  >
                    Client Name
                  </Label>
                  <Input
                    id="client-name"
                    placeholder="e.g. Acme Corporation"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="bg-background border-input"
                    data-ocid="client-name-input"
                  />
                </div>

                {values.length > 0 && (
                  <>
                    <Separator className="bg-border" />
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                      Contract Fields
                    </p>
                    {values.map((v) => (
                      <div key={`field-${v.placeholder}`}>
                        <Label
                          htmlFor={`ph-${v.placeholder}`}
                          className="text-xs font-medium text-foreground mb-1.5 block"
                        >
                          {toHumanLabel(v.placeholder)}
                        </Label>
                        <Input
                          id={`ph-${v.placeholder}`}
                          placeholder={`Enter ${toHumanLabel(v.placeholder).toLowerCase()}`}
                          value={v.value}
                          onChange={(e) =>
                            updateValue(v.placeholder, e.target.value)
                          }
                          className="bg-background border-input"
                          data-ocid={`placeholder-input-${v.placeholder}`}
                        />
                      </div>
                    ))}
                  </>
                )}
              </CardContent>
            </Card>

            {/* Right: live preview */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-foreground">
                  Live Preview
                </CardTitle>
              </CardHeader>
              <ScrollArea className="h-96">
                <CardContent className="pb-6">
                  <PreviewContent
                    body={selectedTemplate.body}
                    values={values}
                    clientName={clientName}
                  />
                </CardContent>
              </ScrollArea>
            </Card>

            {/* Action row */}
            <div className="lg:col-span-2 flex items-center justify-between pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep("pick")}
                className="gap-2 border-border"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </Button>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  disabled={!clientName.trim() || isSaving}
                  onClick={handleSaveDraft}
                  className="gap-2 border-border text-muted-foreground hover:text-foreground"
                  data-ocid="save-draft-btn"
                >
                  <Archive className="w-4 h-4" />
                  {isSaving ? "Saving…" : "Save as Draft"}
                </Button>
                <Button
                  disabled={!clientName.trim() || isSaving}
                  onClick={handleProceedToSign}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                  data-ocid="proceed-to-sign-btn"
                >
                  {isSaving ? "Creating…" : "Continue to Sign"}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Step 3: Sign & Save ── */}
        {step === "sign" && selectedTemplate && (
          <motion.div
            key="sign"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-5"
          >
            {/* Left: signature inputs */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <PenLine className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-foreground">
                      Sign the contract
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Type your name to apply a digital signature
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Your Full Name */}
                <div>
                  <Label
                    htmlFor="signer-name"
                    className="text-xs font-medium text-foreground mb-1.5 block"
                  >
                    Your Full Name
                  </Label>
                  <Input
                    id="signer-name"
                    placeholder="Enter your legal full name"
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                    className="bg-background border-input text-lg h-12 font-display signature-glow"
                    data-ocid="signer-name-input"
                  />
                </div>

                {/* Date */}
                <div>
                  <Label
                    htmlFor="sign-date"
                    className="text-xs font-medium text-foreground mb-1.5 flex items-center gap-1.5"
                  >
                    <CalendarDays className="w-3.5 h-3.5 text-muted-foreground" />
                    Signature Date
                  </Label>
                  <Input
                    id="sign-date"
                    type="date"
                    value={signDate}
                    onChange={(e) => setSignDate(e.target.value)}
                    className="bg-background border-input"
                    data-ocid="sign-date-input"
                  />
                </div>

                {/* Signature preview block */}
                {signerName.trim() && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-primary/5 border border-primary/20 px-5 py-4"
                  >
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3 font-medium">
                      Signature Preview
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Signed by
                        </p>
                        <p className="font-display text-xl italic font-semibold text-foreground border-b border-border pb-1">
                          {signerName}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Date
                        </p>
                        <p className="text-sm text-foreground border-b border-border pb-1">
                          {signDate ? formatDateDisplay(signDate) : "—"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                <Separator className="bg-border" />

                <Button
                  disabled={!signerName.trim() || !signDate || isSaving}
                  onClick={handleSignAndSave}
                  className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-base font-medium"
                  data-ocid="sign-and-save-btn"
                >
                  {isSaving ? "Signing…" : "Sign & Save"}
                  <PenLine className="w-4 h-4" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setStep("fill")}
                  className="w-full gap-1 text-muted-foreground hover:text-foreground"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Back to fields
                </Button>
              </CardContent>
            </Card>

            {/* Right: full contract preview with signature block */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-foreground">
                  Contract Preview
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Final document as it will be saved
                </p>
              </CardHeader>
              <ScrollArea className="h-[480px]">
                <CardContent className="pb-6">
                  <PreviewContent
                    body={selectedTemplate.body}
                    values={values}
                    clientName={clientName}
                  />
                  <SignatureBlock signerName={signerName} dateIso={signDate} />
                </CardContent>
              </ScrollArea>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
