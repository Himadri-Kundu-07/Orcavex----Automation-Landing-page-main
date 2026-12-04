import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_FROM,
    pass: process.env.MAIL_APP_PASS,
  },
})

export async function sendMail(subject: string, html: string) {
  await transporter.sendMail({
    from: `"Orcavex" <${process.env.MAIL_FROM}>`,
    to: process.env.MAIL_TO,
    subject,
    html,
  })
}
