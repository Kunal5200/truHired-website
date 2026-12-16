import { NextResponse } from "next/server";
import { Resend } from "resend";
import * as Yup from "yup";

const requestSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(2, "Please enter at least 2 characters")
    .max(120, "Full name is too long")
    .required("Full name is required"),
  phone: Yup.string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(30, "Phone number is too long")
    .required("Phone number is required"),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .max(160, "Email address is too long")
    .required("Email address is required"),
  message: Yup.string()
    .trim()
    .min(10, "Please share at least 10 characters about your project")
    .max(4000, "Project brief is too long")
    .required("Project brief is required"),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  let payload: Yup.InferType<typeof requestSchema>;
  try {
    payload = await requestSchema.validate(rawBody, {
      abortEarly: true,
      stripUnknown: true,
    });
  } catch (err) {
    const message =
      err instanceof Yup.ValidationError
        ? err.message
        : "Please complete all required fields.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Resend is not configured. Add RESEND_API_KEY to your environment.",
      },
      { status: 500 }
    );
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL ||
    "Truhired Tech Studio <onboarding@resend.dev>";
  const toEmail = process.env.RESEND_TO_EMAIL || "hello@truhired.com";

  const safeName = escapeHtml(payload.fullName);
  const safePhone = escapeHtml(payload.phone);
  const safeEmail = escapeHtml(payload.email);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: payload.email,
    subject: `New Tech Studio inquiry from ${payload.fullName}`,
    text: [
      `Name: ${payload.fullName}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
      "",
      "Project Brief:",
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #32145F; max-width: 600px; margin: 0 auto; border: 1px solid #E2DAF7; border-radius: 10px; overflow: hidden;">
        <div style="background: #32145F; color: #FFFFFF; padding: 24px 28px;">
          <div style="font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #36D9E8; margin-bottom: 6px;">Truhired Tech Studio</div>
          <h1 style="margin: 0; font-size: 20px; font-weight: 700;">New Project Inquiry</h1>
        </div>
        <div style="padding: 24px 28px; background: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; font-weight: 700; width: 120px; color: #5B4B7A;">Full Name</td>
              <td style="padding: 8px 0; color: #32145F;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 700; color: #5B4B7A;">Phone</td>
              <td style="padding: 8px 0; color: #32145F;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 700; color: #5B4B7A;">Email</td>
              <td style="padding: 8px 0; color: #32145F;"><a href="mailto:${safeEmail}" style="color: #8054F6;">${safeEmail}</a></td>
            </tr>
          </table>
          <div style="padding: 16px; background: #F7F5FF; border: 1px solid #E2DAF7; border-radius: 8px;">
            <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #5B4B7A; margin-bottom: 8px;">Project Brief</div>
            <div style="font-size: 14px; line-height: 1.6; color: #32145F;">${safeMessage}</div>
          </div>
        </div>
      </div>
    `,
  });

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to send message via Resend." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, id: data?.id ?? null });
}
