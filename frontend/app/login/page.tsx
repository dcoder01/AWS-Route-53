"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import toast from "react-hot-toast";

export default function LoginPage() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (login(username, password)) {
            toast.success("Login successful");
            router.push("/hosted-zones");
        } else {
            toast.error("Invalid credentials");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 text-gray-900">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
                <h1 className="mb-6 text-center text-3xl font-bold">
                    AWS Route53 Clone
                </h1>

                <input
                    className="mb-4 w-full rounded border p-3"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    className="mb-6 w-full rounded border p-3"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full rounded bg-blue-600 py-3 text-white hover:bg-blue-700"
                >
                    Login
                </button>

                <p className="mt-4 text-center text-gray-500">
                    admin / admin
                </p>
            </div>
        </div>
    );
}