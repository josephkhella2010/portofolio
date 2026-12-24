/* const express = require("express");
const router = express.Router();
const SibApiV3Sdk = require("sib-api-v3-sdk");

SibApiV3Sdk.ApiClient.instance.authentications["api-key"].apiKey =
  process.env.BREVO_API_KEY;

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

router.post("/", async (req, res) => {
  const { name, email, subject } = req.body;

  if (!name || !email || !subject) {
    return res.status(400).json({ error: "Please fill all fields" });
  }

  try {
    await apiInstance.sendTransacEmail({
      sender: {
        name: "Portfolio Website",
        email: "josephkhella2030@gmail.com",
      },
      to: [{ email: process.env.USER_EMAIL }],
      replyTo: { email },
      subject: "New Form Submission",
      textContent: `Name: ${name}\nEmail: ${email}\nMessage: ${subject}`,
    });

    res.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    const brevoError = error.response?.text || error.message;
    console.error("Email - error:", brevoError);

    res.status(500).json({
      error: "Email failed to send",
      details: brevoError,
    });
  }
});
module.exports = router;
 */

const express = require("express");
const router = express.Router();
const SibApiV3Sdk = require("sib-api-v3-sdk");

// Brevo API configuration
SibApiV3Sdk.ApiClient.instance.authentications["api-key"].apiKey =
  process.env.BREVO_API_KEY;

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

// Prevent HTML injection
const escapeHtml = (value) => {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]
  );
};

// Send contact form email
router.post("/send-email", async (req, res) => {
  const { name, email, subject } = req.body;

  if (!name || !email || !subject) {
    return res.status(400).json({
      error: "Please fill all fields"
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: "Invalid email address"
    });
  }

  try {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(subject).replace(/\n/g, "<br>");

    await apiInstance.sendTransacEmail({
      sender: {
        name: "Portfolio Website",
        email: "josephkhella2014@gmail.com"
      },

      to: [
        {
          email: process.env.USER_EMAIL
        }
      ],

      replyTo: {
        email: email,
        name: name
      },

      subject: `New Portfolio Message from ${name}`,

      htmlContent: `
        <!DOCTYPE html>
        <html>
        <body style="
          margin: 0;
          padding: 30px 10px;
          background-color: #f4f4f5;
          font-family: Arial, sans-serif;
        ">

          <div style="
            max-width: 600px;
            margin: auto;
            background: #ffffff;
            border-radius: 12px;
            overflow: hidden;
          ">

            <div style="
              background: #18181b;
              padding: 30px;
              text-align: center;
            ">
              <h1 style="
                color: #ffffff;
                margin: 0;
                font-size: 24px;
              ">
                New Contact Message
              </h1>

              <p style="
                color: #a1a1aa;
                margin-bottom: 0;
              ">
                Portfolio Website
              </p>
            </div>

            <div style="padding: 30px;">

              <h2 style="color: #18181b;">
                Hello Joseph!
              </h2>

              <p style="
                color: #52525b;
                line-height: 1.6;
              ">
                You have received a new message
                from your portfolio contact form.
              </p>

              <div style="
                background: #f4f4f5;
                padding: 20px;
                border-radius: 8px;
                margin-top: 20px;
              ">

                <p>
                  <strong>Name:</strong><br>
                  ${safeName}
                </p>

                <p>
                  <strong>Email:</strong><br>
                  ${safeEmail}
                </p>

                <p>
                  <strong>Message:</strong><br>
                  ${safeMessage}
                </p>

              </div>

              <p style="
                color: #71717a;
                font-size: 14px;
                margin-top: 25px;
              ">
                You can reply directly to this email
                to contact the sender.
              </p>

            </div>

            <div style="
              background: #f4f4f5;
              padding: 20px;
              text-align: center;
              color: #71717a;
              font-size: 12px;
            ">
              © ${new Date().getFullYear()} Portfolio Website
            </div>

          </div>

        </body>
        </html>
      `,

      textContent: `
New Contact Message

Name: ${name}
Email: ${email}
Message: ${subject}
      `
    });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully"
    });
  } catch (error) {
    console.error("Brevo Error:", error.response?.text || error.message);

    return res.status(500).json({
      error: "Email failed to send"
    });
  }
});

module.exports = router;
