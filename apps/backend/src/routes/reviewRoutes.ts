import {Router} from "express";
import {reviewController} from "../controllers/reviewControllers.js";
import { validateReviewBody } from "../validation/reviewValidation.js";
import { requireUser } from "../middleware/requireUser.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
export const reviewRoutes = Router();

reviewRoutes.get("/", reviewController.getAllReviews);

reviewRoutes.get("/:id", reviewController.getReviewById);

reviewRoutes.get("/me", requireUser, reviewController.getUserReviews);

reviewRoutes.post("/", requireUser, validateReviewBody, reviewController.addReview);

reviewRoutes.delete("/:id", requireAdmin, reviewController.deleteReview);