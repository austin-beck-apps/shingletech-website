import { SignJWT, jwtVerify } from "jose";

/**
 * Session token signing/verification. Kept free of database and Next.js
 * server imports so the proxy can use it for a cheap first-pass check.
 */
export const SESSION_COOKIE = "st_admin_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export interface SessionClaims {
  uid: number;
  ver: number;
}

function secretKey(): Uint8Array {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be set to a random string of at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(claims: SessionClaims): Promise<string> {
  return new SignJWT({ ver: claims.ver })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(claims.uid))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(secretKey());
}

export async function verifySession(token: string | undefined): Promise<SessionClaims | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    const uid = Number(payload.sub);
    const ver = Number(payload.ver);
    if (!Number.isInteger(uid) || !Number.isInteger(ver)) return null;
    return { uid, ver };
  } catch {
    return null;
  }
}
