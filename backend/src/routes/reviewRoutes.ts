import {Router} from "express";
import {reviewController} from "../controllers/reviewControllers.js";
import { validateReviewBody } from "../validation/reviewValidation.js";
export const reviewRoutes = Router();

reviewRoutes.get("/", reviewController.getAllReviews);

reviewRoutes.get("/:id", reviewController.getReviewById);

reviewRoutes.post("/", validateReviewBody, reviewController.addReview);

reviewRoutes.delete("/:id", reviewController.deleteReview);