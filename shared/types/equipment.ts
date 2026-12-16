// As for id property, I didn't name it equipmentId because when another data structure
// needs to reference this equipment, it will be referenced as equipment.id, not equipment.equipmentId. 
// So I think it's better to just name it id.
//
// Picture property stores the filename of the equipment image located in
// public/images/equipment-images/ folder. EquipmentItem component uses this filename
// to render the image path when displaying each equipment item.

// The ID is generated when adding the entry to the catalogue, 
// so it is not required when creating a new equipment entry.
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
    // Administrator who created the equipment, if associated.
    createdById?: number | null;
}

// Fields stored in the Equipment table.
export type EquipmentRecord =
    Omit<Equipment, "availableQuantity">;

// Fields accepted when creating or updating equipment.
export type NewEquipment =
    Omit<Equipment, "id" | "availableQuantity" | "createdById">;