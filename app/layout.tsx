import type { Metadata } from "next";
import Link from "next/link";
import { auth, signOut } from "@/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "Career Dost",
  description:
    "Career Dost — Pakistan ke students ke liye career counselling, degree guidance, Roman-Urdu coding help, communities aur final-year project showcase.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 min-h-screen flex flex-col">
        <header className="bg-emerald-700 text-white shadow">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4">
            <Link href="/" className="text-xl font-bold tracking-tight">
              🎓 Career Dost
            </Link>
            <nav className="flex flex-wrap gap-4 text-sm font-medium ml-auto">
              <Link className="hover:underline" href="/degrees">
                Degrees
              </Link>
              <Link className="hover:underline" href="/universities">
                Universities
              </Link>
              <Link className="hover:underline" href="/counselling">
                Career Counselling
              </Link>
              <Link className="hover:underline" href="/coding-help">
                Coding Help
              </Link>
              <Link className="hover:underline" href="/learn">
                Learn
              </Link>
              <Link className="hover:underline" href="/communities">
                Communities
              </Link>
              <Link className="hover:underline" href="/fyp">
                FYP Showcase
              </Link>
              {session?.user ? (
                <>
                  <Link
                    href="/profile"
                    className="text-emerald-100 hover:underline"
                  >
                    {session.user.name}
                  </Link>
                  <form
                    action={async () => {
                      "use server";
                      await signOut({ redirectTo: "/" });
                    }}
                    className="inline"
                  >
                    <button type="submit" className="hover:underline">
                      Logout
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link className="hover:underline" href="/login">
                    Login
                  </Link>
                  <Link
                    className="bg-white text-emerald-700 px-3 py-1 rounded font-semibold"
                    href="/register"
                  >
                    Join free
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-slate-800 text-slate-300 mt-12">
          <div className="max-w-6xl mx-auto px-4 py-6 text-sm flex flex-wrap gap-6 justify-between">
            <p>© {new Date().getFullYear()} Career Dost — Made for Pakistani students. 🇵🇰</p>
            <p>
              Degree data: MNSUAM Prospectus 2025-26 · Salary / scholarship
              figures are published only after verification.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
