import {z } from 'zod';
import { newEntrySchema } from './src/util';

export enum Weather  {
    sunny = 'sunny',
    rainy = 'rainy',
    cloudy = 'cloudy',
    stormy = 'stormy',
    windy = 'windy'
}

export enum Visbility {
    great = 'great',
    good = 'good',
    ok = 'ok',
    poor = 'poor'
}




export type NonSentiveDiaryEntry = Omit<Diaryentry, "comment">;
export type NewDiaryEntry = z.infer<typeof newEntrySchema>;

export interface Diaryentry extends NewDiaryEntry {
    id: number;
}