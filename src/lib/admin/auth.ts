import { randomBytes, createHash } from "node:crypto";
import { compare, hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { sessions, users, settings, preview } from "./store";
import { defaults, type Permissions, type Role } from "./model";

export const owner = process.env.WDLA_ADMIN_EMAIL_LOGIN?.toLowerCase();
export const token = () => randomBytes(32).toString("hex");
export const digest = (s: string) =>
  createHash("sha256").update(s).digest("hex");
export const fail = (error: string, status = 400) =>
  NextResponse.json({ error }, { status });
export const json = (body: unknown) =>
  NextResponse.json(body, {
    headers: { "Cache-Control": "private, no-store" },
  });
const name = "wdla_session";
const ttl = 8 * 3600;
const attempts = new Map<string, { count: number; until: number }>();
export async function login(req: NextRequest, email: string, password: string) {
  const now = Date.now();
  for (const [key, val] of attempts) if (val.until < now) attempts.delete(key);
  const key = req.headers.get("x-real-ip") || "local";
  const limit = attempts.get(key) ?? { count: 0, until: now + 60000 };
  attempts.set(key, limit);
  if (++limit.count > 12)
    return fail("Too many attempts. Try again in a minute.", 429);
  const admin = process.env.WDLA_ADMIN_PASSWORD;
  const member = await users.findOne({ _id: email });
  const valid =
    email === owner
      ? admin && admin.length >= 12 && digest(password) === digest(admin)
      : member?.active && (await compare(password, member.hash));
  if (!valid || !email) return fail("Invalid email or password.", 401);
  const sid = token();
  await sessions.insertOne({
    _id: digest(sid),
    email,
    expiresAt: new Date(now + ttl * 1000),
    version: member?.version,
  });
  const response = json({ ok: true });
  response.cookies.set(name, sid, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ttl,
  });
  return response;
}
export async function logout(req: NextRequest) {
  await sessions.remove({ _id: digest(req.cookies.get(name)?.value || "") });
  const res = json({ ok: true });
  res.cookies.delete(name);
  return res;
}
export async function identity(req: NextRequest) {
  const sid = req.cookies.get(name)?.value;
  if (!sid) return;
  const session = await sessions.findOne({ _id: digest(sid) });
  if (!session || new Date(session.expiresAt).getTime() <= Date.now()) return;
  const email = String(session.email);
  const member = await users.findOne({ _id: email });
  if (
    email !== owner &&
    (!member?.active || member.version !== session.version)
  )
    return;
  const role: Role = email === owner ? "Super Admin" : member?.role;
  const permissions: Permissions =
    (await settings.findOne({ _id: "permissions" }))?.value ?? defaults;
  return { email, role, access: permissions[role], preview };
}
export async function createUser(email: string, password: string, role: Role) {
  if (email === owner || (await users.findOne({ _id: email })))
    return fail("Account already exists.", 409);
  if (password.length < 12 || Buffer.byteLength(password) > 72)
    return fail("Use 12 to 72 bytes for the password.");
  await users.insertOne({
    _id: email,
    hash: await hash(password, 12),
    active: true,
    role,
    version: token(),
  });
  return json({ ok: true });
}
