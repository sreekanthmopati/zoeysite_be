import { Request, Response, NextFunction } from "express";
import * as JobService from "../services/JobService";

/* =========================
   GET ALL JOBS
========================= */
export const fetchAllJobs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobs = await JobService.getAllJobs();

    res.status(200).json({
      success: true,
      data: jobs
    });
  }catch (error) {
    console.error("Fetch All Jobs Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs"
    });
  }
};

/* =========================
   GET JOB BY ID
========================= */
export const fetchJobById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
       res.status(400).json({
        success: false,
        message: "Invalid job ID"
      });
      return;
    }

    const job = await JobService.getJobById(id);

    if (!job) {
       res.status(404).json({
        success: false,
        message: "Job not found"
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: job
    });
  }catch (error) {
    console.error("Fetch Job By ID Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch job"
    });
  }
};

/* =========================
   CREATE JOB
========================= */
export const createJob = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      jobId,
      title,
      location,
      type,
      category,
      department,
      experience,
      description,
      status,
      postedDate,
      closeDate
    } = req.body;

    const job = await JobService.createJob({
      jobId,
      title,
      location,
      type,
      category,
      department,
      experience,
      description,
      status,
      postedDate: new Date(postedDate),
      closeDate: new Date(closeDate)
    });

    res.status(201).json({
      success: true,
      data: job
    });
  } catch (error) {
    console.error("Create Job Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create job"
    });
  }
};

/* =========================
   UPDATE JOB
========================= */
export const updateJob = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
       res.status(400).json({
        success: false,
        message: "Invalid job ID"
      });
      return;
    }

    const updatedJob = await JobService.updateJob(id, req.body);

    res.status(200).json({
      success: true,
      data: updatedJob
    });
  } catch (error) {
    console.error("Update Job Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update job"
    });
  }
};

/* =========================
   DELETE JOB
========================= */
export const deleteJob = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
       res.status(400).json({
        success: false,
        message: "Invalid job ID"
      });
      return;
    }

    await JobService.deleteJob(id);

    res.status(200).json({
      success: true,
      message: "Job deleted successfully"
    });
  } catch (error) {
    console.error("Delete Job Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete job"
    });
  }
};

