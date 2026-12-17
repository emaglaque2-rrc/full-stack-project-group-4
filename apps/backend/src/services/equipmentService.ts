import { equipmentRepository } from "../repositories/equipmentRepository.js";
import type {
    Equipment,
    EquipmentRecord,
    EquipmentWithRentalItems,
    NewEquipment
} from "../types/equipment.js";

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
    async getAll(): Promise<Equipment[]> {
        const equipment = await equipmentRepository.getAll();

        return equipment.map(withAvailability);
    },

    async getById(id: number): Promise<Equipment | null> {
        const equipment = await equipmentRepository.getById(id);
        return equipment ? withAvailability(equipment) : null;
    },

    // Pass equipment details and the authenticated creator's ID
    // to the repo.
    async add(input: NewEquipment, createdById: number): Promise<Equipment> {
        const equipment = await equipmentRepository.add(input, createdById);

        return {
            ...equipment,
            availableQuantity: equipment.quantity
        };
    },

    // Pass equipment deletion to the repository.
    async remove(id: number): Promise<boolean> {
        return equipmentRepository.remove(id);
    },
};