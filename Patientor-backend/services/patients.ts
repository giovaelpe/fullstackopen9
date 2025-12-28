import express from 'express';
import { NonSensitivePatient, Patient} from '../types';
import { Response, Request } from 'express';
import { getPatients, addPatient, getOnePatient } from './dataService';
import { newPatientParser } from './utils';
const router = express.Router();


router.get('/', (_req, res:Response<NonSensitivePatient[]>) => {
    res.json(getPatients());
});

router.get('/:id', (req: Request, res: Response<Patient>) => {
    const {id} = req.params;
    res.json(getOnePatient(id));
})

router.post('/', newPatientParser , (req, res) => {
    const newPatient = addPatient(req.body);
    res.status(201).json(newPatient);
});

export default router;