// Transactional email: welcome after signup. Table layout + inline styles for Gmail/Outlook/Apple Mail.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

const STEPS = [
  ['Share your first post', 'Say hi, drop a photo, or post what you are working on.'],
  ['React to what you like', 'One tap tells people their post landed.'],
  ['Join a conversation', 'Comments are where the feed gets good.'],
];

module.exports = function welcomeEmail({ fullName, appUrl }) {
  const first = String(fullName || '').trim().split(/\s+/)[0] || 'there';
  const name = esc(first);
  const url = esc(appUrl);
  const subject = `Welcome to Lec5 Feeds, ${first}`;
  const preheader = 'Your account is ready. Here is how to get going in a minute.';

  const text = [
    `Hi ${first},`,
    '',
    'Welcome to Lec5 Feeds. Your account is ready.',
    '',
    ...STEPS.map(([t, d], i) => `${i + 1}. ${t}: ${d}`),
    '',
    `Open your feed: ${appUrl}`,
    '',
    'Glad you are here.',
    'Lec5 Feeds',
  ].join('\n');

  const steps = STEPS.map(([t, d], i) => `
          <tr>
            <td width="36" valign="top" style="width:36px;padding:0 0 20px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
                <td class="step" width="26" height="26" align="center" valign="middle" style="width:26px;height:26px;background-color:#e1ebff;color:#1e31b1;border-radius:13px;font-family:${SANS};font-size:13px;font-weight:800;line-height:26px;">${i + 1}</td>
              </tr></table>
            </td>
            <td valign="top" style="padding:2px 0 20px;font-family:${SANS};">
              <p class="ink" style="margin:0 0 2px;font-size:16px;line-height:22px;font-weight:700;color:#111524;">${t}</p>
              <p class="mute" style="margin:0;font-size:15px;line-height:22px;color:#585d6c;">${d}</p>
            </td>
          </tr>`).join('');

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
    .h1{font-size:26px !important;line-height:32px !important;}
  }
  @media (prefers-color-scheme:dark){
    .bg{background-color:#0d1020 !important;}
    .card{background-color:#171b2e !important;border-color:#2a3050 !important;}
    .ink{color:#eef0f8 !important;}
    .mute{color:#a3a9bf !important;}
    .step{background-color:#26316b !important;color:#c9d2ff !important;}
    .badge{background-color:#eef0f8 !important;color:#111524 !important;}
    .link{color:#9fb0ff !important;}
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
        <tr><td class="px" style="padding:40px 40px 28px;font-family:${SANS};">
          <h1 class="ink h1" style="margin:0 0 12px;font-size:30px;line-height:36px;font-weight:800;letter-spacing:-0.6px;color:#111524;">Welcome in, ${name}.</h1>
          <p class="mute" style="margin:0;font-size:17px;line-height:26px;color:#585d6c;">Your account is ready. The feed is better with you in it, so here is how to jump in.</p>
        </td></tr>
        <tr><td class="px" style="padding:0 40px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps}
          </table>
        </td></tr>
        <tr><td class="px" style="padding:4px 40px 40px;">
          <!--[if mso]>
          <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${url}" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="25%" stroke="f" fillcolor="#314df5">
            <w:anchorlock/>
            <center style="color:#ffffff;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">Open your feed</center>
          </v:roundrect>
          <![endif]-->
          <!--[if !mso]><!-->
          <a href="${url}" target="_blank" style="display:inline-block;background-color:#314df5;color:#ffffff;font-family:${SANS};font-size:16px;font-weight:700;line-height:48px;text-align:center;text-decoration:none;width:220px;border-radius:12px;-webkit-text-size-adjust:none;">Open your feed</a>
          <!--<![endif]-->
          <p class="mute" style="margin:16px 0 0;font-family:${SANS};font-size:13px;line-height:20px;color:#585d6c;">Button not working? Paste this into your browser:<br><a class="link" href="${url}" style="color:#314df5;text-decoration:underline;word-break:break-all;">${url}</a></p>
        </td></tr>
      </table>
    </td></tr>
    <tr><td class="px mute" style="padding:24px 40px 0;font-family:${SANS};font-size:12px;line-height:18px;color:#585d6c;">You're getting this because you created a Lec5 Feeds account.</td></tr>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
};
