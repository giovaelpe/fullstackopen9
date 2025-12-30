import { Request, Response, NextFunction } from "express";
import { EntryWithoutId, NewPatientSchema } from "../types";


export const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
    try {
        NewPatientSchema.parse(req.body);
        next();
    } catch (error: unknown) {
        next(error);
    }
}

export const newEntryParser = (req: Request, _res: Response, next: NextFunction) => {
    const entry: EntryWithoutId = { ...req.body };
    if (!entry.description) {
        throw new Error("Missing description");
    }
    if (!entry.date) {
        throw new Error("Missing date");
    }
    if (!entry.specialist) {
        throw new Error("Missing specialist");
    }
    if (entry.diagnosisCodes) {
        if (!Array.isArray(entry.diagnosisCodes) || entry.diagnosisCodes.length === 0) {
            throw new Error("Diagnosis codes are in the wrong format or they are empty")
        }
    }
    if (!entry.type) {
        throw new Error("Type missing")
    }
    switch (entry.type) {
        case "Hospital":
            if (entry.discharge) {
                if (!entry.discharge.date || !entry.discharge.criteria) {
                    throw new Error("Discharge information incomplete");
                }
            } else {
                throw new Error("Discharge missing");
            }
            break;
        case "OccupationalHealthcare":
            if (!entry.employerName) {
                throw new Error("employer name required");
            }
            if (entry.sickLeave) {
                if (!entry.sickLeave.startDate || typeof entry.sickLeave.startDate !== "string" || !entry.sickLeave.endDate || typeof entry.sickLeave.endDate !== "string") {
                    throw new Error("sickleave incomplete");
                }
            }
            break;
        case "HealthCheck":
            if (entry.healthCheckRating === undefined || Number(entry.healthCheckRating) < 0 || Number(entry.healthCheckRating) > 3) {
                console.log(entry.healthCheckRating);
                throw new Error(`healthcheckrating is in the wrong format ${entry.healthCheckRating}`)
            }
            break;
        default:
            throw new Error("Incorrect type or type not supported");
    }
    next();
}