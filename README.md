# Sign in with Keycloak in Next.js

| File | |
|---|---|
| `auth.ts` | copy it as it is |
| `app/api/auth/[...nextauth]/route.ts` | copy it as it is |
| `app/sign-in-button.tsx` | copy it as it is |
| `app/sign-out/route.ts` | copy it as it is |
| `app/page.tsx` | has parts to add to yours |
| `app/me/page.tsx` | copy it as it is |

## On Shipyard

1. Press **Use this template** on GitHub: it makes a repository of your own.
2. On Shipyard, make a project from it with the framework **Next.js**. It works once it has its settings, in step 5.
3. Give your teacher the callback address `https://<the project's address>/api/auth/callback/keycloak`. They add the app in keyring.
4. Once it is approved, they press **Show the secret** and **Copy all as .env**, and send you what they copied.
5. Paste it into the project's **Variables** and save. `APP_URL` is Shipyard's to set.
6. Deploy again.

## Anywhere else

1. Put an HTTPS proxy in front that sends `X-Forwarded-Proto` to port 3000.
2. A teacher adds the app in keyring, with the callback address `https://<its address>/api/auth/callback/keycloak`.
3. Install:

```bash
npm ci
```

4. Save what **Copy all as .env** gives as `.env`, and start it:

```bash
npm run build && npm start
```

---

Made from keyring's own repository, which tests it: a change made here is overwritten, one in your copy is yours.
