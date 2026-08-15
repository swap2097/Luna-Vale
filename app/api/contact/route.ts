import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const {
        name,
        email,
        project,
        budget,
        message,
        } = body;

        // Basic validation
        if (!name || !email || !project || !message) {
        return NextResponse.json(
            {
            success: false,
            message: "Please complete all required fields.",
            },
            { status: 400 }
        );
        }

        if (!process.env.RESEND_API_KEY) {
        console.error("RESEND_API_KEY is missing.");

        return NextResponse.json(
            {
            success: false,
            message: "Email service is not configured.",
            },
            { status: 500 }
        );
        }

        if (!process.env.CONTACT_EMAIL) {
        console.error("CONTACT_EMAIL is missing.");

        return NextResponse.json(
            {
            success: false,
            message: "Contact email is not configured.",
            },
            { status: 500 }
        );
        }

        const { data, error } = await resend.emails.send({
        from: "Luna Vale Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_EMAIL],
        replyTo: email,
        subject: `New Luna Vale inquiry from ${name}`,
        html: `
            <!DOCTYPE html>
            <html>
            <body style="margin:0;padding:0;background:#f5f1eb;font-family:Arial,sans-serif;color:#111;">
                <div style="max-width:650px;margin:40px auto;background:#ffffff;padding:40px;">

                <p style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#777;">
                    Luna Vale Website
                </p>

                <h1 style="font-family:Georgia,serif;font-size:38px;font-weight:400;margin:25px 0;">
                    New project inquiry
                </h1>

                <div style="border-top:1px solid #ddd;margin-top:30px;padding-top:25px;">

                    <p>
                    <strong>Name</strong><br />
                    ${escapeHtml(name)}
                    </p>

                    <p>
                    <strong>Email</strong><br />
                    ${escapeHtml(email)}
                    </p>

                    <p>
                    <strong>Project</strong><br />
                    ${escapeHtml(project)}
                    </p>

                    <p>
                    <strong>Budget</strong><br />
                    ${escapeHtml(budget || "Not specified")}
                    </p>

                    <p>
                    <strong>Message</strong><br />
                    ${escapeHtml(message).replace(/\n/g, "<br />")}
                    </p>

                </div>

                <div style="border-top:1px solid #ddd;margin-top:35px;padding-top:20px;">
                    <p style="font-size:12px;color:#888;">
                    Reply directly to this email to respond to ${escapeHtml(name)}.
                    </p>
                </div>

                </div>
            </body>
            </html>
        `,
        });

        if (error) {
        console.error("Resend error:", error);

        return NextResponse.json(
            {
            success: false,
            message: "Unable to send your inquiry right now.",
            },
            { status: 500 }
        );
        }

        return NextResponse.json({
        success: true,
        message: "Your inquiry has been sent.",
        id: data?.id,
        });
    } catch (error) {
        console.error("Contact API error:", error);

        return NextResponse.json(
        {
            success: false,
            message: "Something went wrong. Please try again.",
        },
        { status: 500 }
        );
    }
    }

    function escapeHtml(value: string) {
    return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}