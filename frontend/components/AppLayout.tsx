"use client";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import ProtectedRoute from "./ProtectedRoute";
export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ProtectedRoute>
            <div className="flex min-h-screen bg-slate-100">
                <Sidebar />

                <div className="min-w-0 flex-1">
                    <Navbar />

                    <main className="min-h-[calc(100vh-4rem)] p-6 text-gray-900">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
