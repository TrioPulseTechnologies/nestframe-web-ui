import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      contact,
      company,
      service,
      message,
      propertyType,
      inquiryType,
    } = body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const fieldsList: string[] = [];

    if (inquiryType)
      fieldsList.push(`
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
            <strong style="color:#6b4f3a;">Inquiry Type</strong>
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;text-align:right;">
            ${inquiryType}
          </td>
        </tr>
      `);

    if (name)
      fieldsList.push(`
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
            <strong style="color:#6b4f3a;">Name</strong>
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;text-align:right;">
            ${name}
          </td>
        </tr>
      `);

    if (contact)
      fieldsList.push(`
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
            <strong style="color:#6b4f3a;">Contact</strong>
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;text-align:right;">
            ${contact}
          </td>
        </tr>
      `);

    if (company)
      fieldsList.push(`
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
            <strong style="color:#6b4f3a;">Source</strong>
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;text-align:right;">
            ${company}
          </td>
        </tr>
      `);

    if (service)
      fieldsList.push(`
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
            <strong style="color:#6b4f3a;">Project Type</strong>
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;text-align:right;">
            ${service}
          </td>
        </tr>
      `);

    if (propertyType)
      fieldsList.push(`
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
            <strong style="color:#6b4f3a;">Property Type</strong>
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;text-align:right;">
            ${propertyType}
          </td>
        </tr>
      `);

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
      </head>

      <body style="background:#f5f1ec;padding:30px;font-family:Arial,sans-serif;">
        <div
          style="
            max-width:650px;
            margin:auto;
            background:white;
            border-radius:20px;
            overflow:hidden;
            box-shadow:0 15px 40px rgba(0,0,0,0.08);
          "
        >

          <div
            style="
              background:#1b1713;
              color:white;
              padding:40px;
              text-align:center;
            "
          >
            <h1 style="margin:0;font-size:28px;">
              New Website Inquiry
            </h1>

            <p style="margin-top:10px;color:#d7c9bb;">
              Nestframe Interior Studio
            </p>
          </div>

          <div style="padding:35px;">

            <h2
              style="
                margin-top:0;
                color:#231d18;
              "
            >
              Lead Details
            </h2>

            <table
              style="
                width:100%;
                border-collapse:collapse;
              "
            >
              ${fieldsList.join("")}
            </table>

            ${
              message
                ? `
              <div
                style="
                  margin-top:30px;
                  padding:20px;
                  background:#f7f2eb;
                  border-radius:12px;
                "
              >
                <strong
                  style="
                    display:block;
                    margin-bottom:10px;
                    color:#6b4f3a;
                  "
                >
                  Message
                </strong>

                <p
                  style="
                    margin:0;
                    color:#5b4f44;
                    white-space:pre-wrap;
                    line-height:1.7;
                  "
                >
                  ${message
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")}
                </p>
              </div>
            `
                : ""
            }

          </div>

          <div
            style="
              background:#faf8f5;
              padding:20px;
              text-align:center;
              color:#8b7561;
              font-size:12px;
            "
          >
            Submitted from Nestframe Website
          </div>

        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Inquiry - ${
        inquiryType || propertyType || service || "Website Lead"
      }`,
      html,
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}