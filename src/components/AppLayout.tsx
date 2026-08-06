import { useMemo, type ReactNode } from "react";
import {
  AppNavbar,
  AppSidebar,
  SidebarTrigger,
  useAuth,
  type NavGroup,
} from "@devfellowship/components";
import { Home, Settings } from "lucide-react";

const NAV_GROUPS: NavGroup[] = [
  {
    label: "App",
    items: [
      { title: "Home", url: "/", icon: Home, exact: true },
      { title: "Settings", url: "/settings", icon: Settings },
    ],
  },
];

interface AppLayoutProps {
  /** Current route, used for sidebar active state. */
  activeUrl?: string;
  /** Called when a sidebar item is clicked (wire to your router). */
  onNavigate?: (url: string) => void;
  /** Breadcrumb label for the current page. */
  title?: string;
  children: ReactNode;
}

/**
 * Standard DFL app shell: collapsible sidebar + top navbar.
 *
 * The SidebarTrigger MUST be passed through the navbar's `leftSlot` so the
 * collapse toggle lives inside the single 56px topbar — see AppSidebar's docs.
 */
export default function AppLayout({
  activeUrl = "/",
  onNavigate,
  title = "Home",
  children,
}: AppLayoutProps) {
  const { user, profile, logout } = useAuth();

  const userInfo = useMemo(
    () => ({
      name: profile?.name || user?.email?.split("@")[0] || "Fellow",
      email: user?.email ?? profile?.email ?? undefined,
      avatarUrl: profile?.avatar_url ?? undefined,
    }),
    [profile, user],
  );

  return (
    <AppSidebar
      navGroups={NAV_GROUPS}
      appName="DFL App"
      userInfo={userInfo}
      activeUrl={activeUrl}
      onNavigate={onNavigate}
    >
      <div className="flex min-h-svh flex-col">
        <AppNavbar
          leftSlot={<SidebarTrigger />}
          breadcrumbs={[{ label: "DFL App", href: "/" }, { label: title }]}
          userInfo={userInfo}
          theme="dark"
          onSignOut={() => {
            void logout();
          }}
        />
        <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </AppSidebar>
  );
}
