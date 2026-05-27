
"use strict";

function onboardingPendingEmail({
  name,
  pendingItems = [],
  deadline,
  portalLink,
  supportEmail = "interns.innerwhispers@gmail.com",
}) {
  
  const pendingListHTML =
    pendingItems.length > 0
      ? pendingItems
          .map(
            (item) =>
              `<li style="margin-bottom:8px; color:#444444; font-size:14px;">${item}</li>`
          )
          .join("")
      : `<li style="color:#444444; font-size:14px;">
           Please log in to the portal to view your pending items.
         </li>`;

 
  const subject =
    "Action Required: Complete Your Onboarding — InnerWhispers Wellness LLP";

  
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Onboarding Pending Reminder</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0"
         style="background-color:#f4f6f8; padding:40px 0;">
    <tr>
      <td align="center">

        <!-- ── Card ─────────────────────────────────────────────── -->
        <table width="600" cellpadding="0" cellspacing="0"
               style="background-color:#ffffff; border-radius:8px;
                      box-shadow:0 2px 10px rgba(0,0,0,0.08); overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background-color:#1a1a2e; padding:28px 36px;">
              <p style="margin:0; color:#ffffff; font-size:20px;
                        font-weight:bold; letter-spacing:1px;">
                InnerWhispers Wellness LLP
              </p>
              <p style="margin:5px 0 0; color:#aaaacc; font-size:13px;">
                Internship Program — Official Communication
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 36px 28px;">

              <p style="font-size:15px; color:#222222; margin:0 0 18px;">
                Dear <strong>${name}</strong>,
              </p>

              <p style="font-size:14px; color:#444444; line-height:1.8; margin:0 0 16px;">
                We are glad to have you as part of the
                <strong>InnerWhispers Internship Program</strong>.
                However, we have noticed that your onboarding process
                is still <strong>incomplete</strong>.
              </p>

              <p style="font-size:14px; color:#444444; line-height:1.8; margin:0 0 10px;">
                The following items are currently <strong>pending</strong>
                on your profile:
              </p>

              <!-- Pending items box -->
              <table width="100%" cellpadding="0" cellspacing="0"
                     style="background-color:#fff8e1;
                            border-left:4px solid #f5a623;
                            border-radius:4px; margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <ul style="margin:0; padding-left:20px; line-height:1.9;">
                      ${pendingListHTML}
                    </ul>
                  </td>
                </tr>
              </table>

              <p style="font-size:14px; color:#444444; line-height:1.8; margin:0 0 24px;">
                Please complete all pending steps before
                <strong>${deadline}</strong> to avoid any delays
                in your internship onboarding process.
              </p>

              <!-- CTA Button -->
              <table cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                <tr>
                  <td style="background-color:#1a1a2e; border-radius:5px;">
                    <a href="${portalLink}"
                       style="display:inline-block; padding:13px 30px;
                              color:#ffffff; text-decoration:none;
                              font-size:14px; font-weight:bold;">
                      Complete Onboarding Now
                    </a>
                  </td>
                </tr>
              </table>

              <p style="font-size:14px; color:#444444; line-height:1.8; margin:0 0 20px;">
                If you face any difficulty or have questions, please write to us at
                <a href="mailto:${supportEmail}"
                   style="color:#1a1a2e; font-weight:bold;">${supportEmail}</a>.
                We are happy to help you.
              </p>

              <p style="font-size:14px; color:#444444; margin:0 0 2px;">Regards,</p>
              <p style="font-size:14px; color:#222222; font-weight:bold; margin:0;">
                HR Team
              </p>
              <p style="font-size:13px; color:#666666; margin:3px 0 0;">
                InnerWhispers Wellness LLP
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f0f0f0; padding:14px 36px;
                       border-top:1px solid #dddddd;">
              <p style="margin:0; font-size:11px; color:#999999; text-align:center;">
                This is a system-generated email from the InnerWhispers Internship Portal.
                Please do not reply directly to this email.
              </p>
            </td>
          </tr>

        </table>
        <!-- ── End Card ──────────────────────────────────────────── -->

      </td>
    </tr>
  </table>

</body>
</html>
  `.trim();

  return { subject, html };
}

module.exports = { onboardingPendingEmail };
