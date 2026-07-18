"use client";

import { Bell, Search } from "lucide-react";
import { logout } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function Navbar() {
    const router = useRouter();
    const [search, setSearch] = useState("");

    const handleLogout = () => {
        logout();
        router.push("/login");
    };
    const handleSearch = (event: FormEvent) => {
        event.preventDefault();
        router.push(`/hosted-zones${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
    };
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 text-gray-800">
      <form onSubmit={handleSearch} className="flex items-center gap-3">
        <Search size={18} className="text-gray-700" />
        <input
          placeholder="Search hosted zones"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="outline-none bg-transparent text-gray-900"
        />
      </form>

      <div className="flex gap-5 items-center">
        <Bell className="text-gray-700" />
       
        <button
        onClick={handleLogout}
        className="rounded bg-red-500 px-3 py-2 text-white hover:bg-red-600"
    >
        Logout
    </button>
      </div>
    </header>
  );
}
