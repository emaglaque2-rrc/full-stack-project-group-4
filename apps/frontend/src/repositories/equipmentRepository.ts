import type { Equipment, NewEquipment } from '../types/equipment';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const endpoint = `${baseUrl}/api/equipment`;

// Check the response before reading its JSON data.
async function readJson<T>(response: Response): Promise<T> {
    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    return await response.json() as T;
}

/**
 * Provides data access for equipment records using an in-memory collection.
 * 
 * The service layer calls these methods and handles business validation.
 * THis repository does not manage React state or display error messages.
 * 
 * Methods return Promises to follow the Monsters repo pattern and
 * prepare callers for future asynchronous backend requests.
 * This implementation does not currently make HTTP requests.
 * 
 * Returned records are shallow copies. This is sufficient for the current
 * Equipment type because its fields contain only primitive values.
 */
export const equipmentRepository = {
    /**
     * Reads all equipment records.
     * Returns a new array containing copies of the stored value.
     */
    async getAll(): Promise<Equipment[]> {
        const response = await fetch(endpoint);

        return readJson<Equipment[]>(response);
    },

    /**
     * REads one equipment record by ID.
     * Returns a copy when found, or null when the ID does not exist.
     */
    async getById(id: number): Promise<Equipment | null> {
        const response = await fetch(`${endpoint}/${id}`);

        if (response.status === 404) {
            return null;
        }

        return readJson<Equipment>(response);
    },

    /**
     * Create equipment; the database generates its ID.
     * Expects business validation to have been completed by the service.
     */
    async create(input: NewEquipment): Promise<Equipment> {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
        });

        return readJson<Equipment>(response);
    },

    /**
     * Updates an existing equipment record.
     * 
     * Replaced all editable fields of an existing equipment record. 
     * The record keeps its existing ID.
     * 
     * This is a full update: input must contain every NewEquipment field.
     * Returns the new updated record, or null when the ID does not exist.
     */
    async update(
        id: number,
        input: NewEquipment,
    ): Promise<Equipment | null> {
        const index = equipment.findIndex((item) => item.id === id);

        if (index === -1) {
            return null;
        }

        const updatedItem: Equipment = {
            ...input,
            id: equipment[index].id,
        };

        equipment = equipment.map((item) => 
            item.id === id ? updatedItem : item
        );

        return { ...updatedItem };
    }, 

    /**
     * Deletes an equipment recorded by ID.
     * Returns true if a record was removed, or false if none matched.
     * Removing a record does not reset the ID counter.
     */
    async delete(id: number): Promise<boolean> {
        const originalLength = equipment.length;

        equipment = equipment.filter((item) => item.id !== id);

        return equipment.length < originalLength;
    },
};