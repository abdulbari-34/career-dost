"use client";

import { useState } from "react";

export default function ProfileForm({
  initial,
}: {
  initial: {
    name: string;
    bio: string;
    avatarUrl: string;
    university: string;
    fieldOfStudy: string;
    educationLevel: string;
    currentSemester: string;
  };
}) {
  const [name, setName] = useState(initial.name);
  const [bio, setBio] = useState(initial.bio);
  const [avatarUrl, setAvatarUrl] = useState(initial.avatarUrl);
  const [university, setUniversity] = useState(initial.university);
  const [fieldOfStudy, setFieldOfStudy] = useState(initial.fieldOfStudy);
  const [educationLevel, setEducationLevel] = useState(
    initial.educationLevel,
  );
  const [currentSemester, setCurrentSemester] = useState(
    initial.currentSemester,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setDone("");
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          bio,
          avatar_url: avatarUrl,
          university,
          field_of_study: fieldOfStudy,
          education_level: educationLevel || null,
          current_semester: currentSemester
            ? parseInt(currentSemester, 10)
            : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Save nahi ho saka. Dobara try karen.");
        return;
      }
      setDone("Profile save ho gaya!");
    } catch {
      setError("Network error — dobara try karen.");
    } finally {
      setSaving(false);
    }
  }

  const inputCls = "w-full border border-slate-300 rounded px-3 py-2";

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white border rounded p-6 mt-6 space-y-4"
    >
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="name">
          Name *
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          className={inputCls}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="bio">
          Bio (apne baare mein chand lines)
        </label>
        <textarea
          id="bio"
          rows={3}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={500}
          placeholder="e.g. BS CS student, MNSUAM — programming aur cricket ka shoq hai."
          className={inputCls}
        />
        <p className="text-xs text-slate-400 mt-1">
          {bio.length}/500 characters
        </p>
      </div>
      <div>
        <label
          className="block text-sm font-medium mb-1"
          htmlFor="avatar_url"
        >
          Profile picture (image URL)
        </label>
        <input
          id="avatar_url"
          type="url"
          value={avatarUrl}
          onChange={(e) => setAvatarUrl(e.target.value)}
          placeholder="https://... (apni photo ka link)"
          className={inputCls}
        />
        <p className="text-xs text-slate-400 mt-1">
          Apni photo ka link dalen (Google Photos, Imgur, ya apni website
          se). File upload abhi nahi hai — sirf URL se photo lagti hai.
        </p>
        {avatarUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt="Avatar preview"
            className="w-20 h-20 rounded-full object-cover mt-2"
          />
        )}
      </div>
      <div>
        <label
          className="block text-sm font-medium mb-1"
          htmlFor="university"
        >
          University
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
          Field of study (degree)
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
      <div className="grid grid-cols-2 gap-4">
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
            htmlFor="current_semester"
          >
            Current semester (1–8)
          </label>
          <input
            id="current_semester"
            type="number"
            min={1}
            max={8}
            value={currentSemester}
            onChange={(e) => setCurrentSemester(e.target.value)}
            className={inputCls}
          />
        </div>
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      {done && <p className="text-sm text-emerald-700">{done}</p>}
      <button
        type="submit"
        disabled={saving}
        className="w-full bg-emerald-700 text-white py-2.5 rounded font-semibold disabled:opacity-50"
      >
        {saving ? "Save ho raha hai..." : "Profile save karen"}
      </button>
    </form>
  );
}
