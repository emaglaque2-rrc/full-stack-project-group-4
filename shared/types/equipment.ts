export interface Equipment {
    id: number;
    name: string;
    category: string;
    description: string;
    quantity: number;
    availableQuantity: number;
    condition: string;
    location: string;
    picture: string;
}

// Fields stored in the Equipment table.
export type EquipmentRecord =
    Omit<Equipment, "availableQuantity">;

// Fields accepted when creating or updating equipment.
export type NewEquipment =
    Omit<Equipment, "id" | "availableQuantity">;