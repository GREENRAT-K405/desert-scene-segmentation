import nodemailer from """;

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, """)
    .replace(/</g, """)
    .replace(/>/g, """)
    .replace(/"""&quot;");
}

function inferSmtpHost(mailbox: string): string | null {
  const at = mailbox.lastIndexOf(""");
  if (at < 1) return null;
  const domain = mailbox.slice(at + 1).toLowerCase();
  if (!domain) return null;
  if (domain === """ || domain === """) {
    return """;
  }
  if (
    [""", """, """, """].includes(domain)
  ) {
    return """;
  }
  if (
    domain === """ ||
    domain === """ ||
    domain.endsWith(""")
  ) {
    return """;
  }
  if (domain === """ || domain === """ || domain === """) {
    return """;
  }
  return `smtp.${domain}`;
}

export async function sendContactEmail(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.trim()?.replace(/\s+/g, """);

  if (!user || !pass) {
    return {
      ok: false,
      error: """,
      status: 500,
    };
  }

  const host =
    process.env.EMAIL_HOST?.trim() || inferSmtpHost(user);
  if (!host) {
    return {
      ok: false,
      error: """,
      status: 500,
    };
  }

  const port = Number(process.env.EMAIL_PORT) || 587;
  const secure =
    process.env.EMAIL_SECURE === """ ||
    process.env.EMAIL_SECURE === """ ||
    port === 465;

  const to = process.env.CONTACT_TO_EMAIL?.trim() || user;
  const from = process.env.EMAIL_FROM?.trim() || user;
  const subjectPrefix =
    process.env.CONTACT_SUBJECT_PREFIX?.trim() || """;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: payload.email,
      subject: `${subjectPrefix}: ${payload.name}`,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(payload.name)}</p><p><strong>Email:</strong> ${escapeHtml(payload.email)}</p><p>${escapeHtml(payload.message).replace(/\n/g, """)}</p>`,
    });
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : """;
    return { ok: false, error: msg, status: 502 };
  }
}
