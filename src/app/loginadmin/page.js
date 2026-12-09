"use client";

import { useState } from "react";
import { login } from "../actions/auth";
import { Lock } from "lucide-react";

export default function LoginAdmin() {
  const [error, setError] = useState("");

  const handleSubmit = async (formData) => {
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-6 py-12">
      <div className="glass-panel w-full max-w-md p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff2a54]/35 bg-[#ff2a54]/15 text-[#ff4d70]">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-white">
          Admin Login
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Silakan masukkan password untuk mengelola The Wariso.
        </p>

        <form action={handleSubmit} className="mt-6 space-y-4 text-left">
          <input
            type="password"
            name="password"
            placeholder="Password Rahasia"
            required
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#ff2a54]/60 focus:bg-white/10"
          />
          {error && <p className="text-sm font-medium text-red-400">{error}</p>}
          <button type="submit" className="btn-primary w-full">
            Masuk
          </button>
        </form>
      </div>
    </div>
  );
}
