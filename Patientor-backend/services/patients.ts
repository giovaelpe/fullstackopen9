import express from 'express';
import { NonSensitivePatient} from '../types';
import { Response } from 'express';
import { getPatients, addPatient } from './dataService';
import { newPatientParser } from './utils';
const router = express.Router();


router.get('/', (_req, res:Response<NonSensitivePatient[]>) => {
    res.json(getPatients());
});

router.post('/', newPatientParser , (req, res) => {
    const newPatient = addPatient(req.body);
    res.status(201).json(newPatient);
});

export default router;