import { formDirectories, isEntryDirectory } from "@/lib/admin/model";
import { processSubmission } from "@/lib/processSubmission";
import { agendaWithUpdatedCopy, isAgenda } from "@/lib/agenda";
import { hash } from "bcryptjs";
import { NextRequest } from "next/server";
import QRCode from "qrcode";
import {
  createUser,
  digest,
  fail,
  identity,
  json,
  login,
  logout,
  owner,
  token,
} from "@/lib/admin/auth";
import { settings, users, submissions } from "@/lib/admin/store";
import {
  areas,
  defaults,
  pages,
  initialFor,
  customPage,
  partnerTypes,
  reg,
  roles,
  type Area,
  type Entry,
  type Block,
} from "@/lib/admin/model";
import { summarize } from "@/lib/admin/summary";
import { isValidEmail } from "@/lib/email/config";
import { sendEmail } from "@/lib/email/mailer";

const directoryForms = new Map<string, string>(formDirectories.map(([slug, , type]) => [slug, type]));
const routes: Record<string, Area> = {
  ...Object.fromEntries(formDirectories.map(([slug]) => [slug, "submissions" as const])),
  dashboard: "dashboard",
  reports: "reports",
  registrations: "submissions",
  partnerships: "submissions",
  submissions: "submissions",
  confirmations: "submissions",
  payments: "payments",
  "tickets/generate": "payments",
  attendance: "attendance",
  "attendance/check-in": "attendance",
  users: "users",
  roles: "users",
  content: "content",
  agenda: "content",
  "agenda/publish": "content",
  "content/pages": "content",
  "content/publish": "content",
};
const getSetting = async (key: string) =>
  (await settings.findOne({ _id: key }))?.value;
