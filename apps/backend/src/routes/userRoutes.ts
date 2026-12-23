import { Router } from "express";
import userController from "../controllers/userController.js";
import { validateCreateUser, validateUpdateUser } from "../validations/userValidation.js";
import { requireUser } from "../middleware/requireUser.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

// Admin: Get all users
router.get("/", requireAdmin, userController.getAllUsers);

// Authenticated user: Get user by ID
router.get("/:id", requireUser, userController.getUserById);

// Authenticated user: creates the profile
router.post("/", requireUser, validateCreateUser, userController.createUser);

// Authenticated user: Update an existing user
router.put("/:id", requireUser, validateUpdateUser, userController.updateUser);

// Admin: Add equipment to a user's rental
router.post("/:userId/rentals", requireAdmin, userController.createRental);

// Admin: Delete a specific rental
router.delete(
    "/:userId/rentals/:rentalId",
    requireAdmin,
    userController.deleteRental
);

export default router;
