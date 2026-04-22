import { Router, type IRouter } from "express";
import { promises as fs } from "fs";
import path from "path";

const router: IRouter = Router();

const COUNTER_FILE = path.join(process.cwd(), "data", ".visitor-count.json");
const BASE_OFFSET = 0;

async function readCount(): Promise<number> {
  try {
    const data = await fs.readFile(COUNTER_FILE, "utf-8");
    const parsed = JSON.parse(data);
    return typeof parsed.count === "number" ? parsed.count : 0;
  } catch {
    return 0;
  }
}

async function writeCount(count: number): Promise<void> {
  await fs.mkdir(path.dirname(COUNTER_FILE), { recursive: true });
  await fs.writeFile(COUNTER_FILE, JSON.stringify({ count }), "utf-8");
}

router.post("/api/visits", async (_req, res) => {
  try {
    const current = await readCount();
    const next = current + 1;
    await writeCount(next);
    res.json({ ok: true, count: next + BASE_OFFSET });
  } catch (err) {
    res.status(500).json({ ok: false, count: 0 });
  }
});

router.get("/api/visits", async (_req, res) => {
  const current = await readCount();
  res.json({ ok: true, count: current + BASE_OFFSET });
});

export default router;
