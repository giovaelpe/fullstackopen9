import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { getOne } from "../services/patients";
import { Patient } from "../types";
import "./PatientsPage.css";

export const PatientPage = () => {
    const { id } = useParams();
    const [patient, setPatient] = useState<Patient>();
    const [error, setError] = useState<boolean>(false);

    const renderEntries = (entries: string[]) => {
        //Work in progress
        console.log(entries);
        return (
            <></>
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
                    <p className="patient-details">Entries : {patient.entries?.length === 0? "No entries found" : renderEntries(patient.entries as string[])}</p>
                </div>
            ) }
        </div>
    )
} 