const COPY = {
  en: {
    title: "Confirm your spot",
    eyebrow: "Study Brew waitlist",
    body: "Thanks for joining the Study Brew tutor waitlist. Confirm your email below and we'll let you know when the tutor workspace is ready. Early tutors get a say in how it works.",
    button: "Confirm my spot",
    footer: "If you didn't request this, you can ignore this email.",
    lang: "en",
  },
  "zh-CN": {
    title: "确认你的名额",
    eyebrow: "Study Brew 等候名单",
    body: "谢谢你加入 Study Brew 老师版等候名单。点下面的按钮确认邮箱，老师版工作区准备好后我们就告诉你。早来的老师可以一起决定它长什么样。",
    button: "确认我的名额",
    footer: "如果你没有申请过，可以忽略这封邮件。",
    lang: "zh-CN",
  },
  "zh-TW": {
    title: "確認你的名額",
    eyebrow: "Study Brew 等候名單",
    body: "謝謝你加入 Study Brew 老師版等候名單。點下面的按鈕確認電子信箱，老師版工作區準備好後我們就通知你。早來的老師可以一起決定它長什麼樣子。",
    button: "確認我的名額",
    footer: "如果你沒有申請過，可以忽略這封郵件。",
    lang: "zh-TW",
  },
} as const;

type MailLocale = "en" | "zh-CN" | "zh-TW";

export function confirmEmailHtml(confirmUrl: string, locale: MailLocale = "en"): string {
  const t = COPY[locale] ?? COPY.en;
  return `<!doctype html>
<html lang="${t.lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${t.title}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#161618;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#161618;">
      <tr>
        <td align="center" style="padding:48px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:480px;font-family:Arial,Helvetica,sans-serif;">
            <tr>
              <td style="padding:0 0 16px 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#5DCAA5;">
                ${t.eyebrow}
              </td>
            </tr>
            <tr>
              <td style="padding:0 0 16px 0;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:bold;color:#e8e8e8;">
                ${t.title}
              </td>
            </tr>
            <tr>
              <td style="padding:0 0 28px 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#a0a0a0;">
                ${t.body}
              </td>
            </tr>
            <tr>
              <td style="padding:0 0 32px 0;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="background-color:#5DCAA5;border-radius:999px;">
                      <a href="${confirmUrl}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#06291d;text-decoration:none;border-radius:999px;">${t.button}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#8a8a92;">
                ${t.footer}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Subject line for the confirm email, in the signup's language. */
export function confirmEmailSubject(list: "waitlist" | "tutor", locale: MailLocale = "en"): string {
  if (locale === "zh-CN") {
    return list === "tutor" ? "确认你在 Study Brew 老师版等候名单里的名额" : "确认你在 Study Brew 等候名单里的名额";
  }
  if (locale === "zh-TW") {
    return list === "tutor" ? "確認你在 Study Brew 老師版等候名單裡的名額" : "確認你在 Study Brew 等候名單裡的名額";
  }
  return list === "tutor"
    ? "Confirm your spot on the Study Brew tutor waitlist"
    : "Confirm your spot on the Study Brew waitlist";
}
