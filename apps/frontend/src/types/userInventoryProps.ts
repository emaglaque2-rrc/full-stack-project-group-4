import type { User } from "./user";
import type { Equipment } from "./equipment";

export interface UserInventoryProps {
    users: User[];
    equipment: Equipment[];
    isAdmin: boolean;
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