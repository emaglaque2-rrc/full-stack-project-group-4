import { equipmentRepository } from '../repositories/equipmentRepository';
import type { Equipment, NewEquipment } from '../types/equipment';

/**
 * Removes surrounding whitespace from equipment text fields.
 * 
 * Returns a nnew object so the caller's input is not modified.
 * Both creation and updates use this same normalization.
 */
function normalizeEquipment(input: NewEquipment): NewEquipment {
    return {
        ...input,
        name: input.name.trim(),
        category: input.category.trim(),
        description: input.description.trim(),
        condition: input.condition.trim(),
        location: input.location.trim(),
        picture: input.picture.trim(),
    };
}

/**
 * Checks equipment business rules.
 * 
 * Immediately rejects missing required text fields.
 * Otherwise, collects applicable validation errors and throws one combined message.
 * 
 * Quantities must already be numbers. The form converts its text inputs before
 * passinng them to this function/service. This function does not manage React
 * state or display errors.
 */
function validateEquipment(input: NewEquipment): void {
    const errors: string[] = [];

    const { name, category, description, quantity, condition, location, picture } = input;

    if (
        !name.trim() ||
        !category.trim() ||
        !description.trim() ||
        !condition.trim() ||
        !location.trim() ||
        !picture.trim()
    ) {
        throw new Error("Please complete all equipment fields.");
    }    
    
    // Allow only letters and whitespace in category and condition, reject numbers and punctuation.
    // The earlier empty-field check already rejects whitespace-only values.
    // Already worked with regex in previous terms, but resource is here:
    // https://www.w3schools.com/jsref/jsref_regexp_test.asp
    // **IMPORTANT** I used AI to help me construct the regex, but I verified it and tested it myself.
    const lettersAndSpacesRegex = /^[A-Za-z\s]+$/;

    if (!lettersAndSpacesRegex.test(category.trim())) {
        errors.push('Category must contain only letters and spaces.');
    }


    if (!lettersAndSpacesRegex.test(condition.trim())) {
        errors.push('Condition must contain only letters and spaces.');
    }
   
    // Total quantity must be a non-negative whole number.
    if (!Number.isInteger(quantity) || quantity < 0) {
        errors.push("Quantity must be a whole number that is zero or greater.");
    }

    if (quantity > 2147483647) {
        errors.push("Quantity is too large.");
    }

    if (errors.length > 0) {
        throw new Error(errors.join(' '));
    }
}

/**
 * Checks that an equipment ID is a positive whole number.
 */
function validateEquipmentId(id: number): void {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error('Invalid equipment ID. It must be a positive integer.');
    }
}

/**
 * Provides equipment operations and enforces equipment business rules.
 * 
 * Data access is delegated to equipmentRepository.
 * React state and the display of feedback belong to the UI layer.
 */
export const equipmentService = {

    /**
     * Retrieves all equipment through the repository.
     */
    async getEquipment(): Promise<Equipment[]> {
        return equipmentRepository.getAll();
    }, 

    /**
     * Retrieves one record after validating its ID.
     * Returns null if no equipment has that ID. Throws an error if the ID is invalid.
     */
    async getEquipmentById(id: number): Promise<Equipment | null> {
        validateEquipmentId(id);
        return equipmentRepository.getById(id);
    },

    /**
     * Normalize and validate input before requesting equipment creation.
     * Return the saved record, including its database-generated ID.
     */
    async addEquipment(input: NewEquipment, token: string): Promise<Equipment> {
        const normalizedInput = normalizeEquipment(input);

        validateEquipment(normalizedInput);

        return equipmentRepository.create(normalizedInput, token);
    },

    /**
     * Replaces all editable fields of an existing record.
     * Rejects invalid input or an ID that does not exist. 
     * 
     * Available for future equipment-editing UI integration !!
     */
    async updateEquipment(
        id: number,
        input: NewEquipment,
    ): Promise<Equipment> {
        validateEquipmentId(id);

        const normalizedInput = normalizeEquipment(input);

        validateEquipment(normalizedInput);

        const updatedEquipment = await equipmentRepository.update(
            id,
            normalizedInput,
        );

        if (updatedEquipment === null) {
            throw new Error('Equipment not found.');
        }

        return updatedEquipment;
    },

    /**
     * Removes equipment after validating its ID.
     * Rejects an ID that does not exist.
     */
    async removeEquipment(id: number, token: string): Promise<void> {
        validateEquipmentId(id);

        const removed = await equipmentRepository.delete(id, token);

        if (!removed) {
            throw new Error('Equipment not found.');
        }
    },
};