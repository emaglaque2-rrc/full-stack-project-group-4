import type { Request, Response } from "express";
import { equipmentService } from "../services/equipmentService.js";
import type { NewEquipment } from "../types/equipment.js";
import { Prisma } from "../../generated/prisma/client.js";

export const equipmentController = {
    async getAll(_req: Request, res: Response): Promise<void> {
        const equipment = await equipmentService.getAll();

        res.status(200).json(equipment);
    },

    // Create equipment after the request body has passed validation.
    async add(req: Request, res: Response): Promise<void> {
        const equipment = await equipmentService.add(
        req.body as NewEquipment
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