// src/auth.ts or root auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { loginUser } from "@/controllers/auth.controller";
import connectDB from "@/lib/db";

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

        if (!credentials?.email || !credentials?.password) {
          return null;
        }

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
});
