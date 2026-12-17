import type { User } from '../types/user';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const endpoint = `${baseUrl}/api/users`;

async function readJson<T>(response: Response): Promise<T> {
    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    return (await response.json()) as T;
}

export const userRepository = {
    // Gets all users (admin only)
    async getUsers(token: string): Promise<User[]> {
        const response = await fetch(endpoint, {
            headers: {
                Authorization: `Bearer ${token}`
            },
        });

        return readJson<User[]>(response);
    },

    // Gets user by ID (own profile)
    async getUserById(userId: User['userId'], token: string): Promise<User | undefined> {
        const response = await fetch(`${endpoint}/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.status === 404) {
            return undefined;
        }

        return readJson<User>(response);
    },

    // Creates or syncs the authenticated user's profile
    async createUser(newUser: User, token: string): Promise<User> {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                userEmail: newUser.userEmail,
            }),
        });

        return readJson<User>(response);
    },

    // Updates the authenticated user's profile
    async updateUser(updatedUser: User, token: string): Promise<User> {
        const response = await fetch(`${endpoint}/${updatedUser.userId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                firstName: updatedUser.firstName,
                lastName: updatedUser.lastName,
                userEmail: updatedUser.userEmail,
            }),
        });

        return readJson<User>(response);
    },

    // Creates a rental and assigns equipment to a user only for admin
    async createRental(
        userId: User["userId"],
        equipmentId: number,
        dateRented: string,
        token: string
    ): Promise<void> {
        const response = await fetch(`${endpoint}/${userId}/rentals`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                equipmentId,
                dateRented,
            }),
        });

        await readJson(response);
    },

    // Deletes a rental (admin only)
    async deleteRental(userId: User["userId"], rentalId: number, token: string): Promise<User[]> {
        const response = await fetch(
            `${endpoint}/${userId}/rentals/${rentalId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        return this.getUsers(token);
    },
};
