<#macro emailLayout>
<!doctype html>
<html lang="${(locale.language)!'de'}" dir="ltr" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<style>
  .content p { margin: 0 0 16px 0; }
  .content a { color: #012B3A; font-weight: 700; text-decoration: underline; word-break: break-word; }
  @media (prefers-color-scheme: dark) {
    .bg-page { background-color: #00161F !important; }
    .bg-card { background-color: #012B3A !important; border-color: #A7BDC3 !important; }
    .tx-ink, .content, .content a { color: #ECF2F1 !important; }
    .tx-muted { color: #A7BDC3 !important; }
    .rule { background-color: #A7BDC3 !important; }
  }
  [data-ogsc] .tx-ink, [data-ogsc] .content, [data-ogsc] .content a { color: #ECF2F1 !important; }
  [data-ogsc] .tx-muted { color: #A7BDC3 !important; }
  @media (max-width: 620px) {
    .pad { padding-left: 20px !important; padding-right: 20px !important; }
  }
</style>
</head>
<body class="bg-page" style="margin:0; padding:0; background-color:#F2F5F4;">
<table role="presentation" class="bg-page" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F2F5F4" style="background-color:#F2F5F4;">
  <tr>
    <td align="center" style="padding:24px 8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%;">
        <tr>
          <td class="pad" bgcolor="#FF8F89" style="background-color:#FF8F89; padding:24px 40px; border-radius:3px 3px 0 0;">
            <img src="${url.resourcesUrl}/img/logo.png" width="160" height="53" alt="${realmName}" style="display:block; width:160px; height:auto; border:0; background-color:#FF8F89; font-family:Figtree, 'Avenir Next', Helvetica, Arial, sans-serif; font-size:20px; line-height:24px; font-weight:700; color:#012B3A;">
          </td>
        </tr>
        <tr>
          <td class="bg-card pad" bgcolor="#FFFFFF" style="background-color:#FFFFFF; padding:32px 40px 16px 40px; border:3px solid #012B3A; border-top:0; border-radius:0 0 3px 3px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px 0;">
              <tr>
                <td width="38%" style="font-size:0; line-height:0;">&nbsp;</td>
                <td class="rule" height="3" bgcolor="#012B3A" style="background-color:#012B3A; height:3px; font-size:0; line-height:0;">&nbsp;</td>
              </tr>
            </table>
            <div class="content" style="font-family:Figtree, 'Avenir Next', Helvetica, Arial, sans-serif; font-size:16px; line-height:25px; color:#012B3A;">
              <#nested>
            </div>
          </td>
        </tr>
        <tr>
          <td class="pad" style="padding:16px 40px 0 40px;">
            <p class="tx-muted" style="margin:0; font-family:Figtree, 'Avenir Next', Helvetica, Arial, sans-serif; font-size:13px; line-height:20px; color:#3F5963;">${realmName}</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>
</#macro>
