import express from 'express';
import diagnosisData from '../data/diagnoses';
import { Response } from 'express';
import { Diagnosis } from '../types';
const router = express.Router();

router.get('/', (_req, res:Response<Diagnosis[]>) => {
    res.json(diagnosisData);
})

export default router