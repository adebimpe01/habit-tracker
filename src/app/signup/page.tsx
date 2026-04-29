"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addUser, setSession } from "@/lib/storage";

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-center mb-4">
          Signup
        </h1>

        <input
          className="w-full p-3 mb-3 border rounded-lg"
          placeholder="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-3 mb-3 border rounded-lg"
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-black text-white p-3 rounded-lg"
          onClick={() => {
            addUser({ email, password });
            setSession(email);
            router.push("/dashboard");
          }}
        >
          Create account
        </button>
      </div>
    </div>
  );
}