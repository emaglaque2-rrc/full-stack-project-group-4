// interface for both user and rentals they will rent 

export interface RentalItem {
    rentalId: number;
    equipmentId: number;
    quantity: number;
}

export interface CreateRentalItemInput {
    equipmentId: number;
    quantity: number;
}

export interface Rental {
    rentalId: number;
    dateRented: Date;
    dateReturned: Date | null;
    status: string;
    userId: number;
    items: RentalItem[];
}

export interface CreateRentalInput {
    dateRented: string;
    dateReturned: string | null;
    status: string;
    userId: number;
    items: CreateRentalItemInput[];
}

export interface User {
    userId: number;
    firstName: string;
    lastName: string | null;
    userEmail: string;
    rentals: Rental[];
}

export interface UserInput {
    firstName: string;
    lastName: string | null;
    userEmail: string;
    rentals: CreateRentalInput[];
}