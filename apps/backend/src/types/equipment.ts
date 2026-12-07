import type { EquipmentRecord } from "../../../../shared/types/equipment";
export type {
    Equipment,
    EquipmentRecord,
    NewEquipment,
} from "../../../../shared/types/equipment";

// Backend query result: equipment plus rental quantities for the calculation.
export type EquipmentWithRentalItems = EquipmentRecord & {
    rentalItems: { quantity: number }[];
};