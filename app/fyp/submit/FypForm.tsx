"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FypForm({
  defaultUniversity,
  universities,
  departments,
}: {
  defaultUniversity: string;
  universities: string[];
  departments: string[];
}) {
  const router = useRouter();
  const [university, setUniversity] = useState(defaultUniversity);
  const [universityOther, setUniversityOther] = useState("");
  const [department, setDepartment] = useState("");
  const [departmentOther, setDepartmentOther] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const finalUniversity =
      university === "__other__" ? universityOther.trim() : university.trim();
    const finalDepartment =
      department === "__other__" ? departmentOther.trim() : department.trim();
    if (!finalUniversity || !finalDepartment) {
      setError("University aur department dono zaroori hain.");
      setSubmitting(false);
      return;
    }
    try {
      const res = await fetch("/api/fyp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          university: finalUniversity,
          department: finalDepartment,
          title,
          description,
          demo_url: demoUrl.trim() || null,
          repo_url: repoUrl.trim() || null,
          year: year.trim() ? parseInt(year, 10) : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Submit nahi ho saka. Dobara try karen.");
        return;
      }
      setDone(true);
      setTimeout(() => router.push("/fyp"), 1500);
    } catch {
      setError("Network error — dobara try karen.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded p-6 mt-6">
        <p className="font-semibold">Shukriya! Aapka project review ke liye submit ho gaya hai.</p>
        <p className="text-sm mt-1">
          Approve hote hi showcase mein nazar ayega. Aapko showcase par le
          ja rahe hain...
        </p>
      </div>
    );
  }

  const inputCls = "w-full border border-slate-300 rounded px-3 py-2";

  return (
    <form onSubmit={onSubmit} className="bg-white border rounded p-6 mt-6 space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="university">
          University *
        </label>
        {universities.length > 0 ? (
          <>
            <select
              id="university"
              required
              value={
                university === "__other__"
                  ? "__other__"
                  : universities.includes(university)
                    ? university
                    : university
                      ? "__other__"
                      : ""
              }
              onChange={(e) => setUniversity(e.target.value)}
              className={inputCls}
            >
              <option value="">— University select karen —</option>
              {universities.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
              <option value="__other__">Other (neeche likhen)</option>
            </select>
            {(university === "__other__" ||
              (university !== "" && !universities.includes(university))) && (
              <input
                type="text"
                value={
                  university === "__other__" ? universityOther : university
                }
                onChange={(e) => {
                  if (university === "__other__") {
                    setUniversityOther(e.target.value);
                  } else {
                    setUniversity(e.target.value);
                  }
                }}
                placeholder="University ka naam likhen"
                className={`${inputCls} mt-2`}
              />
            )}
          </>
        ) : (
          <input
            id="university"
            type="text"
            required
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            placeholder="e.g. MNSUAM"
            className={inputCls}
          />
        )}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="department">
          Department *
        </label>
        {departments.length > 0 ? (
          <>
            <select
              id="department"
              required
              value={
                department === "__other__"
                  ? "__other__"
                  : departments.includes(department)
                    ? department
                    : department
                      ? "__other__"
                      : ""
              }
              onChange={(e) => setDepartment(e.target.value)}
              className={inputCls}
            >
              <option value="">— Department select karen —</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
              <option value="__other__">Other (neeche likhen)</option>
            </select>
            {(department === "__other__" ||
              (department !== "" && !departments.includes(department))) && (
              <input
                type="text"
                value={
                  department === "__other__" ? departmentOther : department
                }
                onChange={(e) => {
                  if (department === "__other__") {
                    setDepartmentOther(e.target.value);
                  } else {
                    setDepartment(e.target.value);
                  }
                }}
                placeholder="Department ka naam likhen"
                className={`${inputCls} mt-2`}
              />
            )}
          </>
        ) : (
          <input
            id="department"
            type="text"
            required
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="e.g. Institute of Computing"
            className={inputCls}
          />
        )}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="title">
          Project title *
        </label>
        <input
          id="title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputCls}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="description">
          Description *
        </label>
        <textarea
          id="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Project kya karta hai? Kis problem ko solve karta hai? Kaunsi technologies use hui hain?"
          className={inputCls}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="demo_url">
          Live demo URL (optional)
        </label>
        <input
          id="demo_url"
          type="url"
          value={demoUrl}
          onChange={(e) => setDemoUrl(e.target.value)}
          placeholder="https://..."
          className={inputCls}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="repo_url">
          Code repository URL (optional)
        </label>
        <input
          id="repo_url"
          type="url"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          placeholder="https://github.com/..."
          className={inputCls}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="year">
          Completion year (optional)
        </label>
        <input
          id="year"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          min={2000}
          max={2100}
          className={inputCls}
        />
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-emerald-700 text-white py-2.5 rounded font-semibold disabled:opacity-50"
      >
        {submitting ? "Submit ho raha hai..." : "Submit for review"}
      </button>
      <p className="text-xs text-slate-400 text-center">
        Submissions are moderated — spam ya ghair-mutaliqa projects approve
        nahi honge.
      </p>
    </form>
  );
}
