"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ChevronRight,
  LayoutDashboardIcon,
  ListChecks,
  NotebookPen,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

type NavItem = { label: string; href: string; icon: LucideIcon };

type User = { name: string; email?: string; avatarUrl?: string };

const sections: { title: string; items: NavItem[] }[] = [
  {
    title: "Community",
    items: [{ label: "Community", href: "/community", icon: Users }],
  },
  {
    title: "Dashboard",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboardIcon },
      { label: "Calendar", href: "/calendar", icon: CalendarDays },
      { label: "Goals", href: "/goals", icon: Target },
      { label: "Routine", href: "/routine", icon: ListChecks },
      { label: "Notes", href: "/notes", icon: NotebookPen },
    ],
  },
];

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#56705A]";

function Avatar({ user, className }: { user: User; className: string }) {
  if (user.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.avatarUrl}
        alt=""
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#E6ECE3] font-medium text-[#56705A] ${className}`}
    >
      {user.name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

export function AppSidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Desktop and tablet */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-[#E8E3D6] bg-[#F9F6EE] text-[#1F1E1B] md:flex lg:w-64">
        <div className="px-6 pb-4 pt-6 text-2xl font-semibold tracking-tight">
          Step Education
        </div>

        <nav
          aria-label="Main"
          className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-2"
        >
          {sections.map((section) => (
            <div key={section.title}>
              <p className="mb-2 px-3 text-xs font-medium text-[#6B675F]">
                {section.title}
              </p>
              <ul className="space-y-1">
                {section.items.map(({ label, href, icon: Icon }) => {
                  const active = isActive(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${focusRing} ${
                          active
                            ? "bg-[#E6ECE3] text-[#56705A]"
                            : "text-[#6B675F] hover:bg-[#FFFDF8] hover:text-[#1F1E1B]"
                        }`}
                      >
                        <Icon className="size-[18px]" aria-hidden="true" />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#E8E3D6] p-3">
          <p className="mb-2 px-3 text-xs font-medium text-[#6B675F]">
            Settings
          </p>
          <Link
            href="/settings"
            aria-label={`Account settings for ${user.name}`}
            aria-current={isActive("/settings") ? "page" : undefined}
            className={`group flex items-center gap-3 rounded-xl p-2 transition-colors duration-200 ${focusRing} ${
              isActive("/settings") ? "bg-[#E6ECE3]" : "hover:bg-[#FFFDF8]"
            }`}
          >
            <Avatar user={user} className="size-9 text-sm" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {user.name}
              </span>
              {user.email && (
                <span className="block truncate text-xs text-[#6B675F]">
                  {user.email}
                </span>
              )}
            </span>
            <ChevronRight
              className="size-4 text-[#6B675F] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </aside>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 gap-1 border-t border-[#E8E3D6] bg-[#F9F6EE] px-1 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {[
          ...sections.flatMap((s) => s.items),
          { label: "Profile", href: "/settings", icon: null },
        ].map(({ label, href, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-w-0 flex-col items-center gap-1 rounded-[10px] py-2 text-[10px] font-medium transition-colors duration-200 ${focusRing} ${
                active ? "bg-[#E6ECE3] text-[#56705A]" : "text-[#6B675F]"
              }`}
            >
              {Icon ? (
                <Icon className="size-5" aria-hidden="true" />
              ) : (
                <Avatar user={user} className="size-5 text-[10px]" />
              )}
              <span className="max-w-full truncate">{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
