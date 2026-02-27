import express, { Request, Response, NextFunction } from "express";
import dotenv from 'dotenv';
import sessionRoutes from "./routes/SessionRoute";
import jobRoutes from "./routes/jobRoutes"
import mailRoutes from "./routes/mailRoute"
import applicationRoutes from "./routes/applicationRoutes"
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import path from "path";









dotenv.config();
// const cors = require("cors");

const app = express();
// app.use(cors());

// Trust proxy (important for Render/VPS behind proxy)
app.set("trust proxy", 1);

// Security headers
app.use(helmet());

// JSON parser
app.use(express.json());

// CORS Configuration
const allowedOrigins =
  process.env.NODE_ENV === "production"
    ? [
        "https://zoeysemiconductors.com",
        "https://www.zoeysemiconductors.com",
        "https://careers.zoeysemiconductors.com"
      ]
    : ["http://localhost:3000", "http://localhost:5500", "http://127.0.0.1:5500"];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);


const PORT = process.env.PORT || 5000;


console.log("Registering routes...");



app.use("/auth", sessionRoutes);
app.use("/jobs", jobRoutes);
app.use("/mail", mailRoutes);
app.use("/applications",applicationRoutes)

// app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));






app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err); // Logs error to console

  res.status(err.status || 500).json({
    message: err.message || "Something went wrong",
  });
});

app.get('/check', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

























