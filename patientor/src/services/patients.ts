import axios from "axios";
import { Diagnosis, Entry, EntryWithoutId, Patient, PatientFormValues } from "../types";

import { apiBaseUrl } from "../constants";

const getAll = async () => {
  const { data } = await axios.get<Patient[]>(
    `${apiBaseUrl}/patients`
  );

  return data;
};

export const getOne = async (id: string): Promise<Patient> => {
  const { data } = await axios.get<Patient>(`${apiBaseUrl}/patients/${id}`)
  if (!data.id || !data.name || !data.ssn || !data.dateOfBirth || !data.gender || !data.occupation || !data.entries) {
    throw new Error('Wrong data sent from the server')
  }
  return data;
}

const create = async (object: PatientFormValues) => {
  const { data } = await axios.post<Patient>(
    `${apiBaseUrl}/patients`,
    object
  );
  return data;
};


export const getDiagnoses = async (): Promise<Diagnosis[]> => {
  const { data } = await axios.get<Diagnosis[]>(`${apiBaseUrl}/diagnoses`);
  return data;
}

export const postEntry = async (entry: EntryWithoutId, id: string): Promise<Entry> => {
  try {
    const { data } = await axios.post(`${apiBaseUrl}/patients/${id}/entries`, entry);
    return data;
  } catch (error: unknown){
    let errorMessage = "";
    console.log(error);
    if(axios.isAxiosError(error)){
      errorMessage += error.response?.data.error;
    }
    throw new Error(errorMessage)
  }
  
}

export default {
  getAll, create
};

