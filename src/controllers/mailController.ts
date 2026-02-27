import { Request, Response } from "express";
import { transporter } from "../services/mailService";

// export const testMailController = async (req: Request, res: Response) => {
//   try {
//     await transporter.sendMail({
//       from: process.env.EMAIL_FROM,
//       to: process.env.EMAIL_USER,
//       subject: "Zoey Careers SMTP Test",
//       text: "SMTP configuration is working correctly."
//     });

   

//     res.status(200).json({
//       success: true,
//       message: "Test email sent successfully."
//     });

//   } catch (error) {
//     console.error("SMTP Test Error:", error);

//     res.status(500).json({
//       success: false,
//       message: "Failed to send test email."
//     });
//   }
// };






export const testMailController = async (req: Request, res: Response) => {
  try {

    // 🚨 TEMPORARY DEBUG (REMOVE AFTER CHECKING)
    console.log("==== SMTP PASSWORD DEBUG ====");
    console.log("EMAIL_USER:", process.env.EMAIL_USER);
    console.log("EMAIL_PASS RAW VALUE:", process.env.EMAIL_PASS);
    console.log("PASSWORD LENGTH:", process.env.EMAIL_PASS?.length);
    console.log("=============================");

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_USER,
      subject: "Zoey Careers SMTP Test",
      text: "SMTP configuration is working correctly."
    });

    res.status(200).json({
      success: true,
      message: "Test email sent successfully."
    });

  } catch (error) {
    console.error("Test Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send test email."
    });
  }
};