import { getServerSession, type NextAuthOptions } from 'next-auth';
import Keycloak from 'next-auth/providers/keycloak';

// A working day: NextAuth's own 30 days would outlast a closed account.
const SESSION_SECONDS = 8 * 60 * 60;

// NextAuth reads its own address from this name.
process.env.NEXTAUTH_URL = process.env.APP_URL;

declare module 'next-auth' {
  interface Session {
    user: { sub: string; name?: string | null; email?: string | null; roles: string[] };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    idToken?: string;
    roles?: string[];
  }
}

export const authOptions: NextAuthOptions = {
  secret: process.env.SESSION_SECRET,
  session: { maxAge: SESSION_SECONDS },
  providers: [
    Keycloak({
      issuer: process.env.KEYCLOAK_ISSUER_URL,
      clientId: process.env.KEYCLOAK_CLIENT_ID!,
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    jwt({ token, account, profile }) {
      // Only at sign-in; later calls get the token back as it was.
      if (!account) return token;
      const { realm_access } = profile as { realm_access?: { roles: string[] } };
      return { ...token, idToken: account.id_token, roles: realm_access?.roles ?? [] };
    },
    session({ session, token }) {
      // Key your own users by `sub`: names and emails change.
      return { ...session, user: { sub: token.sub!, name: token.name, email: token.email, roles: token.roles ?? [] } };
    },
  },
};

export const currentUser = async () => (await getServerSession(authOptions))?.user;
