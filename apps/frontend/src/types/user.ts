// interface for both user and rentals they will rent 

export interface RentalItem {
    rentalId: number;
    equipmentId: number;
    quantity: number;
}

export interface Rental {
    rentalId:number;
    dateRented: string;
    dateReturned: string;
    status: string;
    userId: number;
    items: RentalItem[];
}

export interface User {
    userId: number | string;
    firstName: string;
    lastName?: string;
    userEmail: string;
    rentals: Rental[];
}
