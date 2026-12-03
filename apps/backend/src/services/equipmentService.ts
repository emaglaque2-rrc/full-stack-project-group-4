import { equipmentRepository } from "../repositories/equipmentRepository";
import type { EquipmentRecord } from "../types/equipment";

export const equipmentService = {
    async getAll(): Promise<EquipmentRecord[]> {
        return equipmentRepository.getAll();
    },

};