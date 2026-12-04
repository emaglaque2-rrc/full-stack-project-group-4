import type { Request, Response } from "express";
import { equipmentService } from "../services/equipmentService";

export const equipmentController = {
    async getAll(_req: Request, res: Response): Promise<void> {
        const equipment = await equipmentService.getAll();

        res.status(200).json(equipment);
    },

};