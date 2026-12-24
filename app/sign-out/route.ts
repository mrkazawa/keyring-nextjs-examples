import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

const SEE_OTHER = 303;

export async function POST(request: NextRequest) {
  const home = `${process.env.APP_URL}/`;
  const token = await getToken({ req: request, secret: process.env.SESSION_SECRET, secureCookie: true });
  const jar = await cookies();
  for (const { name } of jar.getAll()) {
    if (name.includes('next-auth.session-token')) jar.set(name, '', { path: '/', secure: true, maxAge: 0 });
  }
  if (!token?.idToken) return NextResponse.redirect(home, SEE_OTHER);
  // Signs out of Keycloak too, or the next person at this computer is let in.
  const url = new URL(`${process.env.KEYCLOAK_ISSUER_URL}/protocol/openid-connect/logout`);
  url.search = new URLSearchParams({ id_token_hint: token.idToken, post_logout_redirect_uri: home }).toString();
  return NextResponse.redirect(url, SEE_OTHER);
}
