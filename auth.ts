import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

/**
 * Auth.js (NextAuth v5) — Credentials provider + JWT sessions.
 *
 * CHOICE (documented): session strategy is JWT, and NO Prisma adapter
 * is used. The adapter is only needed for OAuth providers; with a
 * Credentials provider + JWT, the user is looked up directly in the
 * database at sign-in and everything the session needs lives in the
 * signed JWT — no Account / Session / VerificationToken tables are
 * required, which keeps the Hostinger deploy (migrations + seed)
 * simpler and more reliable. If OAuth providers are added later,
 * switch to the database session strategy + @auth/prisma-adapter and
 * add the standard Auth.js tables to prisma/schema.prisma.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  // Trust the host header: the app runs behind Hostinger's proxy (and
  // on http://localhost in dev). Without this, Auth.js throws
  // UntrustedHost on every session check. NEXTAUTH_URL still pins the
  // public URL used for redirects and callbacks.
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string"
            ? credentials.email.toLowerCase().trim()
            : "";
        const password =
          typeof credentials?.password === "string" ? credentials.password : "";
        if (!email || !password) return null;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return null;

        return {
          id: String(user.id),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "student";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) ?? "";
        session.user.role = (token.role as string) ?? "student";
      }
      return session;
    },
  },
});
