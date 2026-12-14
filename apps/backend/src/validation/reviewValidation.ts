import { z } from "zod";
import type { Request, Response, NextFunction } from "express";

const reviewSchema = z.object({
    id: z.number().int().positive(),
    title: z.string().trim().min(1).max(50),
    author: z.string().trim().min(1).max(50),
    product: z.string().trim().min(1),
    body: z.string().trim().min(1).max(300),
    rating: z.number().int().min(1).max(10),
    datePosted: z.string(),
    dateUpdated: z.string().optional()
});

export function validateReviewBody(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const result = reviewSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json({
            error: "Invalid review data"
        });
        return;
    }

    req.body = result.data;
    next();
}