import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import { userService } from "../services/userService.js";

// Get all users: admin access enforced by route middleware
const getAllUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error retrieving users:", error);
        res.status(500).json({
            message: "Error retrieving users."
        });
    }
};

// Get user by ID: users can only access their own information
const getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId: clerkUserId } = getAuth(req);

        if (!clerkUserId) {
            res.status(401).json({ message: "Unauthorized. Please sign in." });
            return;
        }

        const userId = Number(req.params.id);

        if (isNaN(userId)) {
            res.status(400).json({ message: "Invalid user ID." });
            return;
        }

        const currentUser = await userService.getUserByClerkId(clerkUserId);

        if (!currentUser) {
            res.status(404).json({ message: "User not found." });
            return;
        }

        if (currentUser.userId !== userId) {
            res.status(403).json({
                message: "You are not authorized to view this user."
            });
            return;
        }

        res.status(200).json(currentUser);
    } catch (error) {
        console.error("Error retrieving user:", error);
        res.status(500).json({
            message: "Error retrieving user."
        });
    }
};

// Create or update user using Clerk ID
const createUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId: clerkUserId } = getAuth(req);

        if (!clerkUserId) {
            res.status(401).json({ message: "Unauthorized. Please sign in." });
            return;
        }

        const { firstName, lastName, userEmail } = req.body;

        if (!firstName || !userEmail) {
            res.status(400).json({
                message: "First name and email are required."
            });
            return;
        }

        const user = await userService.upsertUserByClerkId(clerkUserId, {
            firstName,
            lastName: lastName ?? null,
            userEmail
        });

        res.status(200).json(user);
    } catch (error) {
        console.error("Error creating or updating user:", error);

        if (
            error instanceof Error &&
            error.message.includes("Unique constraint")
        ) {
            res.status(409).json({
                message: "A user with this email already exists."
            });
            return;
        }

        res.status(500).json({
            message: "Error creating or updating user."
        });
    }
};

// Update user: users can only update their own information
const updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId: clerkUserId } = getAuth(req);

        if (!clerkUserId) {
            res.status(401).json({ message: "Unauthorized. Please sign in." });
            return;
        }

        const userId = Number(req.params.id);

        if (isNaN(userId)) {
            res.status(400).json({ message: "Invalid user ID." });
            return;
        }

        const currentUser = await userService.getUserByClerkId(clerkUserId);

        if (!currentUser) {
            res.status(404).json({ message: "User not found." });
            return;
        }

        if (currentUser.userId !== userId) {
            res.status(403).json({
                message: "You are not authorized to update this user."
            });
            return;
        }

        const updatedUser = await userService.updateUser({
            userId: currentUser.userId,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            userEmail: req.body.userEmail
        });

        if (!updatedUser) {
            res.status(404).json({ message: "User not found." });
            return;
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        console.error("Error updating user:", error);

        if (
            error instanceof Error &&
            error.message.includes("already exists")
        ) {
            res.status(409).json({ message: error.message });
            return;
        }

        res.status(500).json({
            message: "Error updating user."
        });
    }
};

// Create a rental: admin access enforced by route middleware
const createRental = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = Number(req.params.userId);
        const { equipmentId, dateRented } = req.body;

        if (isNaN(userId) || !Number.isInteger(userId)) {
            res.status(400).json({ message: "Invalid user ID." });
            return;
        }

        if (!Number.isInteger(equipmentId) || equipmentId <= 0) {
            res.status(400).json({ message: "Invalid equipment ID." });
            return;
        }

        if (!dateRented || isNaN(Date.parse(dateRented))) {
            res.status(400).json({ message: "A valid rental date is required." });
            return;
        }

        const user = await userService.getUserById(userId);

        if (!user) {
            res.status(404).json({ message: "User not found." });
            return;
        }

        const rental = await userService.createRental(
            userId,
            equipmentId,
            dateRented
        );

        res.status(201).json(rental);
    } catch (error) {
        console.error("Error creating rental:", error);
        res.status(500).json({
            message: "Unable to create rental."
        });
    }
};

// Delete a rental: admin access enforced by route middleware
const deleteRental = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = Number(req.params.userId);
        const rentalId = Number(req.params.rentalId);

        if (isNaN(userId) || isNaN(rentalId)) {
            res.status(400).json({
                message: "Invalid user or rental ID."
            });
            return;
        }

        const result = await userService.deleteRental(userId, rentalId);

        if (!result) {
            res.status(404).json({
                message: "User or rental not found."
            });
            return;
        }

        res.status(200).json({
            message: "Rental deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting rental:", error);
        res.status(500).json({
            message: "Error deleting rental."
        });
    }
};

export default {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    createRental,
    deleteRental
};
