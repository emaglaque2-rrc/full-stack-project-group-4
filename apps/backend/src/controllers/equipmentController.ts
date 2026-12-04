import type { Request, Response } from "express";
import { equipmentService } from "../services/equipmentService";
import type { NewEquipment } from "../types/equipment";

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
};