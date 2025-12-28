import {z} from 'zod';

export interface Diagnosis {
    code: string;
    name: string;
    latin?: string;
}


export enum Gender {
    male = "male",
    female = "female",
    other = "other"
}

export interface Entry {

}

export const NewPatientSchema = z.object({
    name: z.string(),
    dateOfBirth: z.string(),
    ssn: z.string(),
    gender: z.nativeEnum(Gender),
    occupation: z.string()
})
export type NewPatientEntry = z.infer<typeof NewPatientSchema>;
export interface Patient extends NewPatientEntry {
    id: string;
    entries?: Entry[]
}

export type NonSensitivePatient = Omit<Patient, 'ssn' | 'entries'>;
