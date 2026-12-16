import type { User } from '../types/user'

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const endpoint = `${baseUrl}/api/users`;

async function readJson<T>(response:Response): Promise<T> {
    if (!response.ok) {
        throw new Error(`API error:${response.status}`);
    }

    return (await response.json()) as T;
}

export const userRepository = {
    //Gets all users
    async getUsers(token:string): Promise<User[]> {
        const response = await fetch(endpoint, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
        });

        return await readJson<User[]>(response);
    },

    //Gets user by Id
    async getUserById(userId: User['userId'], token: string): Promise<User | undefined> {
        const response = await fetch(`${endpoint}/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.status === 404) {
            return undefined;
        }

        return await readJson<User>(response);
    },

    //Create a new user
    async createUser(newUser: User, token: string): Promise<User[]> {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(newUser),
        });

        await readJson<User>(response);
        return this.getUsers(token);
    },

    //Update user by Id
    async updateUser(updatedUser: User, token: string): Promise<User[]> {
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

        await readJson<User>(response);
        return this.getUsers(token);
    },

    //Delete a user's rental
    async deleteRental(userId: User["userId"],rentalId: number,token: string): Promise<User[]> {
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