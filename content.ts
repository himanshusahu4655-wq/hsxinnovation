import { Router, type IRouter } from "express";
import {
  readJson,
  writeJson,
  DEFAULT_CONTENT,
  type SiteContent,
} from "../lib/storage";
import { requireAdmin } from "../lib/auth";

const router: IRouter = Router();
const FILE = "content.json";

router.get("/content", async (_req, res) => {
  const content = await readJson<SiteContent>(FILE, DEFAULT_CONTENT);
  res.json({ ok: true, content });
});

router.put("/admin/content", requireAdmin, async (req, res) => {
  try {
    const incoming = req.body?.content as Partial<SiteContent> | undefined;
    if (!incoming || typeof incoming !== "object") {
      return res.status(400).json({ ok: false, error: "Missing content" });
    }
    const current = await readJson<SiteContent>(FILE, DEFAULT_CONTENT);
    const merged: SiteContent = { ...current, ...incoming };
    await writeJson(FILE, merged);
    return res.json({ ok: true, content: merged });
  } catch {
    return res.status(500).json({ ok: false, error: "Save failed" });
  }
});

export default router;
