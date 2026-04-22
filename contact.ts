import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import { logger } from "../lib/logger";
import { appendMessage } from "./admin";

const router: IRouter = Router();

const TO_EMAIL = "hsxinnovations@gmail.com";
const FROM_EMAIL = "hsxinnovations@gmail.com";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: FROM_EMAIL,
    pass: process.env["GMAIL_APP_PASSWORD"] ?? "",
  },
});

router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({ ok: false, error: "Missing fields" });
    }

    // Always save to admin inbox
    await appendMessage({ name: name.trim(), email: email.trim(), message: message.trim() });

    if (!process.env["GMAIL_APP_PASSWORD"]) {
      return res.json({ ok: true, saved: true, emailed: false });
    }

    await transporter.sendMail({
      from: `"Portfolio Contact" <${FROM_EMAIL}>`,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New message from ${name} via Portfolio`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family: system-ui, sans-serif; line-height: 1.6;">
          <h2 style="margin:0 0 12px;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return res.json({ ok: true });
  } catch (err) {
    logger.error({ err }, "Failed to send contact email");
    return res.status(500).json({ ok: false, error: "Failed to send" });
  }
});

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export default router;
