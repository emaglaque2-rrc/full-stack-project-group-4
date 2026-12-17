import type { RequestHandler } from "express"; 
import { getAuth } from "@clerk/express"; 

// Middleware to require a user to be authenticated
export const requireUser: RequestHandler = ( req, res, next ) => { 

    const auth = getAuth(req); 

    if (!auth.isAuthenticated) { 

        res.status(401).json({ 
        error: "You must be logged in." 
    }); 

        return; 

    } 

    next(); 

};