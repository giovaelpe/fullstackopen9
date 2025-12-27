import axios from "axios";
import { Diary, NewDiaryEntry } from "../data/types";

const baseUrl:string = "http://localhost:3000/api/diaries";

export const getDiaries = (): Promise<Diary[]> => {
    return axios.get<Diary[]>(baseUrl).then(response => response.data);
}

export const addDiaries = (diary: NewDiaryEntry):Promise<Diary> => {
    return axios.post<Diary>(baseUrl, diary).then(response => response.data);
}