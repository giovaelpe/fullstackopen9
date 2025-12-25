import express from 'express';
import { Response } from 'express';
import diaryService from './services/diaryService';
import { NonSentiveDiaryEntry } from '../types';
import { toNewDiaryEntry } from './util';
const router = express.Router();

router.get('/', (_req, res:Response<NonSentiveDiaryEntry[]>) => {
    res.send(diaryService.getNonSentiveEntries());
});

router.get('/:id', (req, res) => {
    const diary = diaryService.findById(Number(req.params.id));
    if(diary){
        res.send(diary);
    } else {
        res.sendStatus(404);
    }
})

router.post('/', (req, res) => {
    try {
        const newEntry = toNewDiaryEntry(req.body);
        const addedEntry = diaryService.addDiary(newEntry);
        res.json(addedEntry);
    } catch(error:unknown){
        let errorMessage = "Something went wrong : ";
        if(error instanceof Error){
            errorMessage += error.message
        }
        res.status(400).send(errorMessage);
    }
});

export default router;

