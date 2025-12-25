import { NonSensitivePatient, Patient, Gender } from "../types";
import patientsData from '../data/patients';
import {v4 as uuid} from 'uuid';

export const getPatients = () : NonSensitivePatient[] => {
    return patientsData.map(({id, name, dateOfBirth, gender, occupation}) => ({id, name, dateOfBirth, gender: gender as Gender, occupation}))  
}

const isGender = (param : string): param is Gender => {
    return Object.values(Gender).map(item => item.toString()).includes(param);
}

export const addPatient = (entry: Omit<Patient, 'id'>): NonSensitivePatient => {
    if(!entry || typeof entry !== 'object' || !('name' in entry) || !('dateOfBirth' in entry) || !('ssn' in entry) || !('gender' in entry) || !isGender(entry.gender) || !('occupation' in entry)){
        throw new Error('Incorrect or missing data');
    }
    const newEntry = {
        id: uuid(),
        ...entry    
    } ;
    patientsData.push(newEntry);
    return newEntry;
}

