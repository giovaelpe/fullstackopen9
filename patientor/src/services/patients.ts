import axios from "axios";
import { Diagnosis, Patient, PatientFormValues } from "../types";

import { apiBaseUrl } from "../constants";

const getAll = async () => {
  const { data } = await axios.get<Patient[]>(
    `${apiBaseUrl}/patients`
  );

  return data;
};

export const getOne = async (id: string): Promise<Patient> => {
  const {data} = await axios.get<Patient>(`${apiBaseUrl}/patients/${id}`)
  if(!data.id || !data.name || !data.ssn || !data.dateOfBirth || !data.gender || !data.occupation || !data.entries) {
    throw new Error ('Wrong data sent from the server')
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


export const getDiagnoses = async () : Promise<Diagnosis[]> => {
  const {data} = await axios.get<Diagnosis[]>(`${apiBaseUrl}/diagnoses`);
  return data;
}

export default {
  getAll, create
};

