import { c as createLucideIcon, b as useNavigate, d as useUserRole, j as jsxRuntimeExports, m as motion, f as Badge, B as Button, A as Archive, e as FileText, S as Skeleton } from "./index-82IopJSg.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BVcMtdKL.js";
import { u as useContracts } from "./useContracts-DFK1J1q3.js";
import { P as PenLine, C as CircleCheckBig } from "./pen-line-BY4uELem.js";
import "./backend-lafBA97f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
];
const BookOpen = createLucideIcon("book-open", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M9 21V9", key: "1oto5p" }]
];
const PanelsTopLeft = createLucideIcon("panels-top-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }],
  ["path", { d: "m7.9 7.9 2.7 2.7", key: "hpeyl3" }],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }],
  ["path", { d: "m13.4 10.6 2.7-2.7", key: "264c1n" }],
  ["circle", { cx: "7.5", cy: "16.5", r: ".5", fill: "currentColor", key: "nkw3mc" }],
  ["path", { d: "m7.9 16.1 2.7-2.7", key: "p81g5e" }],
  ["circle", { cx: "16.5", cy: "16.5", r: ".5", fill: "currentColor", key: "fubopw" }],
  ["path", { d: "m13.4 13.4 2.7 2.7", key: "abhel3" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Vault = createLucideIcon("vault", __iconNode);
function StatCard({
  label,
  value,
  icon: Icon,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.4 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wider font-medium", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-semibold text-foreground", children: value })
      ] }) })
    }
  );
}
function QuickActionCard({
  label,
  desc,
  to,
  icon: Icon,
  primary = false,
  ocid,
  delay
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 14 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.4 },
      whileHover: { y: -2 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: `cursor-pointer group transition-smooth hover:shadow-md ${primary ? "bg-primary/5 border-primary/25 hover:border-primary/50" : "bg-card border-border hover:border-primary/30"}`,
          onClick: () => navigate({ to }),
          "data-ocid": ocid,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-10 h-10 rounded-xl flex items-center justify-center transition-smooth group-hover:scale-110 ${primary ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground mb-0.5", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: desc })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: primary ? "default" : "outline",
                size: "sm",
                className: "self-start mt-auto transition-smooth",
                children: primary ? "Get started" : "Open"
              }
            )
          ] })
        }
      )
    }
  );
}
function ContractRow({
  contract,
  index
}) {
  const navigate = useNavigate();
  const date = new Date(
    Number(contract.createdAt) / 1e6
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, x: -10 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.3, delay: 0.5 + index * 0.06 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/40 transition-smooth text-left",
          onClick: () => navigate({ to: "/vault" }),
          "data-ocid": `contract-row-${String(contract.id)}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: contract.templateName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                  contract.clientName,
                  " · ",
                  date
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: contract.status === "signed" ? "bg-primary/10 text-primary border-primary/20 text-xs ml-3 flex-shrink-0" : "bg-muted text-muted-foreground border-border text-xs ml-3 flex-shrink-0",
                children: contract.status === "signed" ? "Signed" : "Draft"
              }
            )
          ]
        }
      )
    }
  );
}
function EmptyContracts() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.3 },
      className: "flex flex-col items-center justify-center py-12 px-6 text-center",
      "data-ocid": "contracts-empty",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted/60 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-7 h-7 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-1", children: "No contracts yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-5 max-w-xs", children: "Pick a template and generate your first contract in minutes." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: () => navigate({ to: "/contracts/new" }),
            "data-ocid": "empty-create-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-3.5 h-3.5 mr-1.5" }),
              "Create a contract"
            ]
          }
        )
      ]
    }
  );
}
function DashboardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-52" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-72" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: ["e", "f", "g"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-xl" }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
      ["h", "i", "j"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, k))
    ] })
  ] });
}
function DashboardPage() {
  const navigate = useNavigate();
  const { role } = useUserRole();
  const { data: contracts, isLoading } = useContracts();
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardSkeleton, {});
  const totalContracts = (contracts == null ? void 0 : contracts.length) ?? 0;
  const signedContracts = (contracts == null ? void 0 : contracts.filter((c) => c.status === "signed").length) ?? 0;
  const draftContracts = (contracts == null ? void 0 : contracts.filter((c) => c.status === "draft").length) ?? 0;
  const thisMonth = (contracts ?? []).filter((c) => {
    const d = new Date(Number(c.createdAt) / 1e6);
    const now = /* @__PURE__ */ new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
  const recentContracts = [...contracts ?? []].sort((a, b) => Number(b.createdAt - a.createdAt)).slice(0, 5);
  const quickActions = [
    {
      label: "New Contract",
      desc: "Draft a contract from a template and fill in client details.",
      to: "/contracts/new",
      icon: PenLine,
      primary: true,
      ocid: "quick-action-new-contract",
      delay: 0.28
    },
    {
      label: "Browse Templates",
      desc: "Explore pre-built contracts or your custom template library.",
      to: "/templates",
      icon: BookOpen,
      ocid: "quick-action-browse-templates",
      delay: 0.36
    },
    ...role === "admin" ? [
      {
        label: "Manage Templates",
        desc: "Create, edit, and publish custom contract templates.",
        to: "/templates/manage",
        icon: PanelsTopLeft,
        ocid: "quick-action-manage-templates",
        delay: 0.44
      }
    ] : [
      {
        label: "View Vault",
        desc: "Access all your signed and draft contracts in one place.",
        to: "/vault",
        icon: Vault,
        ocid: "quick-action-vault",
        delay: 0.44
      }
    ]
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto space-y-6", "data-ocid": "dashboard-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "flex items-start sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold text-foreground", children: "Welcome back 👋" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: role === "admin" ? "Manage templates and monitor contracts" : "Your contracts and document activity" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: `capitalize px-3 py-1 text-sm font-medium border-0 ${role === "admin" ? "bg-accent/15 text-accent" : "bg-primary/15 text-primary"}`,
                "data-ocid": "role-badge",
                children: role === "admin" ? "Admin" : "Freelancer"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => navigate({ to: "/contracts/new" }),
                className: "gap-2 hidden sm:flex",
                "data-ocid": "new-contract-cta",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-4 h-4" }),
                  "New Contract"
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Contracts",
          value: totalContracts,
          icon: Archive,
          delay: 0.06
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Signed",
          value: signedContracts,
          icon: CircleCheckBig,
          delay: 0.12
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Drafts",
          value: draftContracts,
          icon: Clock,
          delay: 0.18
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "This Month",
          value: thisMonth,
          icon: FileText,
          delay: 0.24
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.h2,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.26 },
          className: "font-display text-base font-semibold text-foreground mb-3",
          children: "Quick Actions"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: quickActions.map((action) => /* @__PURE__ */ jsxRuntimeExports.jsx(QuickActionCard, { ...action }, action.ocid)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "recent-contracts", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.48 },
          className: "flex items-center justify-between mb-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-foreground", children: "Recent Contracts" }),
            recentContracts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "text-xs text-muted-foreground hover:text-foreground",
                onClick: () => navigate({ to: "/vault" }),
                "data-ocid": "view-all-contracts",
                children: "View all"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-border overflow-hidden", children: recentContracts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyContracts, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "px-5 py-3 bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide", children: [
          "Last ",
          recentContracts.length,
          " contract",
          recentContracts.length !== 1 ? "s" : ""
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: recentContracts.map((contract, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContractRow,
          {
            contract,
            index: i
          },
          `contract-${String(contract.id)}`
        )) })
      ] }) })
    ] })
  ] });
}
export {
  DashboardPage as default
};
