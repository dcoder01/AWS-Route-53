"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Globe,
  Shield,
  Activity,
  Network,
  Folder,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    name: "Hosted Zones",
    href: "/hosted-zones",
    icon: Globe,
  },
  {
    name: "Traffic Policies",
    href: "/traffic-policies",
    icon: Network,
  },
  {
    name: "Health Checks",
    href: "/health-checks",
    icon: Activity,
  },
  {
    name: "Resolver",
    href: "/resolver",
    icon: Shield,
  },
  {
    name: "Profiles",
    href: "/profiles",
    icon: Folder,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 h-screen w-64 shrink-0 bg-gray-900 text-white">
      <div className="p-6 text-xl font-bold border-b border-gray-700">
        Route53
      </div>

      <nav className="mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-3 hover:bg-gray-800 transition ${
                pathname === item.href ? "bg-gray-800" : ""
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
