"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addUser, findUserByEmail, setSession } from "@/lib/storage";

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    try {
      addUser({ email, password });
      setSession(email);
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h1>Signup</h1>

      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="password" onChange={(e) => setPassword(e.target.value)} />

      <button onClick={handleSignup}>Create account</button>
    </div>
  );
}