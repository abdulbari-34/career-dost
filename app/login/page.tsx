"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setSubmitting(false);
    if (res?.error) {
      setError(
        "Ye credentials hamare record se match nahi karte. (These credentials do not match our records.)",
      );
      return;
    }
    void remember; // "Remember me" is handled by the JWT session lifetime.
    router.push("/");
    router.refresh();
  }

  const inputCls = "w-full border border-slate-300 rounded px-3 py-2";

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Login</h1>
      <form
        onSubmit={onSubmit}
        className="bg-white border rounded p-6 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="password"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputCls}
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />{" "}
          Remember me
        </label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-emerald-700 text-white py-2.5 rounded font-semibold disabled:opacity-50"
        >
          {submitting ? "Login ho raha hai..." : "Login"}
        </button>
        <p className="text-sm text-center">
          Account nahi hai?{" "}
          <Link href="/register" className="text-emerald-700 underline">
            Register karen
          </Link>
        </p>
      </form>
    </div>
  );
}
