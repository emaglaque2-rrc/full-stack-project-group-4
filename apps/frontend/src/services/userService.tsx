import { userRepository } from "../repositories/userRepo";
import type { User } from "../types/user";

// The service handles the business logic for user operations.
export const userService = {
    // Get all users (admin only)
    async getUsers(token: string): Promise<User[]> {
        return userRepository.getUsers(token);
    },

    // Create or sync the authenticated user's profile
    async createUser(newUser: User, token: string): Promise<User> {
        return userRepository.createUser(newUser, token);
    },

    // Update the authenticated user's profile
    async updateUser(updatedUser: User, token: string): Promise<User> {
        return userRepository.updateUser(updatedUser, token);
    },

    // Creates a rental and assigns equipment to a user only for admin
    async createRental(userId: User["userId"],equipmentId: number,dateRented: string,token: string
    ): Promise<void> {
        return userRepository.createRental(
            userId,
            equipmentId,
            dateRented,
            token
        );
    },

    // Remove one rental only for admin 
    async deleteRental(userId: User["userId"],rentalId: number,token: string
    ): Promise<User[]> {
        return userRepository.deleteRental(userId, rentalId, token);
    }
};
