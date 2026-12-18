import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import type { NextAuthConfig } from "next-auth";

export default {
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_Id,
      clientSecret: process.env.AUTH_GITHUB_SECERT,
    }),
    Google({
      clientId: process.env.AUTH_GOOGLE_Id,
      clientSecret: process.env.AUTH_GOOGLE_SECERT,
    }),
  ],
} satisfies NextAuthConfig;
