// This is the custom hook that manages user data and connects the service to React components. 
// It calls the user service to load, create, update and remove rentals. 
// Manages the loading state and error messages, and updates the React state when the 
//user data changes
// The hook returns the data and functions so components such as APP.tsx can use them without 
//handling the service calls directly.

import { useState, useEffect } from "react";
import { useAuth } from "@clerk/react";
import type { User } from "../types/user";
import { userService } from "../services/userService";

function useUsers() {
    const { getToken, isLoaded, isSignedIn } = useAuth();

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    // Gets the Clerk session token
    async function getRequiredToken(): Promise<string> {
        const token = await getToken();

        if (!token) {
            throw new Error("Unable to retrieve authentication token.");
        }

        return token;
    }

    // Loads users from the backend
    async function loadUsers() {
        if (!isLoaded) return;

        if (!isSignedIn) {
            setUsers([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setErrorMessage("");

            const token = await getRequiredToken();
            const loadedUsers = await userService.getUsers(token);

            setUsers(loadedUsers);
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to load users"
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        void loadUsers();
    }, [isLoaded, isSignedIn]);

    // Creates a user
    async function createUser(newUser: User): Promise<User[]> {
        const token = await getRequiredToken();
        const updatedUsers = await userService.createUser(newUser, token);

        setUsers(updatedUsers);
        return updatedUsers;
    }

    // Updates a user
    async function updateUser(updatedUser: User): Promise<User[]> {
        const token = await getRequiredToken();
        const updatedUsers = await userService.updateUser(updatedUser, token);

        setUsers(updatedUsers);
        return updatedUsers;
    }

    // Removes a rental
    async function removeRental(
        userId: User["userId"],
        rentalId: number
    ): Promise<User[]> {
        const token = await getRequiredToken();
        const updatedUsers = await userService.deleteRental(
            userId,
            rentalId,
            token
        );

        setUsers(updatedUsers);
        return updatedUsers;
    }

    return {
        users,
        setUsers,
        loading,
        errorMessage,
        createUser,
        updateUser,
        removeRental,
        reloadUsers: loadUsers,
    };
}

export default useUsers;
