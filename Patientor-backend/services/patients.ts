import express from 'express';
import { NonSensitivePatient, Patient} from '../types';
import { Response, Request } from 'express';
import { getPatients, addPatient, getOnePatient, addEntry } from './dataService';
import { newEntryParser, newPatientParser } from './utils';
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

router.post('/:id/entries', newEntryParser, (req: Request, res: Response) => {
    const {id} = req.params;
    const newEntry = addEntry(req.body, id);
    res.json(newEntry);
})

export default router;