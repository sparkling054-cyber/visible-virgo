import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();
  const error = () => redirect("/activity/?error=1");

  // Honeypot field: quietly accept automated submissions without sending mail.
  if (String(form.get("website") || "").trim()) {
    return redirect("/activity/?submitted=1");
  }

  const category = String(form.get("category") || "").trim();
  const title = String(form.get("title") || "").trim();
  const message = String(form.get("message") || "").trim();
  const reference = String(form.get("reference") || "").trim();
  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();

  if (!category || !title || !message) return error();
  if (title.length > 100 || message.length > 3000 || name.length > 50 || reference.length > 500 || email.length > 254) return error();

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return error();

  if (reference) {
    try {
      const url = new URL(reference);
      if (url.protocol !== "http:" && url.protocol !== "https:") return error();
    } catch {
      return error();
    }
  }

  try {
    const result = await resend.emails.send({
      from: "錦乃 企画アイデア受付 <contact@nishikinolab.net>",
      to: "contact@nishikinolab.net",
      ...(email ? { replyTo: email } : {}),
      subject: `【企画アイデア】${title}`,
      text: `企画アイデアが届きました。

【種類】
${category}

【タイトル】
${title}

【内容】
${message}

【参考URL】
${reference || "なし"}

【お名前】
${name || "匿名"}

【返信先メールアドレス】
${email || "なし"}

受信日時: ${new Date().toLocaleString("ja-JP")}
`,
    });

    if (result.error) {
      console.error("Activity idea notification error:", result.error);
      return error();
    }

    return redirect("/activity/?submitted=1");
  } catch (cause) {
    console.error("Activity idea API error:", cause);
    return error();
  }
};
