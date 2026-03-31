"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogoIcon,
  DashboardIcon,
  CampaignIcon,
  InboxIcon,
  ContactsIcon,
  PipelineIcon,
  TeamIcon,
  SettingsIcon,
} from "./Icons";

interface NavItem {
  label: string;
  href: string;
  icon: React.FC<{ className?: string }>;
  badge?: string;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: DashboardIcon },
  { label: "Campaigns", href: "/dashboard/campaigns", icon: CampaignIcon },
  { label: "Inbox", href: "/dashboard/inbox", icon: InboxIcon, badge: "5" },
  { label: "Contacts", href: "/dashboard/contacts", icon: ContactsIcon },
  { label: "Pipeline", href: "/dashboard/pipeline", icon: PipelineIcon },
  { label: "Team", href: "/dashboard/team", icon: TeamIcon },
  { label: "Settings", href: "/dashboard/settings", icon: SettingsIcon },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-[#0B1437] flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-6 border-b border-navy-400">
          <LogoIcon className="w-8 h-8 text-whatsapp" />
          <span className="text-lg font-bold text-white">WhatsConnect</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative group ${
                  active
                    ? "text-whatsapp bg-whatsapp/10"
                    : "text-navy-200 hover:text-white hover:bg-white/5"
                }`}
              >
                {/* Active indicator - green left border */}
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-whatsapp rounded-r-full" />
                )}

                <Icon className={`w-5 h-5 flex-shrink-0 ${active ? "text-whatsapp" : ""}`} />

                <span className="flex-1">{item.label}</span>

                {/* Badge */}
                {item.badge && (
                  <span className="bg-whatsapp text-white text-xs font-semibold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User info */}
        <div className="px-4 py-4 border-t border-navy-400">
          <div className="flex items-center gap-3">
            {/* Avatar with initials */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-whatsapp to-whatsapp-dark flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">WH</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                William H.
              </p>
              <p className="text-xs text-navy-200 truncate">Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
