import express from "express";
import {
  fetchAllJobs,
  fetchJobById,
  createJob,
  updateJob,
  deleteJob
} from "../controllers/jobController";

const router = express.Router();

// Public routes
router.get("/", fetchAllJobs);
router.get("/:id", fetchJobById);

// Admin routes (we'll protect later)
router.post("/", createJob);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

export default router;
