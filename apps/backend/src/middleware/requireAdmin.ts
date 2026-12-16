import type { RequestHandler } from "express";
import { getAuth } from "@clerk/express";

// Middleware to require an admin user to be authenticated
export const requireAdmin: RequestHandler = (req, res, next) => {
    const auth = getAuth(req);

    if (!auth.isAuthenticated) {
        res.status(401).json({
            error: "You must be logged in."
        });
        return;     
    }

    if (auth.sessionClaims.role !== "admin") {
        res.status(403).json({
        error: "Administrator access required."
        });
        return;
    }
    
    // If the user is authenticated and has the admin role, proceed to the next middleware or route handler
    next();
};