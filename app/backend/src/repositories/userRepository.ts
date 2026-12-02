import { prisma } from '../db/prisma';
import type { User, UserInput } from '../types/users';

export const userRepository = {
    // Get all users
    getAllUsers: async (): Promise<User[]> => {
        return prisma.user.findMany({
            include: {
                rentals: true
            },
            orderBy: {
                userId: 'asc'
            }
        });
    },

    //Get user by id
    getById: async (userId: number): Promise<User | null> => {
        return prisma.user.findUnique({
            where: { userId },
            include: {
                rentals: true
            }
        });
    },

    // Create a new user
    add(input: UserInput): Promise<User> {
        return prisma.user.create({
            data: {
                firstName: input.firstName,
                lastName: input.lastName,
                userEmail: input.userEmail,
                rentals: {
                    create: input.rentals.map(rental => ({
                        equipmentId: rental.equipmentId,
                        dateRented: new Date(rental.dateRented),
                        dateReturned: rental.dateReturned ? new Date(rental.dateReturned) : null,
                        status: rental.status 
                    }))
                }
            },
            include: {
                rentals: true
            }
        });
    },

    // Update an existing user
    async update(userId: number, input: User): Promise<User | null> {
        const existingUser = await prisma.user.findUnique({
            where: { userId },
        });

        if (!existingUser) {
            return null;
        }

        return prisma.user.update({
            where: { userId },
            data: { 
                firstName: input.firstName,
                lastName: input.lastName,
                userEmail: input.userEmail,
            },
            include: {
                rentals: true
            }
        });
    },
    
    // Delete a rental
    async deleteRental(userId: number, rentalId: number): Promise<boolean> {
        const result = await prisma.rental.deleteMany({
            where: {
                rentalId: rentalId,
                userId: userId
            }
        });

        return result.count > 0;
        }

}