const nodemailer = require('nodemailer');

const MAX_PAYLOAD_BYTES = 20 * 1024;
const MIN_FILL_TIME_MS = 2000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;

const rateLimitStore = new Map();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s().-]{7,20}$/;

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(key) {
  const now = Date.now();
  const hits = (rateLimitStore.get(key) || []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (hits.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(key, hits);
    return true;
  }

  hits.push(now);
  rateLimitStore.set(key, hits);
  return false;
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) {
    return true;
  }

  const host = req.headers.host;
  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) {
      return true;
    }

    const allowed = [process.env.SITE_URL, process.env.NEXT_PUBLIC_SITE_URL]
      .filter(Boolean)
      .map((url) => {
        try {
          return new URL(url).host;
        } catch {
          return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
        }
      });

    return allowed.includes(originHost);
  } catch {
    return false;
  }
}

function validate(payload) {
  const errors = {};
  const name = String(payload.name || '').trim();
  const email = String(payload.email || '').trim();
  const phone = String(payload.phone || '').trim();
  const treatment = String(payload.treatment || '').trim();
  const message = String(payload.message || '').trim();
  const date = String(payload.date || '').trim();
  const time = String(payload.time || '').trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter a valid full name.';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 200) {
    errors.email = 'Please enter a valid email address.';
  }
  if (phone && (!PHONE_REGEX.test(phone) || phone.length > 20)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (treatment.length > 120) {
    errors.treatment = 'Treatment name is too long.';
  }
  if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }
  if (date.length > 40) {
    errors.date = 'Invalid date.';
  }
  if (time.length > 40) {
    errors.time = 'Invalid time.';
  }

  return {
    errors,
    values: { name, email, phone, treatment, message, date, time },
  };
}

function buildEmailHtml(values, meta) {
  const rows = [
    ['Name', values.name],
    ['Email', values.email],
    ['Phone', values.phone || 'Not provided'],
    ['Treatment of Interest', values.treatment || 'Not specified'],
    ['Preferred Date', values.date || 'Not specified'],
    ['Preferred Time', values.time || 'Not specified'],
    ['Message', values.message],
    ['Submitted At', meta.submittedAt],
  ]
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;border:1px solid #e5e7eb;background:#f9fafb;font-weight:600;width:180px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border:1px solid #e5e7eb;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#111827;">
      <h2 style="margin:0 0 16px;">${escapeHtml(meta.subject)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:640px;font-size:14px;">
        ${rows}
      </table>
      <p style="margin-top:16px;font-size:13px;color:#6b7280;">
        Reply to this email to respond directly to ${escapeHtml(values.name)}.
      </p>
    </div>
  `;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  if (req.headers['x-contact-form'] !== '1') {
    return res.status(403).json({ ok: false, error: 'Forbidden.' });
  }

  if (!isSameOrigin(req)) {
    return res.status(403).json({ ok: false, error: 'Forbidden.' });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_PAYLOAD_BYTES) {
    return res.status(413).json({ ok: false, error: 'Payload too large.' });
  }

  let payload = req.body;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid request body.' });
    }
  }
  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ ok: false, error: 'Invalid request body.' });
  }

  // Honeypot: pretend success so bots do not retry.
  if (String(payload.website || '').trim() !== '') {
    return res.status(200).json({ ok: true, message: 'Thank you. We will contact you soon.' });
  }

  const startedAt = Number(payload.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return res.status(400).json({ ok: false, error: 'Form submitted too quickly. Please try again.' });
  }

  const { errors, values } = validate(payload);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'Please correct the highlighted fields.',
      errors,
    });
  }

  const ip = getClientIp(req);
  if (isRateLimited(`ip:${ip}`) || isRateLimited(`email:${values.email.toLowerCase()}`)) {
    res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
    return res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    console.error('Missing EMAIL_USER or EMAIL_PASS environment variables.');
    return res.status(500).json({ ok: false, error: 'Email service is not configured.' });
  }

  const type = String(payload.type || 'Contact Form').trim();
  const subjectMap = {
    appointment: 'New Appointment Request',
    'quick-inquiry': 'New Quick Inquiry',
    enquiry: 'New Treatment Enquiry',
  };
  const subject = subjectMap[type] || 'New Contact Form Submission';

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Aceasis Website" <${emailUser}>`,
      to: emailUser,
      replyTo: values.email,
      subject: `${subject} - ${values.name}`,
      text: [
        `${subject}`,
        '',
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone || 'Not provided'}`,
        `Treatment: ${values.treatment || 'Not specified'}`,
        values.date ? `Preferred Date: ${values.date}` : '',
        values.time ? `Preferred Time: ${values.time}` : '',
        '',
        `Message: ${values.message}`,
        '',
        `Submitted: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`,
      ]
        .filter(Boolean)
        .join('\n'),
      html: buildEmailHtml(values, {
        subject,
        submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
      }),
    });

    return res.status(200).json({ ok: true, message: 'Thank you. We will contact you soon.' });
  } catch (error) {
    console.error('Contact email failed:', error);
    return res.status(500).json({
      ok: false,
      error: 'We could not send your message right now. Please try WhatsApp or call us.',
    });
  }
};
