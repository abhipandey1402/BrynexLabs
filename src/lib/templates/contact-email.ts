/** Escape visitor-supplied text before it goes into the notification HTML. */
const esc = (value: string | number | undefined | null): string =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export interface ContactEmailInput {
  name: string;
  email: string;
  phone?: string;
  date?: string;
  time?: string;
  details?: string;
  timezone: string;
  need?: string;
  budget?: string;
  timeline?: string;
  sourcePath?: string;
  landingPage?: string;
  ctaSource?: string;
  country?: string;
  leadScore?: number;
  /** Where they first came from, e.g. "ChatGPT". */
  foundUs?: string;
  /** 'new' = first submission; 'qualified' = visitor completed step 2. */
  kind?: 'new' | 'qualified';
}

const row = (label: string, value: string) => `
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.06); width: 130px; color: #737373; font-weight: 500; vertical-align: top;">${label}</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.06); color: #F5F5F5; font-weight: 500;">${value}</td>
            </tr>`;

export const contactEmailTemplate = (input: ContactEmailInput): string => {
  const { name, email, phone, date, time, details, timezone } = input;
  const heading = input.kind === 'qualified' ? 'Lead qualified: details added' : 'New lead from brynex.in';
  const slot = date || time ? `${esc(date)} ${esc(time)} <span style="color:#525252;font-size:12px;">(${esc(timezone)})</span>` : '';
  const phoneDigits = (phone ?? '').replace(/[^0-9]/g, '');

  const rows = [
    row('Name', esc(name)),
    row('Email', `<a href="mailto:${esc(email)}" style="color:#F5F5F5;text-decoration:none;border-bottom:1px dotted #737373;">${esc(email)}</a>`),
    phone
      ? row('Phone', `<a href="tel:${esc(phone)}" style="color:#F5F5F5;text-decoration:none;">${esc(phone)}</a> &nbsp;·&nbsp; <a href="https://wa.me/${phoneDigits}" style="color:#F59E0B;text-decoration:none;">WhatsApp</a>`)
      : '',
    input.need ? row('Needs', esc(input.need)) : '',
    input.budget ? row('Budget', esc(input.budget)) : '',
    input.timeline ? row('Timeline', esc(input.timeline)) : '',
    slot ? row('Preferred call', slot) : '',
    input.leadScore !== undefined ? row('Lead score', `${esc(input.leadScore)}/100`) : '',
    input.foundUs ? row('Found us through', esc(input.foundUs)) : '',
    input.country ? row('Country', esc(input.country)) : '',
    input.sourcePath ? row('Submitted on', esc(input.sourcePath)) : '',
    input.landingPage ? row('Landing page', esc(input.landingPage)) : '',
    input.ctaSource ? row('CTA', esc(input.ctaSource)) : '',
  ].join('');

  return `
<!DOCTYPE html>
<html lang="en" style="margin:0;padding:0;">
  <head>
    <meta charset="UTF-8" />
    <title>${esc(heading)}</title>
  </head>
  <body style="background-color: white; margin:0; padding:40px 20px; font-family: Inter, Arial, sans-serif; color:#F5F5F5; -webkit-font-smoothing: antialiased;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; background:#0A0A0A; border: 1px solid rgba(255, 255, 255, 0.08); border-radius:16px; overflow:hidden;">
      <tr><td style="height: 2px; background: linear-gradient(90deg, #C2410C 0%, #EA580C 50%, #F59E0B 100%);"></td></tr>
      <tr>
        <td style="padding:40px 40px 30px;">
          <div style="line-height: 1; margin-bottom: 32px;">
            <span style="display: block; font-size: 24px; font-weight: 800; letter-spacing: -0.04em; color: #F5F5F5;">BRYNEX</span>
            <span style="display: block; font-size: 10px; font-weight: 700; letter-spacing: 0.35em; color: #737373; text-transform: uppercase; margin-top: 2px; margin-left: 2px;">LABS</span>
          </div>
          <h2 style="color: #F5F5F5; margin:0 0 12px; font-size: 22px; font-weight: 700;">${esc(heading)}</h2>
          <p style="font-size:15px; line-height:1.6; margin:0 0 32px; color:#A3A3A3;">
            Promise on site: reply within 2 hours (8 am–11 pm IST). Speed-to-lead is the biggest lever on conversion.
          </p>
          <table cellpadding="0" cellspacing="0" style="width:100%; font-size:14px; line-height:1.6; border-collapse: separate; border-spacing: 0;">${rows}
          </table>
          <div style="margin-top: 32px;">
            <h3 style="color:#F5F5F5; font-size: 14px; margin:0 0 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Project details</h3>
            <div style="background: #111111; padding: 20px; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; color:#D4D4D4; font-size:15px; line-height:1.7;">
              ${details ? esc(details).replace(/\n/g, '<br>') : '<span style="color: #525252;">No details provided.</span>'}
            </div>
          </div>
          <div style="margin-top: 40px; padding-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.06); text-align: center;">
            <p style="font-size:12px; line-height:1.5; margin:0; color:#525252;">
              © ${new Date().getFullYear()} Brynex Labs. Automated notification. Full lead in /super-admin/leads.
            </p>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
};
