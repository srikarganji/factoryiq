const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Verify connection configuration on startup
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter.verify((error, success) => {
        if (error) {
            console.error("Nodemailer Startup Verification Failed (Check credentials/network/app password):", error);
        } else {
            console.log("SMTP Server Connection Verified. Ready to send emails.");
        }
    });
} else {
    console.warn("EMAIL_USER or EMAIL_PASS not found in environment variables. Email services will likely fail.");
}

const sendOTPEmail = async (email, otpCode) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error("Server configuration error: Email credentials missing in environment variables.");
    }

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP Verification Code",
        text: `Your OTP is ${otpCode}. It will expire in 5 minutes.`
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`OTP Email successfully sent to ${email}`);
        return true;
    } catch (error) {
        console.error("Detailed Nodemailer Send Error:", error);

        console.log("Retrying OTP email send...");
        try {
            await transporter.sendMail(mailOptions);
            console.log(`OTP Email successfully sent to ${email} after retry.`);
            return true;
        } catch (retryError) {
            console.error("Nodemailer Retry Send Error:", retryError);
            throw new Error("Failed to send OTP email after retry.");
        }
    }
};

module.exports = { sendOTPEmail };
