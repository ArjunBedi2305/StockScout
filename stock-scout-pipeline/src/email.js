// Stage 4: Send a single digest email for all material alerts in this run.

export async function sendAlertDigest(alerts) {
  if (alerts.length === 0) {
    console.log("[email] No material alerts to send.");
    return;
  }

  // TODO: Send formatted HTML email via Resend / Nodemailer / Gmail API
  console.log(`[email] Sending digest with ${alerts.length} alert(s) to ${process.env.ALERT_EMAIL_TO}...`);
}
