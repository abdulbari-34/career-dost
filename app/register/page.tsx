"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [university, setUniversity] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [currentSemester, setCurrentSemester] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    if (password !== passwordConfirmation) {
      setError("Passwords match nahi karte.");
      setSubmitting(false);
      return;
    }
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          password_confirmation: passwordConfirmation,
          education_level: educationLevel || null,
          university: university.trim() || null,
          field_of_study: fieldOfStudy.trim() || null,
          current_semester: currentSemester.trim()
            ? parseInt(currentSemester, 10)
            : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Account nahi ban saka. Dobara try karen.");
        setSubmitting(false);
        return;
      }
      // Log the new student in straight away.
      const login = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      setSubmitting(false);
      if (login?.error) {
        router.push("/login");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error — dobara try karen.");
      setSubmitting(false);
    }
  }

  const inputCls = "w-full border border-slate-300 rounded px-3 py-2";

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-2">Create free account</h1>
      <p className="text-sm text-slate-500 mb-6">
        Profile fields optional hain — baad mein bhi complete kar sakte hain.
        Ye fields counselling aur guidance ko personalise karte hain.
      </p>
      <form
        onSubmit={onSubmit}
        className="bg-white border rounded p-6 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
          />
        </div>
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
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="password_confirmation"
          >
            Confirm password
          </label>
          <input
            id="password_confirmation"
            type="password"
            required
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="education_level"
          >
            Education level
          </label>
          <select
            id="education_level"
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value)}
            className={inputCls}
          >
            <option value="">— Select —</option>
            <option value="matric">Matric</option>
            <option value="inter">Intermediate</option>
            <option value="undergraduate">Undergraduate</option>
            <option value="postgraduate">Postgraduate</option>
          </select>
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="university"
          >
            University (optional)
          </label>
          <input
            id="university"
            type="text"
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            placeholder="e.g. MNSUAM"
            className={inputCls}
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="field_of_study"
          >
            Field of study (optional)
          </label>
          <input
            id="field_of_study"
            type="text"
            value={fieldOfStudy}
            onChange={(e) => setFieldOfStudy(e.target.value)}
            placeholder="e.g. BS Computer Science"
            className={inputCls}
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="current_semester"
          >
            Current semester (optional)
          </label>
          <input
            id="current_semester"
            type="number"
            value={currentSemester}
            onChange={(e) => setCurrentSemester(e.target.value)}
            min={1}
            max={8}
            className={inputCls}
          />
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-emerald-700 text-white py-2.5 rounded font-semibold disabled:opacity-50"
        >
          {submitting ? "Account ban raha hai..." : "Create account"}
        </button>
        <p className="text-sm text-center">
          Pehle se account hai?{" "}
          <Link href="/login" className="text-emerald-700 underline">
            Login karen
          </Link>
        </p>
      </form>
    </div>
  );
}
