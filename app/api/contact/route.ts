import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { LEAD_SOURCE_FIELDS } from "@/app/lib/leadSource";

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type TurnstileVerifyResponse = {
  success: boolean;
  "error-codes"?: string[];
};

/** Form values are untrusted, so show them as plain text in the HTML email. */
function escapeHtml(value: FormDataEntryValue | null): string {
  return (typeof value === "string" ? value : "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifyTurnstileToken(
  token: string,
  remoteIp: string | null,
): Promise<TurnstileVerifyResponse> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    throw new Error("TURNSTILE_SECRET_KEY is not configured");
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (remoteIp) {
    body.set("remoteip", remoteIp);
  }

  const res = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!res.ok) {
    throw new Error(`Turnstile verification HTTP ${res.status}`);
  }

  return (await res.json()) as TurnstileVerifyResponse;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const isCaptchaEnabled = process.env.NEXT_PUBLIC_USE_CAPTCHA === "true";

    if (isCaptchaEnabled) {
      const turnstileToken = formData.get("cf-turnstile-response");
      if (typeof turnstileToken !== "string" || !turnstileToken.trim()) {
        return NextResponse.json(
          { success: false, error: "Please complete the verification check." },
          { status: 400 },
        );
      }

      if (!process.env.TURNSTILE_SECRET_KEY) {
        console.error("TURNSTILE_SECRET_KEY is missing");
        return NextResponse.json(
          { success: false, error: "Verification service is not configured." },
          { status: 500 },
        );
      }

      const forwardedFor = req.headers.get("x-forwarded-for");
      const remoteIp = forwardedFor
        ? forwardedFor.split(",")[0].trim()
        : null;

      const verifyResult = await verifyTurnstileToken(turnstileToken, remoteIp);
      if (!verifyResult.success) {
        console.warn(
          "Turnstile verification rejected:",
          verifyResult["error-codes"],
        );
        return NextResponse.json(
          { success: false, error: "Verification failed. Please try again." },
          { status: 400 },
        );
      }
    }

    const rawName = formData.get("name");
    const name =
      typeof rawName === "string" && rawName.trim() ? rawName : "Not given";
    const email = formData.get("email");
    const phone = formData.get("phone");
    const company = formData.get("company");
    const message = formData.get("message");
    const file = formData.get("attachment") as File | null;
    const formNameValue = formData.get("formName");
    const isBlogPopup = formNameValue === "blog_popup";
    const formPageValue = formData.get("formPage");
    const formPage =
      typeof formPageValue === "string" ? formPageValue.slice(0, 200) : "";

    const leadSourceHtml = LEAD_SOURCE_FIELDS.map(([field, label]) => {
      const value = formData.get(field);
      const text = typeof value === "string" ? value.slice(0, 200) : "";
      return `<p><b>${label}:</b> ${escapeHtml(text || "not available")}</p>`;
    }).join("");

    let attachmentBuffer = null;

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      attachmentBuffer = Buffer.from(bytes);
    }

    // ✅ SMTP Transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },

      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });

    // ✅ Email Send
    await transporter.sendMail({
      from: `"Website Enquiry" <${process.env.SMTP_USER}>`,

      // ⭐ MAIN RECEIVER
      to: "contact@mercurionconsulting.com",

      // ⭐ CC YOU
      cc: "chaurasiyaumesh9@gmail.com",

      subject: `New Enquiry from ${name === "Not given" ? email : name}${isBlogPopup ? " (blog popup)" : ""}`,

      html: `
        <h3>New Website Enquiry</h3>

        <p><b>Name:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Phone:</b> ${escapeHtml(phone)}</p>
        <p><b>Company:</b> ${escapeHtml(company)}</p>

        <p><b>Message:</b></p>
        <p style="white-space: pre-wrap">${escapeHtml(message)}</p>

        <hr>
        <h4>Lead source</h4>
        <p><b>Form:</b> ${isBlogPopup ? "Blog popup" : "Contact form"}</p>
        <p><b>Page with the form:</b> ${escapeHtml(formPage || "not available")}</p>
        ${leadSourceHtml}
      `,

      attachments:
        attachmentBuffer && file
          ? [
              {
                filename: file.name,
                content: attachmentBuffer,
              },
            ]
          : [],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
