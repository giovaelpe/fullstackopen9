import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { getDiagnoses, getOne } from "../services/patients";
import { Patient } from "../types";
import { Entry, Diagnosis } from "../types";
import "./PatientsPage.css";

export const PatientPage = () => {
    const { id } = useParams();
    const [patient, setPatient] = useState<Patient>();
    const [error, setError] = useState<boolean>(false);
    const [diagnoses, setDiagnoses] = useState<Diagnosis[]>();

    const renderEntries = (entries: Entry[]) => {
        
        return (
            <div className="entry">
                {
                    entries.map(e => {
                        return (
                            <div key={e.id}>
                            <h3>Date : {e.date}</h3>
                            <ul>
                                <li>Description : {e.description}</li>
                                <li>Diagnose Code : {e.diagnosisCodes? 
                                <ul>
                                {e.diagnosisCodes.map(code => {
                                    const diagnosisFound = diagnoses?.find(d => d.code === code);
                                    return <li key={code}><strong>Code : </strong>{diagnosisFound?.code} - <strong>Name : </strong>{diagnosisFound?.name}</li>
                                })}
                                </ul>
                                : "Not aplicable"}</li>
                            </ul>
                            </div>
                        )
                    })
                }
            </div>
        )
    } 
    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getOne(id as string);
                setPatient(data);
            } catch (error) {
                setError(true);
            }
        }
        fetchData();
        const fetchDiagnoses = async () => {
            const diagnosesFetched = await getDiagnoses();
            setDiagnoses(diagnosesFetched);
        }
        fetchDiagnoses();
    }, []);
    if(error) {
        return (
            <>
            <h2>Unable to fetch Patients data</h2>
            </>
        )
    }
    return (
        <div>
            {patient && (
                <div>
                    <h2>{patient.name}</h2>
                    {
                        Object.entries(patient).map((p, i) => {
                            if(p[0] === "entries"){
                                return
                            }
                            return (
                                <p className="patient-details" key={i}>{`${p[0]} : ${p[1]}`}</p>
                            )
                        })
                    }
                    <div className="patient-details">Entries : <br /> {patient.entries?.length === 0? "No entries found" : renderEntries(patient.entries as Entry[])}</div>
                </div>
            ) }
        </div>
    )
} 