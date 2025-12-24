import diaryData from '../../diaryentries.json';

import { Diaryentry, NonSentiveDiaryEntry } from '../../types';

const diaries: Diaryentry[] = diaryData as Diaryentry[];

const getEntries = ():Diaryentry[] => {
    return diaries;
}

const addDiary = () => {
    return null;
}

const getNonSentiveEntries = (): NonSentiveDiaryEntry[] => {
    return diaries.map(({id, date, weather, visibility}) => ({id, date, weather, visibility}))
}

export default {
    getEntries,
    addDiary,
    getNonSentiveEntries
}