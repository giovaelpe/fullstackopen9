import { NonSensitivePatient, Patient, Gender, Entry } from "../types";
import patientsData from '../data/patients';
import {v4 as uuid} from 'uuid';

export const getPatients = () : NonSensitivePatient[] => {
    return patientsData.map(({id, name, dateOfBirth, gender, occupation, entries}) => ({id, name, dateOfBirth, gender: gender as Gender, occupation, entries}))  
}

export const getOnePatient = (id:string) : Patient => {
    const patient = patientsData.find(p => p.id === id);
    if(!patient){
        throw new Error('No patient found');
    } else {
        return {id: patient.id, name: patient.name, ssn: patient.ssn, dateOfBirth: patient.dateOfBirth, gender: patient.gender as Gender, occupation: patient.occupation, entries: patient.entries as Entry}
    }
    //return patientsData.map(({id, name, ssn, dateOfBirth, gender, occupation}) => ({id, name, ssn, dateOfBirth, gender: gender as Gender, occupation}));
}

const isGender = (param : string): param is Gender => {
    return Object.values(Gender).map(item => item.toString()).includes(param);
}

export const addPatient = (entry: Omit<Patient, 'id' >): NonSensitivePatient => {
    if(!entry || typeof entry !== 'object' || !('name' in entry) || !('dateOfBirth' in entry) || !('ssn' in entry) || !('gender' in entry) || !isGender(entry.gender) || !('occupation' in entry)){
        throw new Error('Incorrect or missing data');
    }
    const newEntry = {
        id: uuid(),
        ...entry,
        entries : [] 
    } ;
    patientsData.push(newEntry);
    return newEntry;
}

