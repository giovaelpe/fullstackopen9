import { SyntheticEvent, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { Patient } from "../types";
import { getDiagnoses, getOne } from "../services/patients";
import FemaleIcon from '@mui/icons-material/Female';
import MaleIcon from '@mui/icons-material/Male';
import TransgenderIcon from '@mui/icons-material/Transgender';
import "./NewEntryPageStyles.css"
import ZeroEmoji from '@mui/icons-material/SentimentVeryDissatisfied';
import OneEmoji from '@mui/icons-material/SentimentDissatisfied';
import TwoEmoji from '@mui/icons-material/SentimentSatisfiedAlt';
import ThreeEmoji from '@mui/icons-material/SentimentVerySatisfied';
import { Button } from "@mui/material";


export const NewEntryPage = () => {
    const { id } = useParams<string>();
    const [patient, setPatient] = useState<Patient>();
    const [error, setError] = useState<boolean>(false);
    const entryTypes = ["HealthCheck", "Hospital", "OccupationalHealthcare"];
    const [selectedType, setSelectedType] = useState("HealthCheck")
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [specialist, setSpecialist] = useState("");
    const [codes, setCodes] = useState<string[]>(["Not aplicable"]);
    const [selectedCode, setSelectedCode] = useState<string>("");
    const [healthCheckRating, setHealthCheckRating] = useState("0");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [employer, setEmployer] = useState("");
    const [dischargeDate, setDischargeDate] = useState("");
    const [criteria, setCriteria] = useState("");

    const handleSubmit = (e: SyntheticEvent):void => {
        e.preventDefault();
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
        const fetchDiagnosis = async () => {
            try {
                const diagnosis = await getDiagnoses();
                setCodes(codes.concat(diagnosis.map(d => d.code)));
            } catch (error: unknown) {
                if (error instanceof Error) {
                    //show error screen later
                    console.log(error.message);
                }
            }
        }
        fetchDiagnosis();
    }, [])

    if (error) {
        return (
            <>
                <h2>Wrong patient id select patient again</h2>
            </>
        )
    }
    return (
        <div>
            <h2>{patient?.name}
                {patient?.gender === "male" && <MaleIcon />}
                {patient?.gender === "female" && <FemaleIcon />}
                {patient?.gender === "other" && <TransgenderIcon />}
            </h2>
            <p>ssn : {patient?.ssn}</p>
            <p>Occupation : {patient?.occupation}</p>
            <h3>New Entry</h3>

            <form className="new-entry-form" onSubmit={handleSubmit}>
                <div className="line-form">
                    <strong>Entry type: </strong>
                    {
                        entryTypes.map((type, i) => {
                            return (
                                <label key={i}>
                                    {type}
                                    <input type="radio" value={type} checked={selectedType === type} onChange={({ target }: { target: HTMLInputElement }) => setSelectedType(target.value)} ></input>
                                </label>
                            )
                        })
                    }
                </div>
                <input type="hidden" value={id} />
                <label className="new-entry-form">
                    <strong>Description : </strong>
                    <textarea cols={50} rows={5} value={description} onChange={({ target }: { target: HTMLTextAreaElement }) => setDescription(target.value)} required ></textarea>
                </label>
                <label>
                    <strong>Date : </strong>
                    <input type="date" value={date} onChange={({ target }: { target: HTMLInputElement }) => setDate(target.value)} required />
                </label>
                <label>
                    <strong>Specialist : </strong>
                    <input type="text" value={specialist} onChange={({ target }: { target: HTMLInputElement }) => setSpecialist(target.value)} required />
                </label>
                <div>
                    <strong>Diagnose code : </strong>
                    <select value={selectedCode} onChange={({ target }) => setSelectedCode(target.value)}>
                        {
                            codes.map((code, i) => <option key={i}>{code}</option>)
                        }
                    </select>
                </div>
                {
                    (selectedType === "HealthCheck") &&
                    <div>
                        <strong>Health Check Rating : </strong>
                        <input type="range" min={0} max={3} value={healthCheckRating} onChange={({ target }) => setHealthCheckRating(target.value)} required />
                        {(healthCheckRating === "0") && <ZeroEmoji style={{color: "red"}} />}
                        {(healthCheckRating === "1") && <OneEmoji style={{color: "orange"}} />}
                        {(healthCheckRating === "2") && <TwoEmoji style={{color: "yellow"}} />}
                        {(healthCheckRating === "3") && <ThreeEmoji style={{color: "green"}} />}
                    </div>
                }

                {
                    (selectedType === "Hospital") &&
                    <div>
                        <h4>Discharge </h4>
                        <label>
                            <strong>date : </strong>
                            <input type="date" value={dischargeDate} onChange={({target}) => setDischargeDate(target.value)} />
                        </label>
                        <label>
                            <strong>criteria : </strong>
                            <input type="text" value={criteria} onChange={({target}) => setCriteria(target.value)} />
                        </label>
                    </div>
                }
                {
                    (selectedType === "OccupationalHealthcare") &&
                    <label>
                        <strong>Enployer name: </strong>
                        <input type="text" value={employer} onChange={({target}) => setEmployer(target.value)} />
                    </label>
                }
                {
                    (selectedType === "OccupationalHealthcare") &&
                    <div>
                        <h4>Sickleave : </h4>
                        <label>
                            <strong>Start date: </strong>
                            <input type="date"value={startDate} onChange={({target}) => setStartDate(target.value)} />
                        </label>
                        <label>
                            <strong>End date: </strong>
                            <input type="date" value={endDate} onChange={({target}) => setEndDate(target.value)} />
                        </label>
                    </div>
                }
                <Button type="submit" variant="contained" color="primary">Add Entry</Button>
            </form>
        </div>
    )
}