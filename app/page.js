"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const [email, setEmail] = useState("");
  const router = useRouter();
  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("bx_user", email);
    router.push("/builder");
  };
  return (
    <main className="flex h-screen items-center justify-center">
      <form onSubmit={handleLogin} className="p-8 bg-white shadow rounded w-80">
        <h2 className="text-xl font-bold mb-4 text-center">BuilderX Login</h2>
        <input
          type="email"
          placeholder="Enter email"
          className="border p-2 w-full rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded"
        >
          Enter Builder
        </button>
      </form>
    </main>
  );
}
