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

// Create a new user
router.post("/", validateCreateUser, userController.createUser);

// Authenticated user: Update an existing user
router.put("/:id", requireUser, validateUpdateUser, userController.updateUser);

// Admin: Delete a specific rental
router.delete(
    "/:userId/rentals/:rentalId",
    requireAdmin,
    userController.deleteRental
);

export default router;
