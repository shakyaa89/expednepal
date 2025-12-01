import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { loginUser } from "@/controllers/auth.controller";
import connectDB from "@/lib/db";

interface MyUser {
  id: string;
  email: string;
  fullname: string;
  role: string;
}

interface MyToken {
  id?: string;
  email?: string;
  fullname?: string;
  role?: string;
}

export const { handlers, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectDB();

        if (!credentials?.email || !credentials?.password) return null;

        try {
          const login = await loginUser(
            credentials.email as string,
            credentials.password as string
          );

          if (!login) return null;

          const { user } = login;

          return {
            id: user._id,
            email: user.email,
            fullname: user.fullname,
            role: user.role,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: any; user?: any }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.fullname = user.fullname;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.fullname = token.fullname;
        session.user.role = token.role;
      }
      return session;
    },
  },
});
