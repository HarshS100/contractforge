import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { UserRoleProvider } from "@/hooks/useUserRole";
import LoginPage from "@/pages/LoginPage";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";

// ── Lazy page imports ──────────────────────────────────────────────────────
import { Suspense, lazy } from "react";
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const TemplatesPage = lazy(() => import("@/pages/TemplatesPage"));
const TemplateBuilderPage = lazy(() => import("@/pages/TemplateBuilderPage"));
const VaultPage = lazy(() => import("@/pages/VaultPage"));
const ContractsPage = lazy(() => import("@/pages/ContractsPage"));
const NewContractPage = lazy(() => import("@/pages/NewContractPage"));

// ── Page loading fallback ──────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-80" />
      <div className="grid grid-cols-3 gap-4 mt-6">
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
      </div>
    </div>
  );
}

// ── Auth guard ─────────────────────────────────────────────────────────────
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { loginStatus } = useInternetIdentity();
  if (loginStatus === "initializing" || loginStatus === "logging-in") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center animate-pulse">
            <span className="text-primary-foreground font-bold">CF</span>
          </div>
          <p className="text-muted-foreground text-sm">Loading…</p>
        </div>
      </div>
    );
  }
  if (loginStatus !== "success") {
    return <LoginPage />;
  }
  return <>{children}</>;
}

// ── Routes ─────────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <AuthGuard>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Layout>
    </AuthGuard>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: DashboardPage,
});

const templatesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/templates",
  component: TemplatesPage,
});

const templatesManageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/templates/manage",
  component: TemplatesPage,
});

const templatesNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/templates/new",
  component: TemplateBuilderPage,
});

const templatesEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/templates/$templateId/edit",
  component: TemplateBuilderPage,
});

const contractsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contracts",
  component: ContractsPage,
});

const newContractRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contracts/new",
  component: NewContractPage,
});

const vaultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/vault",
  component: VaultPage,
});

const catchAllRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
  component: () => null,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  templatesRoute,
  templatesManageRoute,
  templatesNewRoute,
  templatesEditRoute,
  contractsRoute,
  newContractRoute,
  vaultRoute,
  catchAllRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <UserRoleProvider>
      <RouterProvider router={router} />
    </UserRoleProvider>
  );
}
