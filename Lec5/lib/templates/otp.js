// Transactional email: one-time verification code. Table layout + inline styles for Gmail/Outlook/Apple Mail.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', 'Courier New', monospace";

module.exports = function otpEmail({ fullName, code, minutes }) {
  const first = String(fullName || '').trim().split(/\s+/)[0] || 'there';
  const name = esc(first);
  const c = esc(code);
  const m = esc(minutes);
  const subject = `${code} is your Lec5 Feeds verification code`;
  const preheader = `Use this code to verify your email. It expires in ${minutes} minutes.`;

  const text = [
    `Hi ${first},`,
    '',
    'Here is your Lec5 Feeds verification code:',
    '',
    `    ${code}`,
    '',
    `It expires in ${minutes} minutes.`,
    '',
    "Didn't request this? You can safely ignore this email. Nobody can sign in without the code.",
    '',
    'Lec5 Feeds',
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${esc(subject)}</title>
<!--[if mso]><style>table,td,div,p,a{font-family:Arial,sans-serif !important;}</style><![endif]-->
<style>
  body{margin:0;padding:0;width:100%;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
  @media (max-width:620px){
    .px{padding-left:24px !important;padding-right:24px !important;}
    .code{font-size:34px !important;letter-spacing:8px !important;}
  }
  @media (prefers-color-scheme:dark){
    .bg{background-color:#0d1020 !important;}
    .card{background-color:#171b2e !important;border-color:#2a3050 !important;}
    .ink{color:#eef0f8 !important;}
    .mute{color:#a3a9bf !important;}
    .codebox{background-color:#1e2644 !important;border-color:#3a4aa8 !important;}
    .codeink{color:#c9d2ff !important;}
    .badge{background-color:#eef0f8 !important;color:#111524 !important;}
  }
</style>
</head>
<body class="bg" style="margin:0;padding:0;background-color:#f5f7fb;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:#f5f7fb;">${esc(preheader)}${'&#8199;&#847; '.repeat(40)}</div>
<table role="presentation" class="bg" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f5f7fb;">
<tr><td align="center" style="padding:40px 12px;">
  <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
    <tr><td class="px" style="padding:0 40px 20px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td class="badge" width="28" height="28" align="center" valign="middle" style="width:28px;height:28px;background-color:#111524;color:#f5f7fb;border-radius:8px;font-family:${SANS};font-size:12px;font-weight:900;line-height:28px;">L5</td>
        <td class="ink" style="padding-left:10px;font-family:${SANS};font-size:18px;font-weight:800;letter-spacing:-0.3px;color:#111524;">Lec5 <span class="mute" style="color:#585d6c;">Feeds</span></td>
      </tr></table>
    </td></tr>
    <tr><td>
      <table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;border:1px solid #dee1ea;border-radius:16px;">
        <tr><td class="px" style="padding:40px 40px 8px;font-family:${SANS};">
          <h1 class="ink" style="margin:0 0 12px;font-size:24px;line-height:32px;font-weight:800;letter-spacing:-0.4px;color:#111524;">Verify your email</h1>
          <p class="mute" style="margin:0;font-size:16px;line-height:24px;color:#585d6c;">Hi ${name}, enter this code to finish signing in to Lec5 Feeds.</p>
        </td></tr>
        <tr><td class="px" style="padding:24px 40px;">
          <table role="presentation" class="codebox" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eef2ff;border:1px solid #c7d2fe;border-radius:12px;">
            <tr><td align="center" style="padding:24px 12px;">
              <div class="code codeink" style="font-family:${MONO};font-size:40px;line-height:48px;font-weight:700;letter-spacing:12px;color:#1e31b1;padding-left:12px;">${c}</div>
            </td></tr>
          </table>
        </td></tr>
        <tr><td class="px" style="padding:0 40px 40px;font-family:${SANS};">
          <p class="ink" style="margin:0 0 16px;font-size:15px;line-height:22px;color:#111524;">This code expires in <strong>${m} minutes</strong>.</p>
          <p class="mute" style="margin:0;font-size:14px;line-height:21px;color:#585d6c;">Didn't request this? You can safely ignore this email. Nobody can sign in without the code.</p>
        </td></tr>
      </table>
    </td></tr>
    <tr><td class="px mute" style="padding:24px 40px 0;font-family:${SANS};font-size:12px;line-height:18px;color:#585d6c;">You're getting this because someone entered this address on Lec5 Feeds.</td></tr>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
};
