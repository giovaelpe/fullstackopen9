export type Weather = 'sunny' | 'rainy' | 'cloudy' | 'stormy' | 'windy';
export type Visbility = 'great' | 'good' | 'ok' | 'poor';


export interface Diaryentry {
    id: number;
    date: string;
    weather: Weather;
    visibility: Visbility;
    comment: string;
}

export type NonSentiveDiaryEntry = Omit<Diaryentry, "comment">;
export type NewDiaryEntry = Omit<Diaryentry, "id">;