import express from 'express';
import { NonSensitivePatient, Patient } from '../types';
import { Response } from 'express';
import patientsData from '../data/patients';
const router = express.Router();

const patients: Patient[] = patientsData as Patient[];

router.get('/', (_req, res:Response<NonSensitivePatient[]>) => {
    res.json(patients.map(({id, name, dateOfBirth, gender, occupation}) => ({id, name, dateOfBirth, gender, occupation})));
});

export default router;