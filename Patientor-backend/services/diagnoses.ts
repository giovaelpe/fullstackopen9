import express from 'express';
import diagnosisData from '../data/diagnoses';
import { Response } from 'express';
import { Diagnosis } from '../types';
const router = express.Router();

const diagnoses:Diagnosis[] = diagnosisData as Diagnosis[];

router.get('/', (_req, res:Response<Diagnosis[]>) => {
    res.json(diagnoses);
})

export default router