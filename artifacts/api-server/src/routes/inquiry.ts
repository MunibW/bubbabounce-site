import { Router, type IRouter } from 'express';
import nodemailer from 'nodemailer';
import { logger } from '../lib/logger';

const router: IRouter = Router();

const BUSINESS_EMAIL = 'bubbabounceinflatables@gmail.com';

function getTransporter() {
  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!appPassword) throw new Error('GMAIL_APP_PASSWORD env var is not set');
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user: BUSINESS_EMAIL, pass: appPassword },
  });
}

router.post('/inquiry', async (req, res) => {
  const { kids, location, date, hours, name, email, phone, requests } = req.body as {
    kids: number;
    location: string;
    date: string;
    hours: string;
    name: string;
    email: string;
    phone: string;
    requests?: string;
  };

  if (!name || !email || !phone || !location || !date) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  try {
    const transporter = getTransporter();

    await transporter.sendMail({
      from: `"Bubba Bounce Website" <${BUSINESS_EMAIL}>`,
      to: BUSINESS_EMAIL,
      replyTo: email,
      subject: `New Inquiry from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f9f9f9; border-radius: 12px;">
          <h2 style="color: #89C4D8; margin-bottom: 4px;">🎉 New Bubba Bounce Inquiry</h2>
          <p style="color: #888; margin-top: 0;">Someone has submitted a quote request on your website.</p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600; width: 140px;">Name</td>
              <td style="padding: 8px 0; color: #222;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600;">Email</td>
              <td style="padding: 8px 0; color: #222;"><a href="mailto:${email}" style="color: #89C4D8;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600;">Phone</td>
              <td style="padding: 8px 0; color: #222;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600;">Event Date</td>
              <td style="padding: 8px 0; color: #222;">${new Date(date).toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600;">Location</td>
              <td style="padding: 8px 0; color: #222;">${location}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600;">Duration</td>
              <td style="padding: 8px 0; color: #222;">${hours} hour${Number(hours) !== 1 ? 's' : ''}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600;">No. of Kids</td>
              <td style="padding: 8px 0; color: #222;">${kids}</td>
            </tr>
            ${
              requests
                ? `<tr>
              <td style="padding: 8px 0; color: #555; font-weight: 600; vertical-align: top;">Special Requests</td>
              <td style="padding: 8px 0; color: #222;">${requests}</td>
            </tr>`
                : ''
            }
          </table>

          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />
          <p style="color: #aaa; font-size: 12px; text-align: center;">Bubba Bounce Inflatables · bubbabounceinflatables@gmail.com</p>
        </div>
      `,
    });

    logger.info({ to: BUSINESS_EMAIL }, 'Inquiry email sent');
    res.json({ success: true });
  } catch (err: any) {
    logger.error({ err: err?.message }, 'Failed to send inquiry email');
    res.status(500).json({ error: 'Failed to send inquiry email' });
  }
});

export default router;
