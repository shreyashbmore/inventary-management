import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      role?: "ADMIN" | "EMPLOYEE" | "COLLECTOR";
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "ADMIN" | "EMPLOYEE" | "COLLECTOR";
  }
}

