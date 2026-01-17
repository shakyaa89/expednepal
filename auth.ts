import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { loginUser } from "@/controllers/auth.controller";
import connectDB from "@/lib/db";
import User from "@/models/user.model";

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
            credentials.password as string,
          );

          if (!login) return null;

          const { user } = login;

          return {
            id: user._id,
            email: user.email,
            fullname: user.fullname,
            role: user.role,
            phoneNum: user.phoneNum,
            userLocation: user.userLocation,
            hasOnboarded: user.hasOnboarded,
            preferences: user.preferences,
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
        token.phoneNum = user.phoneNum;
        token.userLocation = user.userLocation;
        token.hasOnboarded = user.hasOnboarded;
        token.preferences = user.preferences;
      }
      if (!user && token?.id) {
        await connectDB();
        const dbUser = await User.findById(token.id).select(
          "hasOnboarded preferences",
        );
        if (dbUser) {
          token.hasOnboarded = dbUser.hasOnboarded;
          token.preferences = dbUser.preferences;
        }
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.fullname = token.fullname;
        session.user.role = token.role;
        session.user.user = token.user;
        session.user.phoneNum = token.phoneNum;
        session.user.userLocation = token.userLocation;
        session.user.hasOnboarded = token.hasOnboarded;
        session.user.preferences = token.preferences;
      }
      return session;
    },
  },
});
