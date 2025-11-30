// Netlify Function: contact
// Sends an email via SendGrid. Simple honeypot check included.
// Environment variables required in Netlify site settings:
// - SENDGRID_API_KEY  (required)
// - TO_EMAIL          (required) - destination address for contact requests
// - FROM_EMAIL        (optional) - verified sender; if not set we use TO_EMAIL
//
// Note: This function uses the Fetch API (Node 18 runtime on Netlify supports it).
const SENDGRID_API = "https://api.sendgrid.com/v3/mail/send";

exports.handler = async function(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    const { name, role, notes, when, hp } = data;

    // Honeypot: if hp (hidden field) is filled, quietly treat as OK to avoid feedback to bots
    if (hp) {
      return { statusCode: 200, body: "OK" };
    }

    if (!name) {
      return { statusCode: 400, body: "Missing name" };
    }

    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const TO_EMAIL = process.env.TO_EMAIL;
    const FROM_EMAIL = process.env.FROM_EMAIL || TO_EMAIL;

    if (!SENDGRID_API_KEY || !TO_EMAIL) {
      console.error("Missing SENDGRID_API_KEY or TO_EMAIL env");
      return { statusCode: 500, body: "Email configuration missing" };
    }

    const plain = `Name: ${name}
Role: ${role || "(not specified)"}
Preferred: ${when || "(not specified)"}
Notes:
${notes || "(none)"}`;

    const payload = {
      personalizations: [{ to: [{ email: TO_EMAIL }], subject: `Intro Request from ${name} (${role || 'visitor'})` }],
      from: { email: FROM_EMAIL },
      content: [{ type: "text/plain", value: plain }]
    };

    const res = await fetch(SENDGRID_API, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${SENDGRID_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("SendGrid error", res.status, errText);
      return { statusCode: 502, body: `SendGrid error: ${res.status}` };
    }

    return { statusCode: 200, body: "OK" };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: "Server error" };
  }
};