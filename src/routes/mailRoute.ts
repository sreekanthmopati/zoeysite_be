import express from "express";
import { testMailController } from "../controllers/mailController";

const router = express.Router();

router.get("/", testMailController);

export default router;