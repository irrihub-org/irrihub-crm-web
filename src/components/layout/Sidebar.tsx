"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LineChart,
  Users,
  ClipboardList,
  GraduationCap,
  Wallet,
  Activity,
  ShoppingCart,
  Settings,
  HelpCircle,
  LogOut,
  Search,
  Boxes,
  Truck,
  Banknote,
  ChevronRight,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";
import { useLogout } from "@/hooks/useAuth";

type IconComp = React.ComponentType<{ className?: string }>;

interface NavLeaf {
  href: string;
  label: string;
  icon: IconComp;
}

interface NavGroup {
  label: string;
  icon: IconComp;
  children: NavLeaf[];
}

type NavEntry = NavLeaf | NavGroup;

function isGroup(entry: NavEntry): entry is NavGroup {
  return "children" in entry;
}

const mainNav: NavEntry[] = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/pipeline", label: "Sales & Marketing Pipeline", icon: LineChart },
  { href: "/field-technicians", label: "Field technicians", icon: Users },
  { href: "/site-visits", label: "Site visits/Installations", icon: ClipboardList },
  { href: "/trainings", label: "Trainings", icon: GraduationCap },
  { href: "/finance", label: "Finance", icon: Wallet },
  { href: "/iot-devices", label: "IoT Devices", icon: Activity },
  {
    label: "Procurement",
    icon: ShoppingCart,
    children: [
      { href: "/procurement", label: "Inventory", icon: Boxes },
      { href: "/procurement/sales-orders", label: "Sales Orders", icon: ClipboardList },
      { href: "/procurement/purchase-orders", label: "Purchase Orders", icon: Truck },
      { href: "/procurement/payments-received", label: "Payments Received", icon: Banknote },
    ],
  },
];

const settingsNav: NavLeaf[] = [
  { href: "/settings", label: "Account Settings", icon: Settings },
  { href: "/support", label: "Support", icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();
  const logout = useLogout();

  return (
    <aside className="w-64 shrink-0 border-r border-[color:var(--color-border)] bg-white flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5">
        <Logo />
      </div>

      <div className="px-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search anything"
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-gray-50 border border-gray-200 text-sm placeholder:text-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <SectionLabel>MAIN NAVIGATION</SectionLabel>
        <ul className="space-y-0.5 mb-6">
          {mainNav.map((entry) =>
            isGroup(entry) ? (
              <GroupItem key={entry.label} group={entry} pathname={pathname} />
            ) : (
              <NavLink key={entry.href} item={entry} active={pathname === entry.href} />
            ),
          )}
        </ul>

        <SectionLabel>GENERAL SETTINGS</SectionLabel>
        <ul className="space-y-0.5">
          {settingsNav.map((item) => (
            <NavLink key={item.href} item={item} active={pathname === item.href} />
          ))}
          <li>
            <button
              type="button"
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 disabled:opacity-60"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-3 py-1.5 text-[10px] font-semibold tracking-wider text-gray-400 uppercase">
      {children}
    </div>
  );
}

function NavLink({ item, active }: { item: NavLeaf; active: boolean }) {
  const Icon = item.icon;
  return (
    <li>
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
          active
            ? "bg-brand-50 text-brand-700 font-medium"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
        )}
      >
        <Icon className={cn("w-4 h-4 shrink-0", active && "text-brand-600")} />
        <span className="truncate">{item.label}</span>
      </Link>
    </li>
  );
}

function GroupItem({ group, pathname }: { group: NavGroup; pathname: string }) {
  const Icon = group.icon;
  const containsActive = group.children.some(
    (c) => pathname === c.href || pathname.startsWith(c.href + "/"),
  );
  const [open, setOpen] = useState(containsActive);

  useEffect(() => {
    if (containsActive) setOpen(true);
  }, [containsActive]);

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
          containsActive
            ? "text-brand-700 font-medium"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
        )}
      >
        <Icon className={cn("w-4 h-4 shrink-0", containsActive && "text-brand-600")} />
        <span className="truncate flex-1 text-left">{group.label}</span>
        <ChevronRight className={cn("w-3.5 h-3.5 transition-transform", open && "rotate-90")} />
      </button>

      {open && (
        <ul className="mt-0.5 ml-3 pl-3 border-l border-gray-100 space-y-0.5">
          {group.children.map((child) => {
            const active =
              pathname === child.href ||
              (child.href !== "/procurement" && pathname.startsWith(child.href + "/"));
            return <NavLink key={child.href} item={child} active={active} />;
          })}
        </ul>
      )}
    </li>
  );
}
