import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction} from "express";
import ENV from "../utils/config";

const JWT_SECRET = ENV.JWT_SECRET

function authMiddleware(req: Request, res: Response, next: NextFunction){
    try{
        const headers = req.headers.authorization;
        if(!headers){
            return res.status(401).json({
                success: false,
                message: "Not authorized - No token"
            });
            return;
        }

        const decoded = jwt.verify(headers, JWT_SECRET)

        if(!decoded){
            res.status(401).json({
                success: false,
                message: "Not authorized - Invalid token"
            })
            return;
        }

        next()
    }

}