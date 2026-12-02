// interface for both user and rentals they will rent 

export interface Rental {
    rentalId: number;
    equipmentId:number;
    dateRented: Date;
    dateReturned: Date | null;
    status: string;
}

export interface CreateRentalInput {
    equipmentId: number;
    dateRented: string;
    dateReturned: string | null;
    status: string;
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