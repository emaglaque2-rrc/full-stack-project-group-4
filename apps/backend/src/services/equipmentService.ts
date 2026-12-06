import { equipmentRepository } from "../repositories/equipmentRepository";
import type {
    Equipment,
    EquipmentRecord,
    EquipmentWithRentalItems,
    NewEquipment
} from "../types/equipment";

// Calculate availability from the active rental quantities.
function withAvailability(record: EquipmentWithRentalItems): Equipment  {
    const { rentalItems, ...equipment } = record;
    const reservedQuantity = rentalItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return {
        ...equipment,
        availableQuantity: equipment.quantity - reservedQuantity
    };
}

export const equipmentService = {
    async getAll(): Promise<EquipmentRecord[]> {
        return equipmentRepository.getAll();
    },

    async getById(id: number): Promise<EquipmentRecord | null> {
        return equipmentRepository.getById(id);
    },

    // Pass equipment creation to the repository.
    async add(input: NewEquipment): Promise<EquipmentRecord> {
        return equipmentRepository.add(input);
    },

    // Pass equipment deletion to the repository.
    async remove(id: number): Promise<boolean> {
        return equipmentRepository.remove(id);
    },
};