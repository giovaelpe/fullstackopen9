import { NonSensitivePatient, Patient, Gender, Entry, EntryWithoutId } from "../types";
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
        return {id: patient.id, name: patient.name, ssn: patient.ssn, dateOfBirth: patient.dateOfBirth, gender: patient.gender as Gender, occupation: patient.occupation, entries: patient.entries as Entry[]}
    }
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

export const  addEntry = (newEntry : EntryWithoutId, patientId : string):Entry => {
    const patient : Patient | undefined = patientsData.find(p => p.id === patientId);
    if(!patient) throw new Error('Patient not found');
    const id = uuid();
    const resultEntry : Entry = {id, ...newEntry};
    patient.entries?.push(resultEntry);
    return resultEntry;
}

