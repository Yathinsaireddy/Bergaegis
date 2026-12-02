import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

const ALLOWED_ROLES = new Set([
  'Engineering',
  'Security',
  'Leadership',
  'Operations',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body) as Record<string, unknown>;
          } catch {
            return {};
          }
        })()
      : (req.body as Record<string, unknown> | undefined) ?? {};

  const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
  const rawRole = typeof body.role === 'string' ? body.role.trim() : '';

  if (!rawEmail || !EMAIL_PATTERN.test(rawEmail)) {
    return res.status(400).json({
      error: 'Please enter a valid work email address.',
    });
  }

  const role = ALLOWED_ROLES.has(rawRole) ? rawRole : 'Engineering';
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();
  const recipient = process.env.EARLY_ACCESS_TO?.trim() || gmailUser;

  if (!gmailUser || !gmailAppPassword || !recipient) {
    return res.status(503).json({
      error:
        'Direct email delivery is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD in your Vercel project environment variables.',
    });
  }

  const submittedAt = new Date().toISOString();

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"BergAegis Early Access" <${gmailUser}>`,
      to: recipient,
      replyTo: rawEmail,
      subject: `[BergAegis] Airlock 1.1 Early Access — ${rawEmail} (${role})`,
      text: [
        'New Airlock 1.1 Early Access Request',
        '',
        `Work Email: ${rawEmail}`,
        `Role: ${role}`,
        `Submitted At: ${submittedAt}`,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0B0B0D; max-width: 560px; margin: 0 auto; border: 1px solid #E4E4E7; padding: 24px;">
          <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #52525B; margin: 0 0 8px;">
            BERGAEGIS · AIRLOCK 1.1 EARLY ACCESS
          </p>
          <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 16px; color: #0B0B0D;">
            New Early Access Request
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 10px 0; border-top: 1px solid #E4E4E7; color: #52525B; width: 130px;">Work Email</td>
              <td style="padding: 10px 0; border-top: 1px solid #E4E4E7; font-weight: 600;">${escapeHtml(rawEmail)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-top: 1px solid #E4E4E7; color: #52525B;">Role</td>
              <td style="padding: 10px 0; border-top: 1px solid #E4E4E7; font-weight: 600;">${escapeHtml(role)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-top: 1px solid #E4E4E7; border-bottom: 1px solid #E4E4E7; color: #52525B;">Submitted At</td>
              <td style="padding: 10px 0; border-top: 1px solid #E4E4E7; border-bottom: 1px solid #E4E4E7; font-family: monospace; font-size: 12px;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>
          <p style="font-size: 12px; color: #71717A; margin: 16px 0 0;">
            Reply directly to this email to respond to ${escapeHtml(rawEmail)}.
          </p>
        </div>
      `,
    });

    return res.status(200).json({
      accepted: true,
      message: 'Your early-access request has been delivered.',
      submittedAt,
    });
  } catch (error) {
    console.error('Failed to send early access email:', error);
    return res.status(502).json({
      error: 'Unable to send email at the moment. Please try again shortly.',
    });
  }
}
