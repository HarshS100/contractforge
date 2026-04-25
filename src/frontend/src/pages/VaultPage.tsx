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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useContracts } from "@/hooks/useContracts";
import type { Contract, ContractStatus } from "@/types";
import { TEMPLATE_CATEGORY_LABELS } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Download,
  Eye,
  FileText,
  PlusCircle,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────

type SortKey =
  | "templateName"
  | "clientName"
  | "templateCategory"
  | "createdAt"
  | "status";
type SortDir = "asc" | "desc";

// ── Helpers ────────────────────────────────────────────────────────────────

function formatTimestamp(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function categoryLabel(cat: string): string {
  return (
    TEMPLATE_CATEGORY_LABELS[cat as keyof typeof TEMPLATE_CATEGORY_LABELS] ??
    cat
  );
}

function buildDownloadContent(contract: Contract): string {
  const sep = "═".repeat(60);
  const thin = "─".repeat(60);
  const header = [
    `CONTRACT: ${contract.templateName}`,
    `Client: ${contract.clientName}`,
    `Type: ${categoryLabel(contract.templateCategory)}`,
    `Date Created: ${formatTimestamp(contract.createdAt)}`,
    `Status: ${contract.status.toUpperCase()}`,
    sep,
    "",
  ].join("\n");

  const signatureBlock =
    contract.status === "signed" && contract.signature
      ? [
          "",
          "",
          sep,
          "DIGITAL SIGNATURE",
          thin,
          `Signed by: ${contract.signature.signerName}`,
          `Date signed: ${formatTimestamp(contract.signature.signedAt)}`,
          sep,
        ].join("\n")
      : "";

  return header + contract.filledContent + signatureBlock;
}

function downloadContract(contract: Contract): void {
  const content = buildDownloadContent(contract);
  const datePart = formatTimestamp(contract.createdAt).replace(/\s/g, "-");
  const namePart = contract.templateName.replace(/\s+/g, "_");
  const filename = `${namePart}_${datePart}.txt`;
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function compareContracts(
  a: Contract,
  b: Contract,
  key: SortKey,
  dir: SortDir,
): number {
  let result = 0;
  if (key === "templateName")
    result = a.templateName.localeCompare(b.templateName);
  else if (key === "clientName")
    result = a.clientName.localeCompare(b.clientName);
  else if (key === "templateCategory")
    result = a.templateCategory.localeCompare(b.templateCategory);
  else if (key === "createdAt")
    result = a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0;
  else if (key === "status") result = a.status.localeCompare(b.status);
  return dir === "asc" ? result : -result;
}

// ── Sub-components ─────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: ContractStatus }) {
  if (status === "signed") {
    return (
      <Badge className="bg-primary/15 text-primary border-primary/30 hover:bg-primary/20 font-medium text-xs">
        Signed
      </Badge>
    );
  }
  return (
    <Badge variant="secondary" className="status-draft font-medium text-xs">
      Draft
    </Badge>
  );
}

function SortIcon({
  col,
  sortKey,
  sortDir,
}: {
  col: SortKey;
  sortKey: SortKey;
  sortDir: SortDir;
}) {
  if (col !== sortKey)
    return <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />;
  if (sortDir === "asc")
    return <ArrowUp className="w-3.5 h-3.5 text-primary" />;
  return <ArrowDown className="w-3.5 h-3.5 text-primary" />;
}

function TableSkeleton() {
  return (
    <div className="space-y-2">
      {(["a", "b", "c", "d"] as const).map((k) => (
        <div
          key={`skel-${k}`}
          className="flex gap-4 items-center px-4 py-3 rounded-lg bg-card border border-border"
        >
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-8 w-28 rounded-md" />
        </div>
      ))}
    </div>
  );
}

// ── View Modal ─────────────────────────────────────────────────────────────

interface ViewModalProps {
  contract: Contract | null;
  onClose: () => void;
}

function ViewModal({ contract, onClose }: ViewModalProps) {
  if (!contract) return null;
  return (
    <Dialog open={!!contract} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[85vh] flex flex-col"
        data-ocid="view-modal"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <FileText className="w-4 h-4 text-primary" />
            {contract.templateName}
          </DialogTitle>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-1">
            <span>
              Client:{" "}
              <span className="font-medium text-foreground">
                {contract.clientName}
              </span>
            </span>
            <span>·</span>
            <span>{categoryLabel(contract.templateCategory)}</span>
            <span>·</span>
            <span>{formatTimestamp(contract.createdAt)}</span>
            <span>·</span>
            <StatusBadge status={contract.status} />
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-auto mt-4 space-y-4 min-h-0">
          <div className="bg-muted/40 border border-border rounded-lg p-5">
            <pre className="whitespace-pre-wrap text-sm text-foreground font-mono leading-relaxed">
              {contract.filledContent}
            </pre>
          </div>

          {contract.status === "signed" && contract.signature && (
            <div className="signature-glow bg-primary/5 border border-primary/20 rounded-lg p-5">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                Digital Signature
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Signed by</p>
                  <p className="text-sm font-medium text-foreground mt-0.5">
                    {contract.signature.signerName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date signed</p>
                  <p className="text-sm font-medium text-foreground mt-0.5">
                    {formatTimestamp(contract.signature.signedAt)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between pt-4 border-t border-border mt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            onClick={() => downloadContract(contract)}
            data-ocid="modal-download-btn"
          >
            <Download className="w-4 h-4 mr-2" />
            Download .txt
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "templateName", label: "Contract Name" },
  { key: "clientName", label: "Client" },
  { key: "templateCategory", label: "Type" },
  { key: "createdAt", label: "Date Created" },
  { key: "status", label: "Status" },
];

export default function VaultPage() {
  const { data: contracts = [], isLoading, deleteContract } = useContracts();
  const navigate = useNavigate();

  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [viewContract, setViewContract] = useState<Contract | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const sorted = useMemo(
    () =>
      [...contracts].sort((a, b) => compareContracts(a, b, sortKey, sortDir)),
    [contracts, sortKey, sortDir],
  );

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function handleDelete() {
    if (deleteId === null) return;
    deleteContract.mutate(deleteId, { onSettled: () => setDeleteId(null) });
  }

  return (
    <div className="space-y-6" data-ocid="vault-page">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Document Vault
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            All your contracts — drafts and signed documents in one place.
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/contracts/new" })}
          data-ocid="new-contract-cta"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          New Contract
        </Button>
      </div>

      {/* Content */}
      {isLoading ? (
        <TableSkeleton />
      ) : sorted.length === 0 ? (
        /* Empty state */
        <div
          className="flex flex-col items-center justify-center py-20 bg-card border border-dashed border-border rounded-xl text-center"
          data-ocid="vault-empty-state"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <FileText className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-lg font-display font-semibold text-foreground mb-1">
            Your vault is empty
          </h2>
          <p className="text-sm text-muted-foreground max-w-xs mb-6">
            Create your first contract from a pre-built template or design your
            own.
          </p>
          <Button
            onClick={() => navigate({ to: "/contracts/new" })}
            data-ocid="empty-new-contract-cta"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            Create First Contract
          </Button>
        </div>
      ) : (
        /* Table */
        <div className="bg-card border border-border rounded-xl overflow-hidden elevation-subtle">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-ocid="contracts-table">
              <thead className="bg-muted/40 border-b border-border">
                <tr>
                  {COLUMNS.map((col) => (
                    <th
                      key={`th-${col.key}`}
                      className="text-left px-4 py-3 font-semibold text-muted-foreground select-none"
                    >
                      <button
                        type="button"
                        onClick={() => handleSort(col.key)}
                        className="flex items-center gap-1.5 hover:text-foreground transition-colors duration-200"
                        data-ocid={`sort-${col.key}`}
                      >
                        {col.label}
                        <SortIcon
                          col={col.key}
                          sortKey={sortKey}
                          sortDir={sortDir}
                        />
                      </button>
                    </th>
                  ))}
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sorted.map((contract) => {
                  const rowKey = `contract-${contract.id.toString()}`;
                  return (
                    <tr
                      key={rowKey}
                      className="hover:bg-muted/20 transition-colors duration-150"
                      data-ocid={`contract-row-${contract.id.toString()}`}
                    >
                      <td className="px-4 py-3.5 font-medium text-foreground max-w-[200px]">
                        <span
                          className="truncate block"
                          title={contract.templateName}
                        >
                          {contract.templateName}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground max-w-[160px]">
                        <span
                          className="truncate block"
                          title={contract.clientName}
                        >
                          {contract.clientName}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">
                        {categoryLabel(contract.templateCategory)}
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">
                        {formatTimestamp(contract.createdAt)}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={contract.status} />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2.5"
                            onClick={() => setViewContract(contract)}
                            data-ocid="action-view"
                            aria-label="View contract"
                          >
                            <Eye className="w-4 h-4" />
                            <span className="ml-1.5 hidden sm:inline">
                              View
                            </span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2.5"
                            onClick={() => downloadContract(contract)}
                            data-ocid="action-download"
                            aria-label="Download contract"
                          >
                            <Download className="w-4 h-4" />
                            <span className="ml-1.5 hidden sm:inline">
                              Download
                            </span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2.5 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => setDeleteId(contract.id)}
                            disabled={deleteContract.isPending}
                            data-ocid="action-delete"
                            aria-label="Delete contract"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="ml-1.5 hidden sm:inline">
                              Delete
                            </span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-border bg-muted/20 text-xs text-muted-foreground">
            {sorted.length} document{sorted.length !== 1 ? "s" : ""}
          </div>
        </div>
      )}

      {/* View modal */}
      <ViewModal
        contract={viewContract}
        onClose={() => setViewContract(null)}
      />

      {/* Delete confirmation */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="delete-confirm-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete contract?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The contract will be permanently
              removed from your vault.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="delete-confirm"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
