import express from 'express';
import { Response } from 'express';
import diaryService from './services/diaryService';
import { NonSentiveDiaryEntry } from '../types';
import { newEntryParser } from './util';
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

router.post('/', newEntryParser, (req, res) => {
    const addedEntry = diaryService.addDiary(req.body);
    res.json(addedEntry);
});

export default router;

