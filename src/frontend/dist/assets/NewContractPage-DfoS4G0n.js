import { c as createLucideIcon, r as reactExports, M as MotionConfigContext, j as jsxRuntimeExports, i as isHTMLElement, k as useConstant, P as PresenceContext, l as usePresence, n as useIsomorphicLayoutEffect, L as LayoutGroupContext, b as useNavigate, o as useSearch, B as Button, m as motion, S as Skeleton, e as FileText, f as Badge, A as Archive } from "./index-82IopJSg.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-BVcMtdKL.js";
import { u as useTemplates, I as Input, a as ue } from "./index-B9mHr35m.js";
import { C as ChevronLeft, L as Label, S as Separator, a as ScrollArea } from "./separator-_KWOBTVk.js";
import { u as useContracts } from "./useContracts-DFK1J1q3.js";
import { T as TEMPLATE_CATEGORY_LABELS } from "./index-DotdZoGp.js";
import { S as Search } from "./search-DiXozjpI.js";
import { C as CircleCheckBig, P as PenLine } from "./pen-line-BY4uELem.js";
import "./backend-lafBA97f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
const SKEL_KEYS = ["a", "b", "c", "d", "e", "f"];
function extractPlaceholders(body) {
  const matches = body.match(/\{\{([^}]+)\}\}/g) ?? [];
  return [...new Set(matches.map((m) => m.slice(2, -2).trim()))];
}
function toHumanLabel(placeholder) {
  return placeholder.replace(/_/g, " ").replace(/([A-Z])/g, " $1").trim().replace(
    /\w\S*/g,
    (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
  );
}
function todayIso() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function formatDateDisplay(iso) {
  const d = /* @__PURE__ */ new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function PreviewContent({
  body,
  values,
  clientName
}) {
  const filled = body.replace(/\{\{CLIENT_NAME\}\}/g, clientName || "{{CLIENT_NAME}}").replace(/\{\{([^}]+)\}\}/g, (_, ph) => {
    const entry = values.find((v) => v.placeholder === ph);
    return (entry == null ? void 0 : entry.value) || `{{${ph}}}`;
  });
  const tokens = filled.split(/(\{\{[^}]+\}\})/g).map((part, i) => ({
    part,
    key: `seg-${i}-${part.length}`
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed whitespace-pre-wrap font-body", children: tokens.map(({ part, key }) => {
    const match = part.match(/^\{\{([^}]+)\}\}$/);
    if (match) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("mark", { className: "placeholder-tag", children: match[1] }, key);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: part }, key);
  }) });
}
function SignatureBlock({
  signerName,
  dateIso
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 pt-5 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-4 font-medium", children: "Digital Signature" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Signed by" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl italic font-semibold text-foreground border-b border-border/50 pb-1", children: signerName || "___________________________" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground border-b border-border/50 pb-1", children: dateIso ? formatDateDisplay(dateIso) : "___________________________" })
      ] })
    ] })
  ] });
}
const STEPS = [
  { id: "pick", label: "Select Template" },
  { id: "fill", label: "Fill Fields" },
  { id: "sign", label: "Sign & Save" }
];
function StepBreadcrumb({ current }) {
  const idx = STEPS.findIndex((s) => s.id === current);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", "data-ocid": "step-breadcrumb", children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-smooth ${i < idx ? "bg-primary/15 text-primary" : i === idx ? "bg-primary text-primary-foreground" : "bg-muted/60 text-muted-foreground"}`,
        children: [
          i < idx ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full flex items-center justify-center font-semibold", children: i + 1 }),
          s.label
        ]
      }
    ),
    i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" })
  ] }, s.id)) });
}
function NewContractPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const { data: templates, isLoading } = useTemplates();
  const { createContract, signContract } = useContracts();
  const [step, setStep] = reactExports.useState("pick");
  const [templateSearch, setTemplateSearch] = reactExports.useState("");
  const [selectedTemplate, setSelectedTemplate] = reactExports.useState(
    null
  );
  const [clientName, setClientName] = reactExports.useState("");
  const [values, setValues] = reactExports.useState([]);
  const [signerName, setSignerName] = reactExports.useState("");
  const [signDate, setSignDate] = reactExports.useState(todayIso());
  const [createdContractId, setCreatedContractId] = reactExports.useState(
    null
  );
  const [isSaving, setIsSaving] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if ((search == null ? void 0 : search.templateId) && templates) {
      const t = templates.find((tp) => String(tp.id) === search.templateId);
      if (t) {
        setSelectedTemplate(t);
        setStep("fill");
      }
    }
  }, [search == null ? void 0 : search.templateId, templates]);
  reactExports.useEffect(() => {
    if (selectedTemplate) {
      const placeholders = extractPlaceholders(selectedTemplate.body).filter(
        (p) => p !== "CLIENT_NAME"
      );
      setValues(placeholders.map((p) => ({ placeholder: p, value: "" })));
    }
  }, [selectedTemplate]);
  const filteredTemplates = (templates ?? []).filter(
    (t) => t.name.toLowerCase().includes(templateSearch.toLowerCase())
  );
  function updateValue(placeholder, value) {
    setValues(
      (prev) => prev.map((v) => v.placeholder === placeholder ? { ...v, value } : v)
    );
  }
  async function handleSaveDraft() {
    if (!selectedTemplate) return;
    setIsSaving(true);
    try {
      await createContract.mutateAsync({
        templateId: selectedTemplate.id,
        clientName,
        placeholderValues: values
      });
      ue.success("Draft saved to vault");
      navigate({ to: "/vault" });
    } catch {
      ue.error("Failed to save draft");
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
        placeholderValues: values
      });
      const id = (result == null ? void 0 : result.id) ?? null;
      setCreatedContractId(id);
      setStep("sign");
    } catch {
      ue.error("Failed to create contract");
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
        signerName
      });
      ue.success("Contract signed and saved!");
      navigate({ to: "/vault" });
    } catch {
      ue.error("Failed to sign contract");
    } finally {
      setIsSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto space-y-6", "data-ocid": "new-contract-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          onClick: () => navigate({ to: "/contracts" }),
          className: "gap-1 text-muted-foreground hover:text-foreground",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
            "Back"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-semibold text-foreground", children: "New Contract" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: selectedTemplate ? selectedTemplate.name : "Choose a template to get started" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StepBreadcrumb, { current: step }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
      step === "pick" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -20 },
          transition: { duration: 0.28 },
          className: "space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Search templates…",
                  value: templateSearch,
                  onChange: (e) => setTemplateSearch(e.target.value),
                  className: "pl-9 bg-card border-border",
                  "data-ocid": "template-search"
                }
              )
            ] }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: SKEL_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-xl" }, `sk-${k}`)) }) : filteredTemplates.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-16 text-center",
                "data-ocid": "templates-empty",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-muted/60 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-6 h-6 text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No templates found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Try a different search term" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filteredTemplates.map((template, i) => {
              const isSelected = (selectedTemplate == null ? void 0 : selectedTemplate.id) === template.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: i * 0.04, duration: 0.3 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Card,
                    {
                      className: `bg-card border-border cursor-pointer transition-smooth hover:border-primary/40 h-full ${isSelected ? "border-primary ring-2 ring-primary/20 shadow-md" : ""}`,
                      onClick: () => setSelectedTemplate(template),
                      "data-ocid": `template-option-${String(template.id)}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex flex-col h-full", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-smooth ${isSelected ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" })
                            }
                          ),
                          isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-primary" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground mb-2 truncate", children: template.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 flex-wrap mt-auto", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: "outline",
                              className: "text-xs bg-muted/40 border-border text-muted-foreground",
                              children: TEMPLATE_CATEGORY_LABELS[template.category]
                            }
                          ),
                          template.isPreBuilt && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: "outline",
                              className: "text-xs bg-accent/10 border-accent/20 text-accent",
                              children: "Pre-built"
                            }
                          )
                        ] }),
                        template.placeholders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
                          template.placeholders.length,
                          " field",
                          template.placeholders.length !== 1 ? "s" : ""
                        ] })
                      ] })
                    }
                  )
                },
                String(template.id)
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                disabled: !selectedTemplate,
                onClick: () => setStep("fill"),
                className: "bg-primary hover:bg-primary/90 text-primary-foreground gap-2",
                "data-ocid": "next-to-fill-btn",
                children: [
                  "Continue ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                ]
              }
            ) })
          ]
        },
        "pick"
      ),
      step === "fill" && selectedTemplate && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -20 },
          transition: { duration: 0.28 },
          className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Fill in the details" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: selectedTemplate.name })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "client-name",
                      className: "text-xs font-medium text-foreground mb-1.5 block",
                      children: "Client Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "client-name",
                      placeholder: "e.g. Acme Corporation",
                      value: clientName,
                      onChange: (e) => setClientName(e.target.value),
                      className: "bg-background border-input",
                      "data-ocid": "client-name-input"
                    }
                  )
                ] }),
                values.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wider", children: "Contract Fields" }),
                  values.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: `ph-${v.placeholder}`,
                        className: "text-xs font-medium text-foreground mb-1.5 block",
                        children: toHumanLabel(v.placeholder)
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: `ph-${v.placeholder}`,
                        placeholder: `Enter ${toHumanLabel(v.placeholder).toLowerCase()}`,
                        value: v.value,
                        onChange: (e) => updateValue(v.placeholder, e.target.value),
                        className: "bg-background border-input",
                        "data-ocid": `placeholder-input-${v.placeholder}`
                      }
                    )
                  ] }, `field-${v.placeholder}`))
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Live Preview" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-96", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                PreviewContent,
                {
                  body: selectedTemplate.body,
                  values,
                  clientName
                }
              ) }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 flex items-center justify-between pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: () => setStep("pick"),
                  className: "gap-2 border-border",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
                    " Back"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    disabled: !clientName.trim() || isSaving,
                    onClick: handleSaveDraft,
                    className: "gap-2 border-border text-muted-foreground hover:text-foreground",
                    "data-ocid": "save-draft-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "w-4 h-4" }),
                      isSaving ? "Saving…" : "Save as Draft"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    disabled: !clientName.trim() || isSaving,
                    onClick: handleProceedToSign,
                    className: "bg-primary hover:bg-primary/90 text-primary-foreground gap-2",
                    "data-ocid": "proceed-to-sign-btn",
                    children: [
                      isSaving ? "Creating…" : "Continue to Sign",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                    ]
                  }
                )
              ] })
            ] })
          ]
        },
        "fill"
      ),
      step === "sign" && selectedTemplate && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -20 },
          transition: { duration: 0.28 },
          className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Sign the contract" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Type your name to apply a digital signature" })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "signer-name",
                      className: "text-xs font-medium text-foreground mb-1.5 block",
                      children: "Your Full Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "signer-name",
                      placeholder: "Enter your legal full name",
                      value: signerName,
                      onChange: (e) => setSignerName(e.target.value),
                      className: "bg-background border-input text-lg h-12 font-display signature-glow",
                      "data-ocid": "signer-name-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "sign-date",
                      className: "text-xs font-medium text-foreground mb-1.5 flex items-center gap-1.5",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                        "Signature Date"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "sign-date",
                      type: "date",
                      value: signDate,
                      onChange: (e) => setSignDate(e.target.value),
                      className: "bg-background border-input",
                      "data-ocid": "sign-date-input"
                    }
                  )
                ] }),
                signerName.trim() && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 8 },
                    animate: { opacity: 1, y: 0 },
                    className: "rounded-xl bg-primary/5 border border-primary/20 px-5 py-4",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-3 font-medium", children: "Signature Preview" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Signed by" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl italic font-semibold text-foreground border-b border-border pb-1", children: signerName })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Date" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground border-b border-border pb-1", children: signDate ? formatDateDisplay(signDate) : "—" })
                        ] })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    disabled: !signerName.trim() || !signDate || isSaving,
                    onClick: handleSignAndSave,
                    className: "w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-base font-medium",
                    "data-ocid": "sign-and-save-btn",
                    children: [
                      isSaving ? "Signing…" : "Sign & Save",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-4 h-4" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: () => setStep("fill"),
                    className: "w-full gap-1 text-muted-foreground hover:text-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-3.5 h-3.5" }),
                      " Back to fields"
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Contract Preview" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Final document as it will be saved" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-[480px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PreviewContent,
                  {
                    body: selectedTemplate.body,
                    values,
                    clientName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SignatureBlock, { signerName, dateIso: signDate })
              ] }) })
            ] })
          ]
        },
        "sign"
      )
    ] })
  ] });
}
export {
  NewContractPage as default
};
