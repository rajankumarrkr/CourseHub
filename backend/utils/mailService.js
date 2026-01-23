const sgMail = require('@sendgrid/mail');

if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

const sendOTPEmail = async (email, otp) => {
    if (!process.env.SENDGRID_API_KEY) {
        console.warn('SENDGRID_API_KEY not set. OTP for', email, 'is:', otp);
        return;
    }

    const msg = {
        to: email,
        from: process.env.SENDGRID_FROM_EMAIL, // Must be verified in SendGrid
        subject: 'Your Password Reset OTP - Coursify',
        html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #4F46E5; text-align: center;">Coursify Password Reset</h2>
        <p>Hello,</p>
        <p>You requested a password reset. Please use the following 6-digit OTP to proceed:</p>
        <div style="background: #f3f4f6; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
          <h1 style="margin: 0; letter-spacing: 5px; color: #111827;">${otp}</h1>
        </div>
        <p>This OTP will expire in <strong>10 minutes</strong>.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #6b7280; text-align: center;">&copy; 2025 Coursify Learning Platform. All rights reserved.</p>
      </div>
    `,
    };

    try {
        await sgMail.send(msg);
    } catch (error) {
        console.error('SendGrid Error:', error.response?.body || error.message);
        throw new Error('Failed to send verification email');
    }
};

module.exports = { sendOTPEmail };
