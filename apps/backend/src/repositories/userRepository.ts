import { prisma } from "../db/prisma.js";
import type { UserInput } from "../types/users.js";

export const userRepository = {
    async getAllUsers() {
        return await prisma.user.findMany({
            include: {
                rentals: {
                    include: {
                        items: true,
                    },
                },
            },
            orderBy: {
                userId: "asc",
            },
        });
    },

    async getById(userId: number) {
        return await prisma.user.findUnique({
            where: { userId },
            include: {
                rentals: {
                    include: {
                        items: true,
                    },
                },
            },
        });
    },

    async add(input: UserInput) {
        return await prisma.user.create({
            data: {
                firstName: input.firstName,
                lastName: input.lastName,
                userEmail: input.userEmail,
                rentals: {
                    create: input.rentals.map((rental) => ({
                        dateRented: new Date(rental.dateRented),
                        dateReturned: rental.dateReturned
                            ? new Date(rental.dateReturned)
                            : null,
                        status: rental.status,
                        items: {
                            create: rental.items.map((item) => ({
                                equipmentId: item.equipmentId,
                                quantity: item.quantity,
                            })),
                        },
                    })),
                },
            },
            include: {
                rentals: {
                    include: {
                        items: true,
                    },
                },
            },
        });
    },

    async update(userId: number, input: Partial<UserInput>) {
        return await prisma.user.update({
            where: { userId },
            data: {
                ...(input.firstName !== undefined && {
                    firstName: input.firstName,
                }),
                ...(input.lastName !== undefined && {
                    lastName: input.lastName,
                }),
                ...(input.userEmail !== undefined && {
                    userEmail: input.userEmail,
                }),
            },
            include: {
                rentals: {
                    include: {
                        items: true,
                    },
                },
            },
        });
    },

    async deleteRental(userId: number, rentalId: number) {
        const result = await prisma.rental.deleteMany({
            where: {
                rentalId,
                userId,
            },
        });

        return result.count > 0;
    },
};
