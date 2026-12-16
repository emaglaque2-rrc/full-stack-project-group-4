import type { Request, Response } from "express";
import { equipmentService } from "../services/equipmentService.js";
import type { NewEquipment } from "../types/equipment.js";
import { Prisma } from "../../generated/prisma/client.js";
import { getAuth } from "@clerk/express";
import { resolveEquipmentCreatorId } from "../services/equipmentCreatorService.js";

export const equipmentController = {
    async getAll(_req: Request, res: Response): Promise<void> {
        const equipment = await equipmentService.getAll();

        res.status(200).json(equipment);
    },

    // Create equipment after the request body has passed validation.
    // Associate new equipment with the authenticated administrator.
    async add(req: Request, res: Response): Promise<void> {
        const auth = getAuth(req);

        if (!auth.userId) {
            res.status(401).json({
                error: "You must be logged in."
            });
            return;
        }

        let createdById: number | null;

        try {
            createdById = await resolveEquipmentCreatorId(auth.userId);
        } catch (error) {
            // Prevent conflicts with existing database user records.
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2002"
            ) {
                res.status(409).json({
                    error: "An existing user record conflicts with this account."
                });
                return;
            }

            throw error;
        }

        if (createdById === null) {
            res.status(403).json({
                error: "A verified primary email is required."
            });
            return;
        }

        const equipment = await equipmentService.add(
            req.body as NewEquipment,
            createdById
        );

        res.status(201).json(equipment);
    },

    async getById(req: Request, res: Response): Promise<void> {
        const id = Number(req.params.id);
        const equipment = await equipmentService.getById(id);

        if (!equipment) {
            res.status(404).json({
            message: "Equipment not found.",
        });
        return;
        }

        res.status(200).json(equipment);
    },

    // Delete equipment or return not found when the ID does not exist.
    // Delete while preserving records referenced by rental history.
    async remove(req: Request, res: Response): Promise<void> {
        try {
            const removed = await equipmentService.remove(
                Number(req.params.id)
            );
    
            if (!removed) {
                res.status(404).json({
                message: "Equipment not found."
            });
            return;
            }
    
            res.sendStatus(204);
        } catch (error) {
            // P2003 identifies a foreign-key constraint failure.
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2003"
            ) {
                res.status(409).json({
                    message:
                    "Equipment cannot be deleted because rental records reference it."
                });
                return;
            }

            // Pass unexpected failures to the existing middleware.
            throw error;
        }
    },
};