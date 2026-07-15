"use server";

export interface ContactState {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "subject" | "body", string>>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const body = String(formData.get("message") ?? "").trim();

  const errors: ContactState["errors"] = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email.";
  if (subject.length < 3) errors.subject = "Please add a subject.";
  if (body.length < 10) errors.body = "Message should be at least 10 characters.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please fix the highlighted fields.", errors };
  }

  try {
    const { connectDB } = await import("@/lib/db/mongoose");
    const { MessageModel } = await import("@/lib/db/models");
    await connectDB();
    await MessageModel.create({ name, email, subject, body });
    // TODO(launch): also send a notification via Resend/Nodemailer.
    return {
      ok: true,
      message: "Thanks — your message has been sent. I'll get back to you soon.",
    };
  } catch {
    return {
      ok: false,
      message: "Something went wrong sending your message. Please try again.",
    };
  }
}