const save = async (key: string, value: unknown, email: string) => {
  await settings.updateOne(
    { _id: key },
    { $set: { value, updatedBy: email, updatedAt: new Date() } },
    { upsert: true },
  );
  return json({ ok: true });
};
function validBlocks(value: Block[]) {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 35 &&
    value[0]?.id === 0 &&
    !value[0].hidden &&
    new Set(value.map((b) => b?.id)).size === value.length &&
    value.every(
      (b) =>
        b &&
        Number.isSafeInteger(b.id) &&
        b.id >= 0 &&
        Object.entries(b).every(
          ([key, v]) =>
            key === "id" ||
            (key === "hidden" && typeof v === "boolean") ||
            (["title", "description", "button", "href", "image"].includes(
              key,
            ) &&
              typeof v === "string" &&
              v.length <= 2000),
        ) &&
        (!b.href || /^\/(?!\/)[a-z0-9_/#?=&.-]*$/i.test(b.href)) &&
        (!b.image ||
          /^\/images\/[\w /-]+\.(jpg|png|jpeg|webp)$/i.test(b.image)),
    )
  );
}
async function handle(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> },
) {
  try {
    const path = (await ctx.params).path.join("/");
    const read = req.method === "GET",
      post = req.method === "POST",
      patch = req.method === "PATCH";
    if (!read) {
      const origin = req.headers.get("origin");
      if (
        !origin ||
        new URL(origin).host !== req.headers.get("host") ||
        !req.headers.get("content-type")?.includes("application/json")
      )
        return fail("Invalid origin or content type.", 403);
    }
    const body = read ? {} : await req.json().catch(() => null);
    if (!body || typeof body !== "object") return fail("Invalid body.");
    const email = String(body.email ?? "")
      .trim()
      .toLowerCase();
    const password = String(body.password ?? "");
    if (post && path === "auth/accept") {
      if (
        typeof body.invite !== "string" ||
        !isValidEmail(email) ||
        password.length < 12 ||
        Buffer.byteLength(password) > 72
      )
        return fail(
          "Enter the invited email address and a password of 12 to 72 bytes.",
        );
      const q = { _id: email, invite: digest(body.invite), active: false };
      const member = await users.findOne(q);
      if (!member || Date.now() > +new Date(member.expiresAt))
        return fail("Invitation expired or invalid.");
      const result = await users.updateOne(q, {
        $set: {
          active: true,
          hash: await hash(password, 12),
          invite: null,
          version: token(),
        },
      });
      return result.matchedCount
        ? json({ ok: true })
        : fail("Invitation already used.");
    }
    if (post && path === "auth/login")
      return login(req, email, password).catch(() =>
        fail("Login service unavailable.", 503),
      );
    if (post && path === "auth/logout") return await logout(req);
    const me = await identity(req);
    if (!me) return fail("Please sign in.", 401);
    if (read && path === "auth/me") return json(me);
    const edit = /^submissions\/[a-f0-9]{24}$/.test(path);
    const area = edit
      ? "submissions"
      : path === "confirmations" && body.ticket
        ? "payments"
        : routes[path];
    if (!area) return fail("Unknown endpoint.", 404);
    if (
      !(me.access[area] >= (read ? 1 : 2)) ||
      (area === "users" && me.role !== "Super Admin")
    )
      return fail("Access denied.", 403);
    if (post && isEntryDirectory(path)) {
      return processSubmission(req, body, { email: me.email, directory: path });
    }
    if (path === "users") {
      if (read)
        return json([
          { email: owner, role: "Super Admin", active: true },
          ...(await users.list()).map((u) => ({
            email: u._id,
            role: u.role,
            active: u.active,
            pending: !!u.invite,
            invitedAt: u.invitedAt,
          })),
        ]);
      if (
        !isValidEmail(email) ||
        !roles.includes(body.role) ||
        email === owner ||
        email === me.email
      )
        return fail("Check email and role. You cannot modify this account.");
      if (post && body.invite === true) {
        const existing = await users.findOne({ _id: email });
        if (existing && !existing.invite)
          return fail("Account already exists.", 409);
        const code = token();
        const details = {
          invite: digest(code),
          invitedAt: new Date(),
          expiresAt: new Date(Date.now() + 48 * 3600000),
          role: body.role,
          active: false,
        };
        if (existing) {
          const result = await users.updateOne(
            { _id: email, invite: existing.invite },
            { $set: details },
          );
          if (!result.matchedCount) return fail("Invitation changed.", 409);
        } else await users.insertOne({ _id: email, ...details });
        return json({ code });
      }
      if (patch && body.revoke === true) {
        const user = await users.findOne({ _id: email });
        if (user?.invite)
          await users.remove({ _id: email, invite: user.invite });
        return json({ ok: true });
      }
      if (post) return await createUser(email, password, body.role);
      if (patch && typeof body.active === "boolean") {
        const result = await users.updateOne(
          { _id: email, invite: null },
          { $set: { active: body.active, role: body.role, version: token() } },
        );
        return result.matchedCount
          ? json({ ok: true })
          : fail("Member not found.", 404);
      }
    }
    if (path === "roles") {
      if (read) return json((await getSetting("permissions")) ?? defaults);
      if (patch) {
        const value = structuredClone(defaults);
        for (const role of roles.slice(1))
          for (const key of areas) {
            if (key === "users") continue;
            const level = body.value?.[role]?.[key];
            if (![0, 1, 2].includes(level))
              return fail("Invalid access level.");
            value[role][key] = level;
          }
        return await save("permissions", value, me.email);
      }
    }
    const page = req.nextUrl.searchParams.get("page") || "home";
    if (req.method === "DELETE") {
      if (path !== "content/pages") return fail("Method unavailable.", 405);
      if (!customPage(page))
        return fail("Only custom pages can be deleted.", 403);
      const deleted = await settings.removeIds([
        "draft:" + page,
        "published:" + page,
      ]);
      return deleted ? json({ ok: true }) : fail("Page not found.", 404);
    }
    if (path === "content/pages" && read) {
      const all = await settings.list();
      const keys = new Set([
        ...Object.keys(pages),
        ...all
          .map((r) => r._id.split(":")[1])
          .filter((k) => k && customPage(k)),
      ]);
      return json(
        [...keys].map((page) => {
          const suffix = page === "home" ? "" : ":" + page;
          const draft = all.find((r) => r._id === "draft" + suffix),
            published = all.find((r) => r._id === "published" + suffix);
          return {
            page,
            draft:
              !!draft &&
              JSON.stringify(draft.value) !== JSON.stringify(published?.value),
            updated: draft?.updatedAt ?? published?.updatedAt,
          };
        }),
      );
    }
    if (path === "content/pages" && post)
      return fail("New page creation is paused.", 403);
    if (path === "agenda" && read) {
      const record = await settings.findOne({ _id: "agenda" });
      return json(agendaWithUpdatedCopy(record?.draft ?? record?.published));
    }
    if ((path === "agenda" && patch) || (path === "agenda/publish" && post)) {
      if (!isAgenda(body.value))
        return fail(
          "Check all agenda fields. Required fields cannot be empty.",
        );
      const now = new Date();
      await settings.updateOne(
        { _id: "agenda" },
        {
          $set: {
            draft: body.value,
            updatedAt: now,
            updatedBy: me.email,
            ...(post
              ? {
                  published: body.value,
                  publishedAt: now,
                  publishedBy: me.email,
                }
              : {}),
          },
        },
        { upsert: true },
      );
      return json({ ok: true });
    }
    if (!Object.hasOwn(pages, page) && !customPage(page))
      return fail("Unknown page.");
    const suffix = page === "home" ? "" : ":" + page;
    if (customPage(page) && !(await getSetting("draft" + suffix)))
      return fail("Page no longer exists.", 404);
    if (path === "content" && read)
      return json(
        (await getSetting("draft" + suffix)) ??
          (await getSetting("published" + suffix)) ??
          initialFor(page),
      );
    if ((path === "content" && patch) || (path === "content/publish" && post)) {
      if (!validBlocks(body.value))
        return fail(
          "Use internal links and an image from /images. Keep the hero first.",
        );
      await save("draft" + suffix, body.value, me.email);
      if (post) return await save("published" + suffix, body.value, me.email);
      return json({ ok: true });
    }
    if (path === "dashboard" && patch) {
      if (
        !Array.isArray(body.targets) ||
        body.targets.length !== 4 ||
        !body.targets.every((n: number) => Number.isSafeInteger(n) && n >= 0)
      )
        return fail("Enter four non-negative targets.");
      return await save("targets", body.targets, me.email);
    }
    if (read && ["dashboard", "reports"].includes(path))
      return json(
        summarize(
          (await submissions.list()) as Entry[],
          (await getSetting("targets")) ?? [0, 0, 0, 0],
        ),
      );
    if (
      read &&
      !edit &&
      [
        ...directoryForms.keys(),
        "registrations",
        "partnerships",
        "submissions",
        "payments",
        "attendance",
      ].includes(path)
    ) {
      const rows = (await submissions.list(
        ["registrations", "payments", "attendance"].includes(path)
          ? { formType: reg }
          : directoryForms.has(path) ? { formType: directoryForms.get(path) } : {},
      )) as Entry[];
      return json(
        rows
          .filter(
            (r) => path !== "partnerships" || partnerTypes.includes(r.formType),
          )
          .map((r) => {
            const base = {
              _id: r._id,
              senderEmail: r.senderEmail,
              senderName: r.senderName,
              status: r.status,
              createdAt: r.createdAt,
              formType: r.formType,
            };
            if (path === "payments")
              return {
                ...base,
                paidAt: r.paidAt,
                reference: r.reference,
                amount: r.amount,
                issued: !!r.ticket,
              };
            if (path === "attendance")
              return { ...base, checkedAt: r.checkedAt };
            const copy = { ...r };
            delete copy.ticket;
            delete copy.reference;
            delete copy.amount;
            return copy;
          }),
      );
    }
    if (post && path === "attendance/check-in") {
      if (typeof body.ticket !== "string" || !/^\w{64}$/.test(body.ticket))
        return fail("Invalid ticket.");
      const q = {
        ticket: digest(body.ticket),
        formType: reg,
        status: "confirmed",
        checkedAt: null,
      };
      const result = await submissions.updateOne(q, {
        $set: { checkedAt: new Date(), checkedBy: me.email },
      });
      return result.matchedCount
        ? json({ ok: true })
        : fail("Invalid, inactive or already used ticket.", 409);
    }
    const id = edit ? path.split("/")[1] : body.id;
    if (typeof id !== "string" || !/^[a-f0-9]{24}$/.test(id))
      return fail("Submission ID required.");
    const row = await submissions.findOne({ _id: id });
    if (!row) return fail("Submission not found.", 404);
    const update = async (data: Record<string, unknown>, guard = {}) => {
      const result = await submissions.updateOne(
        { _id: id, ...guard },
        { $set: { ...data, updatedBy: me.email, updatedAt: new Date() } },
      );
      return result.matchedCount
        ? json({ ok: true })
        : fail("Record changed. Refresh and try again.", 409);
    };
    if (edit && patch) {
      if (
        ![
          "new",
          "reviewing",
          "approved",
          "confirmed",
          "withdrawn",
          "closed",
        ].includes(body.status)
      )
        return fail("Invalid status.");
      return await update({
        status: body.status,
        notes: String(body.notes ?? "").slice(0, 3000),
        confirmedAt:
          body.status === "confirmed" ? (row.confirmedAt ?? new Date()) : null,
      });
    }
    if (row.formType !== reg) return fail("Registration required.");
    if (patch && path === "payments") {
      const reference = String(body.reference ?? "").trim();
      if (
        !reference ||
        reference.length > 120 ||
        typeof body.amount !== "string" ||
        !/^([A-Z]{3}) [0-9]{1,9}(\.\d{1,2})?$/.test(body.amount) ||
        Number(body.amount.split(" ")[1]) <= 0
      )
        return fail("Enter a reference and amount such as KES 2500.");
      if (await submissions.findOne({ reference }))
        return fail("Reference already recorded.", 409);
      return await update(
        {
          paidAt: new Date(),
          verifiedBy: me.email,
          reference,
          amount: body.amount,
        },
        { paidAt: null },
      );
    }
    if (post && path === "tickets/generate") {
      if (!row.paidAt || row.status !== "confirmed" || row.checkedAt)
        return fail(
          "Only paid, confirmed, unchecked registrations can receive a ticket.",
          409,
        );
      const ticket = token();
      const png = await QRCode.toDataURL(ticket, { width: 360 });
      const result = await update(
        { ticket: digest(ticket), issuedAt: new Date() },
        { ticket: row.ticket ?? null, checkedAt: null, status: "confirmed" },
      );
      if (!result.ok) return result;
      return json({ ticket, png });
    }
    if (post && path === "confirmations") {
      if (row.status !== "confirmed")
        return fail("Confirm this registration first.");
      const code = body.ticket;
      if (code && (!row.paidAt || digest(String(code)) !== row.ticket))
        return fail("Invalid ticket.");
      const text =
        "Your registration for Workforce Deal Lab Africa is confirmed.";
      let status = "failed";
      try {
        const sent = await sendEmail({
          to: row.senderEmail,
          subject: "WDLA registration confirmed",
          text,
          html:
            "<p>" +
            text +
            "</p>" +
            (code ? '<img src="cid:ticket" alt="Entry ticket">' : ""),
          ticket: code ? await QRCode.toBuffer(String(code)) : undefined,
        });
        status = sent.delivered ? "accepted" : "preview";
      } catch {}
      await update({ confirmation: status, confirmationAt: new Date() });
      return json({ status });
    }
    return fail("Method unavailable.", 405);
  } catch (error) {
    console.error(
      "Admin request failed",
      error instanceof Error ? error.name : "Unknown",
    );
    return fail("Service unavailable. Check the database connection.", 503);
  }
}
export { handle as GET, handle as PATCH, handle as POST, handle as DELETE };
