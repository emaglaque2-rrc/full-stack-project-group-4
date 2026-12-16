import "dotenv/config";
import express from "express";
import cors from "cors";
import type {Request,Response,NextFunction} from "express";
import userRoutes from "./routes/userRoutes.js";
import equipmentRoutes from "./routes/equipmentRoutes.js";
import { clerkMiddleware } from "@clerk/express";
import { reviewRoutes } from "./routes/reviewRoutes.js";
const app = express();

app.use((req, _res, next) => {
  console.log("Incoming request:", req.method, req.url);
  console.log("Request origin:", req.headers.origin);
  next();
});

const frontendUrl = process.env.FRONTEND_URL;

if (!frontendUrl) {
  throw new Error("FRONTEND_URL is required");
}

if (!process.env.CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY) {
  throw new Error("CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY are required");
}

app.use(cors({origin: frontendUrl}));

// Verifies Clerk session tokens and makes authentication
// information available to subsequent middleware and route handlers.
app.use(
  clerkMiddleware({
    authorizedParties: [frontendUrl],
  })
);

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/reviews", reviewRoutes);

// Central error handler
app.use((
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(error);
  res.status(500).json({
    error: "Unexpected server error"
  });
});

export default app;