import type { RequestHandler } from "express";
import { z } from "zod";

export const validateEquipmentId: RequestHandler = (
    req, res, next
) => {
    const result = z.coerce.number()
        .int()
        .positive()
        .max(2147483647)
        .safeParse(req.params.id);


    next();
};