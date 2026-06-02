"use client";

import { BellIcon, MenuIcon } from "./Icons";

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
}

export default function Header({ title, subtitle, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-4 px-4 sm:px-6"
      style={{ borderBottom: "1px solid #EAEAF4", background: "rgba(246,246,251,0.85)", backdropFilter: "blur(8px)" }}>
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
        aria-label="Open navigation"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-semibold text-gray-900 leading-none">{title}</h1>
        {subtitle && <p className="mt-0.5 text-xs text-gray-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors" aria-label="Notifications">
          <BellIcon className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white" aria-hidden />
        </button>
        <div className="h-8 w-8 rounded-full flex items-center justify-center cursor-pointer text-xs font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #7c5cfd 0%, #a88bff 100%)" }}>
          N
        </div>
      </div>
    </header>
  );
}
