
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  HelpCircle,
  LogOut,
  CreditCard,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    link: "/dashboard",
  },
  {
    name: "Transactions",
    icon: ArrowLeftRight,
    link: "/transactions",
  },
  {
    name: "My Cards",
    icon: CreditCard,
    link: "/cards",
  },
  {
    name: "Payments",
    icon: Wallet,
    link: "/payments",
  },
  {
    name: "Analytics",
    icon: ChartNoAxesCombined,
    link: "/analytics",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen overflow-y-auto bg-[#111827] text-white p-6 flex flex-col">

      <div className="text-2xl font-bold mb-12">
        Ajahz<span className="text-blue-500">Bank</span>
      </div>

      <nav className="flex-1 space-y-3">
        <p className="text-gray-500 text-xs uppercase mb-5">
          Main Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.link;

          return (
            <Link
              key={item.name}
              href={item.link}
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-gray-700"
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-4 border-t border-gray-700 pt-6">

        <Link
          href="/settings"
          className={`flex items-center gap-3 ${
            pathname === "/settings"
              ? "text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Settings size={20} />
          Settings
        </Link>

        <button className="flex items-center gap-3 text-gray-400 hover:text-white">
          <HelpCircle size={20} />
          Help Center
        </button>

        <button className="flex items-center gap-3 text-red-400">
          <LogOut size={20} />
          Logout
        </button>

      </div>
    </aside>
  );
}
