
import { useState, useEffect } from "react";
import { useAuth, useUser } from "@clerk/react";
import type { User } from "../types/user";
import { userService } from "../services/userService";
import { useIsAdmin } from "./useIsAdmin";

function useUsers() {
    const { getToken, isLoaded, isSignedIn } = useAuth();
    const { user: clerkUser, isLoaded: clerkUserLoaded } = useUser();
    const isAdmin = useIsAdmin();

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

    // Loads users according to the signed-in user's role
    async function loadUsers() {
        if (!isLoaded || !clerkUserLoaded) return;

        if (!isSignedIn || !clerkUser) {
            setUsers([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setErrorMessage("");

            const token = await getRequiredToken();

            if (isAdmin) {
                const loadedUsers = await userService.getUsers(token);
                setUsers(loadedUsers);
            } else {
                // Sync the current Clerk user's profile with the database
                const profile: User = {
                    userId: 0,
                    firstName: clerkUser.firstName || "",
                    lastName: clerkUser.lastName || "",
                    userEmail:
                        clerkUser.primaryEmailAddress?.emailAddress || "",
                    rentals: [],
                };

                if (!profile.firstName || !profile.userEmail) {
                    throw new Error("Your Clerk profile is missing required information.");
                }

                const savedUser = await userService.createUser(profile, token);

                // Regular users only receive their own profile
                setUsers([savedUser]);
            }
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to load users."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        void loadUsers();
    }, [isLoaded, clerkUserLoaded, isSignedIn, isAdmin, clerkUser?.id]);

    // Creates or syncs the current authenticated user's profile
    async function createUser(newUser: User): Promise<User[]> {
        const token = await getRequiredToken();
        const savedUser = await userService.createUser(newUser, token);

        setUsers((previousUsers) => {
            const exists = previousUsers.some(
                (user) => user.userId === savedUser.userId
            );

            return exists
                ? previousUsers.map((user) =>
                    user.userId === savedUser.userId ? savedUser : user
                )
                : [...previousUsers, savedUser];
        });

        return users;
    }

    // Updates the authenticated user's own profile
    async function updateUser(updatedUser: User): Promise<User[]> {
        const token = await getRequiredToken();
        const savedUser = await userService.updateUser(updatedUser, token);

        setUsers((previousUsers) =>
            previousUsers.map((user) =>
                user.userId === savedUser.userId ? savedUser : user
            )
        );

        return users;
    }

    // Creates a rental and assigns equipment to a user only for admin
    async function createRental(userId: User["userId"],equipmentId: number,dateRented: string
    ): Promise<User[]> {
        if (!isAdmin) {
            throw new Error("Only administrators can create rentals.");
        }

        const token = await getRequiredToken();

        await userService.createRental(
            userId,
            equipmentId,
            dateRented,
            token
        );

        const updatedUsers = await userService.getUsers(token);
        setUsers(updatedUsers);

        return updatedUsers;
    }

    // Removes a rental (admin only)
    async function removeRental(
        userId: User["userId"],
        rentalId: number
    ): Promise<User[]> {
        if (!isAdmin) {
            throw new Error("Only administrators can delete rentals.");
        }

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
        createRental,
        removeRental,
        reloadUsers: loadUsers,
    };
}

export default useUsers;
