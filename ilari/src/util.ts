import { NextFunction, Request, Response } from "express";
import { Weather, Visbility } from "../types";
import { z } from 'zod';

export const newEntrySchema = z.object({
    date: z.string(),
    weather: z.nativeEnum(Weather),
    visibility: z.nativeEnum(Visbility),
    comment: z.string().optional()
});

export const newEntryParser = (req: Request, _res: Response, next: NextFunction) => {
    try {
        newEntrySchema.parse(req.body);
        next();
    } catch(error: unknown) {
        next(error);
    }
}


