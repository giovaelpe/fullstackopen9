import diaryData from '../../diaryentries.json';

import { Diaryentry, NonSentiveDiaryEntry, NewDiaryEntry } from '../../types';

const diaries: Diaryentry[] = diaryData as Diaryentry[];

const getEntries = ():Diaryentry[] => {
    return diaries;
}

const addDiary = (entry: NewDiaryEntry): Diaryentry => {
    const newEntry : Diaryentry = {
        id: Math.max(...diaries.map(d => d.id)) + 1,
        ...entry
    }
    diaries.push(newEntry);
    return newEntry;
}

const getNonSentiveEntries = (): NonSentiveDiaryEntry[] => {
    return diaries.map(({id, date, weather, visibility}) => ({id, date, weather, visibility}))
}

const findById = (id: number): Diaryentry | undefined => {
    const entry = diaries.find(item => item.id === id);
    return entry;
}

export default {
    getEntries,
    addDiary,
    getNonSentiveEntries,
    findById,
}