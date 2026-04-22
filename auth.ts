import crypto from "crypto";
import type { Request, Response, NextFunction } from "express";

const SECRET =
  process.env["ADMIN_TOKEN_SECRET"] ??
  crypto.randomBytes(32).toString("hex");

export function getAdminPassword(): string {
  return process.env["ADMIN_PASSWORD"] ?? "himanshu2026";
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", SECRET).update(payload).digest("hex");
}

export function issueToken(): string {
  const issued = Date.now().toString();
  const sig = sign(issued);
  return Buffer.from(`${issued}.${sig}`, "utf-8").toString("base64url");
}

export function verifyToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const [issuedStr, sig] = decoded.split(".");
    if (!issuedStr || !sig) return false;
    const expected = sign(issuedStr);
    if (sig !== expected) return false;
    // 30-day expiry
    const issued = Number(issuedStr);
    if (!Number.isFinite(issued)) return false;
    const ageDays = (Date.now() - issued) / 86_400_000;
    return ageDays >= 0 && ageDays < 30;
  } catch {
    return false;
  }
}

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token || !verifyToken(token)) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }
  return next();
}
