import { NewDiaryEntry, Weather, Visbility } from "../types";

export const toNewDiaryEntry = (object: unknown) : NewDiaryEntry => {
    if(!object || typeof object !== 'object' || !('date' in object) || !('weather' in object ) || !('visibility' in object) || !('comment' in object)){
        throw new Error('Invalid or missing data');
    }
    const newEntry: NewDiaryEntry = {
        date: String(object.date),
        weather: String(object.weather) as Weather,
        visibility: String(object.visibility) as Visbility,
        comment: String(object.comment)
    };
    return newEntry
}

