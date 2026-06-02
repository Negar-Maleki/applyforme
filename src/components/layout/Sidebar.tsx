"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboardIcon,
  FileTextIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  SparklesIcon,
} from "./Icons";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard",    href: "/dashboard",              icon: LayoutDashboardIcon },
  { label: "My CVs",       href: "/dashboard/cvs",          icon: FileTextIcon },
  { label: "Analyse Job",  href: "/dashboard/jobs",         icon: SearchIcon },
  { label: "Applications", href: "/dashboard/applications", icon: SendIcon },
  { label: "Settings",     href: "/dashboard/settings",     icon: SettingsIcon },
];

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col" style={{ background: "#0B0B1E", borderRight: "1px solid #1E1E38" }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid #1E1E38" }}>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "linear-gradient(135deg, #7c5cfd 0%, #a88bff 100%)" }}>
          <SparklesIcon className="h-4 w-4 text-white" />
        </div>
        {/* Brand name — Space Grotesk, split-weight style */}
        <span className="font-brand text-[16px] font-bold tracking-tight text-white">
          Apply<span style={{ color: "#8B6DFF", fontWeight: 500 }}>ForMe</span>
        </span>

        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto p-1 rounded-md lg:hidden"
            style={{ color: "#A0A0C0" }}
            aria-label="Close sidebar"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5" aria-label="Main navigation">
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#4A4A70" }}>
          Menu
        </p>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? "page" : undefined}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-100"
              style={{
                background: isActive ? "#1E1E4A" : "transparent",
                color: isActive ? "#fff" : "#A0A0C0",
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = "#16163A"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={e => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#A0A0C0"; } }}
            >
              <span style={{ color: isActive ? "#8B6DFF" : "inherit", display: "contents" }}>
                <Icon className="h-[18px] w-[18px] shrink-0" />
              </span>
              <span className="flex-1">{item.label}</span>
              {item.badge !== undefined && (
                <span className="ml-auto inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-semibold"
                  style={{ background: "#2A2A60", color: "#8B6DFF" }}>
                  {item.badge}
                </span>
              )}
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: "#8B6DFF" }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / User */}
      <div className="px-3 py-4" style={{ borderTop: "1px solid #1E1E38" }}>
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 cursor-pointer transition-colors"
          style={{ color: "#A0A0C0" }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#16163A"}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
          <div className="h-8 w-8 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #7c5cfd 0%, #a88bff 100%)" }}>
            N
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Negar</p>
            <p className="text-xs truncate" style={{ color: "#4A4A70" }}>Free plan</p>
          </div>
          <svg className="h-4 w-4 shrink-0" style={{ color: "#4A4A70" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </aside>
  );
}
