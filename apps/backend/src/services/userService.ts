import { userRepository } from '../repositories/userRepository.js';
import type { User, UserInput } from '../types/users.js';

// Validating that the user email does not exist before creating one
async function validateUserEmail(
    userEmail: string,
    userId?: number
): Promise<void> {
    const users = await userRepository.getAllUsers();

    const existingUser = users.find(
        (user: User) =>
            user.userEmail === userEmail &&
            user.userId !== userId
    );

    if (existingUser) {
        throw new Error("A user with this email already exists.");
    }
}

export const userService = {

    // Get all users
    async getAllUsers(): Promise<User[]> {
        return await userRepository.getAllUsers();
    },

    // Get user by ID
    async getUserById(userId: number): Promise<User | null> {
        return await userRepository.getById(userId);
    },

    // Get user by Clerk ID
    async getUserByClerkId(clerkUserId: string): Promise<User | null> {
        return await userRepository.getByClerkId(clerkUserId);
    },

    // Create or update a user using Clerk ID
    async upsertUserByClerkId(clerkUserId: string, userInput: Pick<UserInput, "firstName" | "lastName" | "userEmail">
    ): Promise<User> {
        return await userRepository.upsertByClerkId(
            clerkUserId,
            userInput
        );
    },

    // Create a new user
    async createUser(newUser: UserInput): Promise<User> {
        await validateUserEmail(newUser.userEmail);

        return userRepository.add(newUser);
    },

    // Update user by ID
    async updateUser(
        updatedUser: Pick<User, "userId" | "firstName" | "lastName" | "userEmail">
    ): Promise<User | null> {
        await validateUserEmail(
            updatedUser.userEmail,
            updatedUser.userId
        );

        return userRepository.update(
            updatedUser.userId,
            {
                firstName: updatedUser.firstName,
                lastName: updatedUser.lastName,
                userEmail: updatedUser.userEmail
            }
        );
    },

    // admin to create a rental and assign equipment to a user 
    async createRental(
        userId: number,
        equipmentId: number,
        dateRented: string
    ) {
        return await userRepository.createRental(
            userId,
            equipmentId,
            dateRented
        );
    },

    // Delete a specific rental
    async deleteRental(
        userId: number,
        rentalId: number
    ): Promise<boolean> {
        return userRepository.deleteRental(userId, rentalId);
    }
};
