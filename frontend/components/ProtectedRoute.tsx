"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";

export default function ProtectedRoute({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [checked, setChecked] = useState(false);
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {
        const allowed = isAuthenticated();
        setAuthenticated(allowed);
        setChecked(true);
        if (!allowed) {
            router.replace("/login");
        }
    }, [router]);

    if (!checked || !authenticated) {
        return null;
    }

    return <>{children}</>;
}
