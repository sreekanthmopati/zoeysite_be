import { transporter } from "./mailService";


export const sendApplicationEmail = async (
  jobId: string,
  applicantEmail: string,
  jobDescription: string,
  fileBuffer: Buffer,
  originalName: string
) => {

  const mailBody = `
Email: ${applicantEmail}

Job description:
${jobDescription}
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_USER,
    subject: jobId, // Subject = jobId
    text: mailBody,
    attachments: [
      {
        filename: originalName,
        content: fileBuffer
      }
    ]
  });
};




export const sendTrackEmail = async (applicantEmail: string) => {

  const mailBody = `
Email: ${applicantEmail}
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_USER,
    subject: "track", // EXACT subject as requested
    text: mailBody
  });
};