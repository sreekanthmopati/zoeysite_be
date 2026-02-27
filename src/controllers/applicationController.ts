import { Request, Response } from "express";

import { sendApplicationEmail ,sendTrackEmail} from "../services/applicationService";
import { PrismaClient } from "../../prisma/orm";

const prisma = new PrismaClient();


export const applyJobController = async (req: Request, res: Response) => {
  try {

    const { jobId, applicantEmail } = req.body;

    if (!jobId || !applicantEmail) {
       res.status(400).json({
        success: false,
        message: "Job ID and Applicant Email are required"
      });
      return;
    }

    if (!req.file) {
       res.status(400).json({
        success: false,
        message: "PDF resume is required"
      });
      return;
    }

    // 🔒 Fetch job from database (NOT from frontend)
    const job = await prisma.job.findUnique({
      where: { jobId: jobId }
    });

    if (!job) {
       res.status(404).json({
        success: false,
        message: "Job not found"
      });
      return;
    }

    await sendApplicationEmail(
      job.jobId,
      applicantEmail,
      job.description,
      req.file.buffer,
      req.file.originalname
    );

     res.status(200).json({
      success: true,
      message: "Application submitted successfully"
    });

  } catch (error) {
    console.error("Application Error:", error);

     res.status(500).json({
      success: false,
      message: "Failed to process application"
    });
  }
};






export const trackApplicationController = async (req: Request, res: Response) => {
  try {

    const { applicantEmail } = req.body;

    if (!applicantEmail) {
       res.status(400).json({
        success: false,
        message: "Applicant Email is required"
      });
      return;
    }

    await sendTrackEmail(applicantEmail);

     res.status(200).json({
      success: true,
      message: "Track request sent successfully"
    });

  } catch (error) {
    console.error("Track Error:", error);

     res.status(500).json({
      success: false,
      message: "Failed to process track request"
    });
  }
};