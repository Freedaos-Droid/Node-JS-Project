// email-sender.js
const nodemailer = require("nodemailer");

// Replace with your email service & credentials
let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "freedaos@gmail.com",   // replace with your email
    pass: "11111111" // replace with your password or app password
  },
});

let mailOptions = {
  from: "freedaos@gmail.com",
  to: "receiver_email@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent using Node.js and Nodemailer!",
};

transporter.sendMail(mailOptions, function (error, info) {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Email sent: " + info.response);
  }
});
