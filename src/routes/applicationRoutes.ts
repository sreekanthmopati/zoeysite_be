import express from "express";
import multer from "multer";
import { applyJobController, trackApplicationController} from "../controllers/applicationController";

const router = express.Router();

// Store file in memory (not disk)
const storage = multer.memoryStorage();

// PDF only filter
const fileFilter = (
  req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

router.post("/apply", upload.single("resume"), applyJobController);
router.post("/track", trackApplicationController);

export default router;