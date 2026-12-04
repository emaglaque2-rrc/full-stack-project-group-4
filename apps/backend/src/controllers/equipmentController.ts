import type { Request, Response } from "express";
import { equipmentService } from "../services/equipmentService";

export const equipmentController = {
    async getAll(_req: Request, res: Response): Promise<void> {
        const equipment = await equipmentService.getAll();

        res.status(200).json(equipment);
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