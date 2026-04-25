import { c as createLucideIcon, b as useNavigate, d as useUserRole, r as reactExports, j as jsxRuntimeExports, B as Button, F as FilePlus, S as Skeleton, e as FileText, m as motion, f as Badge } from "./index-82IopJSg.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction, T as Trash2 } from "./alert-dialog-DMwjf3jN.js";
import { C as Card, a as CardContent } from "./card-BVcMtdKL.js";
import { u as useTemplates, I as Input, a as ue } from "./index-B9mHr35m.js";
import { T as TEMPLATE_CATEGORY_LABELS } from "./index-DotdZoGp.js";
import { S as Search } from "./search-DiXozjpI.js";
import "./index-MX8_-8tM.js";
import "./backend-lafBA97f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: "freelanceAgreement", label: "Freelance Agreement" },
  { key: "nda", label: "NDA" },
  { key: "serviceAgreement", label: "Service Agreement" },
  { key: "statementOfWork", label: "Statement of Work" },
  { key: "custom", label: "Custom" }
];
function TemplateCard({
  template,
  isAdmin,
  onEdit,
  onDelete,
  onUse,
  delay
}) {
  const canManage = isAdmin && !template.isPreBuilt;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.35 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "bg-card border-border hover:border-primary/40 transition-smooth group h-full flex flex-col",
          "data-ocid": `template-card-${String(template.id)}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex flex-col h-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 ml-2", children: template.isPreBuilt && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs bg-accent/10 border-accent/20 text-accent",
                  children: "Pre-built"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1.5 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "font-medium text-foreground text-sm leading-snug line-clamp-2",
                  title: template.name,
                  children: template.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs bg-muted/50 border-border text-muted-foreground",
                  children: TEMPLATE_CATEGORY_LABELS[template.category]
                }
              ) }),
              template.placeholders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                template.placeholders.length,
                " placeholder",
                template.placeholders.length !== 1 ? "s" : ""
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "flex-1 text-xs border-border hover:border-primary/40 hover:text-primary transition-smooth",
                  onClick: onUse,
                  "data-ocid": `use-template-btn-${String(template.id)}`,
                  children: "Use Template"
                }
              ),
              canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "h-8 w-8 p-0 text-muted-foreground hover:text-foreground transition-smooth",
                    onClick: onEdit,
                    "aria-label": "Edit template",
                    "data-ocid": `template-edit-btn-${String(template.id)}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "h-8 w-8 p-0 text-muted-foreground hover:text-destructive transition-smooth",
                    onClick: onDelete,
                    "aria-label": "Delete template",
                    "data-ocid": `template-delete-btn-${String(template.id)}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                )
              ] })
            ] })
          ] })
        }
      )
    },
    String(template.id)
  );
}
function TemplatesPage() {
  const navigate = useNavigate();
  const { isAdmin } = useUserRole();
  const { data: templates, isLoading, deleteTemplate } = useTemplates();
  const [search, setSearch] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const allTemplates = templates ?? [];
  const filtered = allTemplates.filter((t) => {
    const matchesTab = activeTab === "all" || t.category === activeTab;
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });
  const countByTab = (tab) => {
    if (tab === "all") return allTemplates.length;
    return allTemplates.filter((t) => t.category === tab).length;
  };
  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteTemplate.mutateAsync(deleteTarget);
      ue.success("Template deleted");
    } catch {
      ue.error("Failed to delete template");
    }
    setDeleteTarget(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto space-y-5", "data-ocid": "templates-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold text-foreground", children: "Templates" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: isAdmin ? "Manage and create contract templates" : "Choose a template to start a new contract" })
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => navigate({ to: "/templates/new" }),
          className: "gap-2 bg-primary hover:bg-primary/90 text-primary-foreground",
          "data-ocid": "new-template-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "w-4 h-4" }),
            "New Template"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search templates…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-9 bg-card border-border",
          "data-ocid": "template-search"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide",
        "data-ocid": "category-tabs",
        children: FILTER_TABS.map((tab) => {
          const count = countByTab(tab.key);
          const isActive = activeTab === tab.key;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab(tab.key),
              className: [
                "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-smooth shrink-0",
                isActive ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
              ].join(" "),
              "data-ocid": `category-tab-${tab.key}`,
              children: [
                tab.label,
                !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: [
                      "text-xs rounded-full px-1.5 py-0.5 font-mono leading-none",
                      isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
                    ].join(" "),
                    children: count
                  }
                )
              ]
            },
            tab.key
          );
        })
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: ["a", "b", "c", "d", "e", "f"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 rounded-xl" }, `skel-${id}`)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-center",
        "data-ocid": "templates-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl bg-muted/60 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-7 h-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No templates found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: search ? "Try a different search term" : activeTab !== "all" ? `No ${TEMPLATE_CATEGORY_LABELS[activeTab]} templates yet` : "Create your first template to get started" }),
          isAdmin && !search && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => navigate({ to: "/templates/new" }),
              variant: "outline",
              "data-ocid": "empty-new-template-btn",
              children: "Create template"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filtered.map((template, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      TemplateCard,
      {
        template,
        isAdmin,
        delay: i * 0.05,
        onEdit: () => navigate({
          to: `/templates/${String(template.id)}/edit`
        }),
        onDelete: () => setDeleteTarget(template.id),
        onUse: () => navigate({
          to: "/contracts/new",
          search: { templateId: String(template.id) }
        })
      },
      String(template.id)
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: () => setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { className: "bg-card border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete template?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { className: "text-muted-foreground", children: "This action cannot be undone. Existing contracts using this template will not be affected." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-btn",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  TemplatesPage as default
};
