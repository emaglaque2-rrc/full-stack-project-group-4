import type { User } from "./user";
import type { Equipment } from "./equipment";

export interface UserPageProps {
    users: User[];
    equipment?: Equipment[];
    updateUser: (updatedUser: User) => Promise<User[]>;
    removeRental: (
        userId: User["userId"],
        rentalId: number
    ) => Promise<User[]>;
    createRental: (
        userId: User["userId"],
        equipmentId: number,
        dateRented: string
    ) => Promise<User[]>;
}