import nodemailer from "nodemailer";

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const signature = 'Best regards,\nTeam Zvertex3D\nZvertex Pvt. Ltd.\nAdditive & Traditional Manufacturing Services\nHyderabad, Telangana, India\n+91 7671002824\ninfo@zvertex3d.com\nhttps://zvertex3d.com\nWhatsApp: https://wa.me/917671002824';

export async function sendEmail({ to, subject, text, html }) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });

  return transporter.sendMail({
    from: {
      name: process.env.SMTP_FROM_NAME || "Zvertex3D",
      address: process.env.SMTP_USER,
    },
    to,
    subject,
    text: `${text || ''}\n\n${signature}`,
    html: html || `<div style="font-family:Arial,sans-serif;color:#172b42;max-width:620px;margin:auto;border:1px solid #dce3ea"><div style="background:#10243d;color:white;padding:24px"><strong style="font-size:26px">ZVERTEX3D</strong><div>Engineering Ideas into Reality</div></div><div style="padding:24px"><h2>${escapeHtml(subject)}</h2><div style="line-height:1.6;overflow-wrap:anywhere">${escapeHtml(text).replace(/\n/g,'<br>')}</div><hr style="border:0;border-top:1px solid #dce3ea;margin:24px 0"><p>Best regards,<br><strong>Team Zvertex3D</strong><br>Zvertex Pvt. Ltd.<br>Additive &amp; Traditional Manufacturing Services<br>Hyderabad, Telangana, India</p><p><a href="tel:+917671002824">+91 7671002824</a><br><a href="mailto:info@zvertex3d.com">info@zvertex3d.com</a><br><a href="https://zvertex3d.com">www.zvertex3d.com</a></p><p><a href="https://wa.me/917671002824" style="display:inline-block;background:#176b43;color:white;padding:12px 18px;text-decoration:none">Contact us on WhatsApp</a></p></div></div>`,
  });
}