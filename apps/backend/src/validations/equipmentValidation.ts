import type { RequestHandler } from "express";
import { z } from "zod";

// Define the editable fields accepted when creating equipment.
const createEquipmentSchema = z.object({
    name: z.string().trim().min(1, "Equipment name is required."),
    
    category: z.string().trim().min(1, "Category is required.").regex(
        /^[A-Za-z\s]+$/,
        "Category must contain only letters and spaces."
    ),

    description: z.string().trim().min(1, "Description is required."),

    quantity: z.number({ error: "Quantity must be a number." })
        .int("Quantity must be a whole number.")
        .nonnegative("Quantity must be zero or greater.")
        .max(2147483647, "Quantity is too large."
    ),

    condition: z.string().trim().min(1, "Condition is required.").regex(
        /^[A-Za-z\s]+$/,
        "Condition must contain only letters and spaces."
    ),

    location: z.string().trim().min(1, "Location is required."),

    picture: z.string().trim().min(1, "Picture filename is required.")

}).strict();

export const validateEquipmentBody: RequestHandler = (
    req, res, next
) => {
    const result = createEquipmentSchema.safeParse(req.body);

    // Reject invalid equipment data and return the validation messages.
    if (!result.success) {
        res.status(400).json({
        error: "Invalid equipment",
        details: z.flattenError(result.error)
        });
        return;
    }

    // Replace the body with validated data, including trimmed text values.
    req.body = result.data;

    // Continue to the controller after validation succeeds.
    next();
};

export const validateEquipmentId: RequestHandler = (
    req, res, next
) => {
    const result = z.coerce.number()
        .int()
        .positive()
        // I know.... very high number, but it's the max value :D (according to PostgreSQL docs, https://www.postgresql.org/docs/current/datatype-numeric.html)
        // Checks that the route ID is a positive integer within PostgreSQL's Int range.
        .max(2147483647)
        .safeParse(req.params.id);

    // Return a bad request response if ID validation fails.    
    if (!result.success) {
        res.status(400).json({
        error: "Invalid equipment ID"
        });
        return;
    }

    // Pass valid requests to the next handler.
    next();
};