import Link from "next/link";

/** Deterministic soft background colour from a name. */
function colourFor(name: string): string {
  const colours = [
    "bg-emerald-600",
    "bg-sky-600",
    "bg-violet-600",
    "bg-amber-600",
    "bg-rose-600",
    "bg-teal-600",
  ];
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return colours[hash % colours.length];
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Profile avatar — photo URL when the student set one, otherwise
 * coloured initials (v2: no file-upload storage exists, so the avatar
 * is an optional image URL on the profile).
 */
export default function Avatar({
  name,
  avatarUrl,
  size = "md",
  userId,
}: {
  name: string | null;
  avatarUrl?: string | null;
  size?: "sm" | "md" | "lg";
  userId?: number;
}) {
  const displayName = name ?? "Student";
  const sizeCls =
    size === "sm"
      ? "w-7 h-7 text-xs"
      : size === "lg"
        ? "w-20 h-20 text-2xl"
        : "w-10 h-10 text-sm";
  const inner = avatarUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={avatarUrl}
      alt={displayName}
      className={`${sizeCls} rounded-full object-cover`}
    />
  ) : (
    <span
      className={`${sizeCls} rounded-full ${colourFor(displayName)} text-white font-bold flex items-center justify-center shrink-0`}
    >
      {initialsOf(displayName)}
    </span>
  );

  if (userId) {
    return (
      <Link href={`/profile/${userId}`} title={`${displayName} ki profile`}>
        {inner}
      </Link>
    );
  }
  return inner;
}
