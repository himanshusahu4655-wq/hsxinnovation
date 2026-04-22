import { Router, type IRouter } from "express";
import crypto from "crypto";
import {
  getAdminPassword,
  issueToken,
  requireAdmin,
} from "../lib/auth";
import { readJson, writeJson, type Message } from "../lib/storage";

const router: IRouter = Router();
const MSG_FILE = "messages.json";

router.post("/admin/login", (req, res) => {
  const { password } = req.body ?? {};
  if (typeof password !== "string" || password !== getAdminPassword()) {
    return res.status(401).json({ ok: false, error: "Wrong password" });
  }
  const token = issueToken();
  return res.json({ ok: true, token });
});

router.get("/admin/messages", requireAdmin, async (_req, res) => {
  const messages = await readJson<Message[]>(MSG_FILE, []);
  res.json({ ok: true, messages: messages.slice().reverse() });
});

router.patch("/admin/messages/:id", requireAdmin, async (req, res) => {
  const id = req.params.id;
  const messages = await readJson<Message[]>(MSG_FILE, []);
  const idx = messages.findIndex((m) => m.id === id);
  if (idx === -1) return res.status(404).json({ ok: false });
  messages[idx]!.read = !!req.body?.read;
  await writeJson(MSG_FILE, messages);
  res.json({ ok: true, message: messages[idx] });
});

router.delete("/admin/messages/:id", requireAdmin, async (req, res) => {
  const id = req.params.id;
  const messages = await readJson<Message[]>(MSG_FILE, []);
  const filtered = messages.filter((m) => m.id !== id);
  await writeJson(MSG_FILE, filtered);
  res.json({ ok: true });
});

export async function appendMessage(input: {
  name: string;
  email: string;
  message: string;
}): Promise<Message> {
  const messages = await readJson<Message[]>(MSG_FILE, []);
  const newMsg: Message = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    message: input.message,
    receivedAt: new Date().toISOString(),
    read: false,
  };
  messages.push(newMsg);
  await writeJson(MSG_FILE, messages);
  return newMsg;
}

export default router;
