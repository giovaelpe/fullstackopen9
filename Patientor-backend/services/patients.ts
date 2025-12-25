import express from 'express';
import { NonSensitivePatient} from '../types';
import { Response } from 'express';
import { getPatients, addPatient } from './dataService';
const router = express.Router();


router.get('/', (_req, res:Response<NonSensitivePatient[]>) => {
    res.json(getPatients());
});

router.post('/', (req, res) => {
    try {
        const newPatient = addPatient(req.body);
        res.status(201).json(newPatient);
    } catch(error: unknown) {
        let errorMessage = "Something went wrong";
        if(error instanceof Error) {
            errorMessage+= error.message;
        }
        res.status(400).send(errorMessage);
    }
});

export default router;