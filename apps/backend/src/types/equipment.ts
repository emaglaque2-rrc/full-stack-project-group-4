import type { EquipmentRecord } from "../../../../shared/types/equipment.js";
export type {
    Equipment,
    EquipmentRecord,
    NewEquipment,
} from "../../../../shared/types/equipment.js";

// Backend query result: equipment plus rental quantities for the calculation.
export type EquipmentWithRentalItems = EquipmentRecord & {
    rentalItems: { quantity: number }[];
};