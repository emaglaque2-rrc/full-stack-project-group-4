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
 * Provides equipment data access through the Express API.
 *
 * The frontend service validates input before calling this repository.
 * The backend independently validates requests and accesses PostgreSQL.
 *
 * Methods return API records and throw when an HTTP request fails.
 * React state and displayed feedback belong to the UI layer.
 */
export const equipmentRepository = {
    /**
     * Retrieve all equipment. Load equipment and quantities belonging to rentals currently in use.
     * Returns a new array containing copies of the stored value.
     */
    async getAll(): Promise<Equipment[]> {
        const response = await fetch(endpoint);

        return readJson<Equipment[]>(response);
    },

    /**
     * Retrieve equipment by ID, or return null for a 404 response.
     */
    async getById(id: number): Promise<Equipment | null> {
        const response = await fetch(`${endpoint}/${id}`);

        if (response.status === 404) {
            return null;
        }

        return readJson<Equipment>(response);
    },

    /**
     * Create equipment; send equipment input to the API and return the saved record.
     * PostgreSQL database generates the equipment ID.
     * Sends the authenticated user's session token in the request header for authorization.
     */
    async create(input: NewEquipment, token: string): Promise<Equipment> {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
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
        _id: number,
        _input: NewEquipment,
    ): Promise<Equipment | null> {
        throw new Error("Equipment editing is not available yet.");
    }, 

    /**
     * Deletes an equipment recorded by ID.
     * Returns true if a record was removed, or false if none matched.
     * Return false for a missing record and throw for other failures.
     * Sends the authenticated user's session token in the request header for authorization.
     */
    async delete(id: number, token: string): Promise<boolean> {
        const response = await fetch(`${endpoint}/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status === 404) {
            return false;
        }

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        // Successful deletion returns no JSON body.
        return true;
    },
};