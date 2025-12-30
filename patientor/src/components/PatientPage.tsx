import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom"
import { getDiagnoses, getOne } from "../services/patients";
import { Patient } from "../types";
import { Entry, Diagnosis } from "../types";
import "./PatientsPage.css";
import HospitalEntryIcon from '@mui/icons-material/LocalHospital';
import OccupationalEntryIcon from '@mui/icons-material/HealthAndSafety';
import HealthCheckEntryIcon from '@mui/icons-material/MonitorHeart';
import ZeroEmoji from '@mui/icons-material/SentimentVeryDissatisfied';
import OneEmoji from '@mui/icons-material/SentimentDissatisfied';
import TwoEmoji from '@mui/icons-material/SentimentSatisfiedAlt';
import ThreeEmoji from '@mui/icons-material/SentimentVerySatisfied';
import { Button } from "@mui/material";



export const PatientPage = () => {
    const { id } = useParams();
    const [patient, setPatient] = useState<Patient>();
    const [error, setError] = useState<boolean>(false);
    const [diagnoses, setDiagnoses] = useState<Diagnosis[]>();

    const renderEntries = (entries: Entry[]) => {

        return (
            <div>
                {
                    entries.map(e => {
                        return (
                            <div key={e.id} className="entry">
                                <h3 className="alig-icons">Date : {e.date}
                                    {
                                        e.type === "HealthCheck" && <HealthCheckEntryIcon />
                                    }
                                    {
                                        e.type === "OccupationalHealthcare" && <OccupationalEntryIcon />
                                    }
                                    {
                                        e.type === "Hospital" && <HospitalEntryIcon />
                                    }
                                </h3>
                                <ul>
                                    <li>Description : {e.description}</li>
                                    <li>Diagnose Code : {e.diagnosisCodes ?
                                        <ul>
                                            {e.diagnosisCodes.map(code => {
                                                const diagnosisFound = diagnoses?.find(d => d.code === code);
                                                return <li key={code}><strong>Code : </strong>{diagnosisFound?.code} - <strong>Name : </strong>{diagnosisFound?.name}</li>
                                            })}
                                        </ul>
                                        : "Not aplicable"}</li>
                                    {
                                        e.type === "HealthCheck" && <li ><strong>HealthRating : </strong> 
                                        {(e.healthCheckRating === 0) && <ZeroEmoji style={{color: "green"}} />}
                                        {(e.healthCheckRating === 1) && <OneEmoji style={{color: "yellow"}}/> }
                                        {(e.healthCheckRating === 2) && <TwoEmoji style={{color: "orange"}} /> }
                                        {(e.healthCheckRating === 3) && <ThreeEmoji style={{color: "red"}} /> }
                                        </li>
                                    }
                                </ul>
                                <h4>Diagnosed by : {e.specialist}</h4>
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
    if (error) {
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
                    <Button component={Link} to={`/${patient.id}/newentry`} variant="contained" color="primary">
                        Add Entry
                    </Button>
                    {
                        Object.entries(patient).map((p, i) => {
                            if (p[0] === "entries") {
                                return
                            }
                            return (
                                <p className="patient-details" key={i}>{`${p[0]} : ${p[1]}`}</p>
                            )
                        })
                    }
                    <div className="patient-details">Entries : <br /> {patient.entries?.length === 0 ? "No entries found" : renderEntries(patient.entries as Entry[])}</div>
                </div>
            )}
        </div>
    )
} 