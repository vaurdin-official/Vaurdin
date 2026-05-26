import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";

// Create transporter configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  service: string;
  message: string;
}

// Email template for admin notification
const adminEmailTemplate = (data: ContactFormData) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2 style="color: #4f6ef7; margin-bottom: 20px;">New Contact Form Submission</h2>
  
  <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
    <p><strong>First Name:</strong> ${data.firstName}</p>
    <p><strong>Last Name:</strong> ${data.lastName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Company:</strong> ${data.company || "Not provided"}</p>
    <p><strong>Service Interested In:</strong> ${data.service}</p>
    <p><strong>Message:</strong></p>
    <p style="white-space: pre-wrap; background-color: white; padding: 10px; border-radius: 5px;">${data.message}</p>
  </div>
  
  <p style="color: #666; font-size: 12px;">
    This is an automated message from your contact form at vaurdin.in
  </p>
</div>
`;

// Email template for user confirmation
const userEmailTemplate = (firstName: string) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2 style="color: #4f6ef7; margin-bottom: 20px;">Thank You for Reaching Out!</h2>
  
  <p>Hi ${firstName},</p>
  
  <p style="line-height: 1.6; margin-bottom: 15px;">
    Thank you for contacting Vaurdin. We've received your message and appreciate you taking the time to get in touch with us.
  </p>
  
  <p style="line-height: 1.6; margin-bottom: 15px;">
    Our team will review your inquiry and get back to you as soon as possible, typically within 24 hours during business hours.
  </p>
  
  <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
    <h3 style="color: #333; margin-top: 0;">What's Next?</h3>
    <ul style="color: #666; line-height: 1.8;">
      <li>We'll review your project details</li>
      <li>Our team will discuss potential solutions</li>
      <li>We'll reach out with next steps and a proposal</li>
    </ul>
  </div>
  
  <p style="line-height: 1.6; margin-bottom: 15px;">
    In the meantime, feel free to check out our portfolio or services page to learn more about what we do.
  </p>
  
  <p style="line-height: 1.6; margin-bottom: 15px;">
    <strong>Contact Information:</strong><br>
    Email: vaurdin@gmail.com<br>
    Phone: +91 8796091105<br>
    Website: https://vaurdin.in
  </p>
  
  <p style="color: #4f6ef7; line-height: 1.6;">
    Best regards,<br>
    <strong>The Vaurdin Team</strong>
  </p>
  
  <hr style="border: none; border-top: 1px solid #ddd; margin-top: 30px; margin-bottom: 15px;">
  
  <p style="color: #999; font-size: 12px; margin: 0;">
    This is an automated response. For immediate inquiries, please call us at +91 8796091105
  </p>
</div>
`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, company, service, message }: ContactFormData = body;

    // Validation
    if (!firstName || !lastName || !email || !service || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const data: ContactFormData = {
      firstName,
      lastName,
      email,
      company,
      service,
      message,
    };

    // Send both emails concurrently
    await Promise.all([
      // Send email to admin
      transporter.sendMail({
        from: `"Vaurdin" <${process.env.GMAIL_USER}>`,
        to: process.env.ADMIN_EMAIL || "vaurdin@gmail.com",
        subject: `New Contact Form Submission from ${firstName} ${lastName}`,
        html: adminEmailTemplate(data),
        replyTo: email,
      }),
      
      // Send confirmation email to user
      transporter.sendMail({
        from: `"Vaurdin" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: "Thank You for Contacting Vaurdin!",
        html: userEmailTemplate(firstName),
      })
    ]);

    return NextResponse.json(
      { success: true, message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later.", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
