// Vercel Serverless Function — Booking Notification
// Receives form submission data and sends a formatted message to Telegram and,
// via Edith, to the WhatsApp group "iSmile New Patient Notification" (2 Oct 2026).

import { notifyWhatsApp, telegramHtmlToWhatsApp } from './_whatsapp.js';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Telegram is optional now: once the owner retires it (delete its env vars),
  // the WhatsApp group carries the notification on its own.
  // Telegram RETIRED 9 Dec 2026 (LZ): the bot's key leaked via the public repo
  // history and the bot was hijacked. WhatsApp (below) carries every booking.
  const telegramOn = false && !!(BOT_TOKEN && CHAT_ID);

  const { name, contact, email, experience, sourcePage, timestamp } = req.body || {};

  // Validate required fields
  if (!name && !contact) {
    return res.status(400).json({ error: 'Missing name or contact' });
  }

  // Format the Telegram message
  const pageDisplay = sourcePage || 'Unknown page';
  const timeDisplay = timestamp ? new Date(timestamp).toLocaleString('en-MY', {
    timeZone: 'Asia/Kuala_Lumpur',
    dateStyle: 'medium',
    timeStyle: 'short'
  }) : new Date().toLocaleString('en-MY', {
    timeZone: 'Asia/Kuala_Lumpur',
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const message = [
    '🦷 <b>New Booking Request</b>',
    '',
    `📋 <b>Name:</b> ${name || '—'}`,
    `📞 <b>Contact:</b> ${contact || '—'}`,
    `📧 <b>Email:</b> ${email || '—'}`,
    '',
    `💬 <b>Message:</b>`,
    experience ? experience : '—',
    '',
    `🌐 <b>Page:</b> ${pageDisplay}`,
    `🕐 <b>Time:</b> ${timeDisplay} (MYT)`,
  ].join('\n');

  // Same message to WhatsApp, in parallel; awaited below so the function does
  // not end before it is handed off.
  const whatsapp = notifyWhatsApp('booking', telegramHtmlToWhatsApp(message));

  if (!telegramOn) {
    const wa = await whatsapp;
    return res.status(200).json({ sent: !!wa.sent || wa.status === 202, channel: 'whatsapp' });
  }

  try {
    const telegramUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const payload = {
      chat_id: CHAT_ID,
      text: message,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    };

    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    await whatsapp;

    if (!result.ok) {
      console.error('Telegram API error:', result);
      return res.status(200).json({ sent: false, error: result.description });
    }

    return res.status(200).json({ sent: true, messageId: result.result.message_id });

  } catch (error) {
    console.error('Failed to send Telegram notification:', error);
    await whatsapp;
    return res.status(200).json({ sent: false, error: error.message });
  }
}
