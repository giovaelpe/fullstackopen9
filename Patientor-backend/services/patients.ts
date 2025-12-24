import express from 'express';
import { Patient } from '../types';
import { Response } from 'express';
import patientsData from '../data/patients';
const router = express.Router();

const patients: Patient[] = patientsData as Patient[];

router.get('/', (_req, res:Response<Patient[]>) => {
    res.json(patients);
});

export default router;