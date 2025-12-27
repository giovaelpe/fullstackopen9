import axios from "axios";
import { Note, NewNote } from "../data/types";

const baseUrl = 'http://localhost:3001/notes';

export const getNotes = () => {
    return axios.get<Note[]>(baseUrl).then(response => response.data);
};

export const createNote = (note: NewNote) => {
    return axios.post<Note>(baseUrl, note).then(response => response.data);
}