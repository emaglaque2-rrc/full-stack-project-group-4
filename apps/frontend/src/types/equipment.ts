// As for id property, I didn't name it equipmentId because when another data structure
// needs to reference this equipment, it will be referenced as equipment.id, not equipment.equipmentId. 
// So I think it's better to just name it id.
//
// Then for quantity and availableQuantity, I think it's better to have both instead of a 'status' property, because
// we won't know the total number of equipment items, how many items are currently available for use, 
// and we won't know how many items are currently in use.
//
// Picture property stores the filename of the equipment image located in
// public/images/equipment-images/ folder. EquipmentItem component uses this filename
// to render the image path when displaying each equipment item.
import type { EquipmentRecord } from "../../../../shared/types/equipment";

// The ID is generated when adding the entry to the catalogue, 
// so it is not required when creating a new equipment entry.
export type {
  EquipmentRecord,
  NewEquipment
} from "../../../../shared/types/equipment";

// The API currently returns stored fields.
// Calculated availability will be included after rental integration.
export interface Equipment extends EquipmentRecord {
  availableQuantity?: number;
}