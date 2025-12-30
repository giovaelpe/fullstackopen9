import { SyntheticEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { Patient } from "../types";
import { getDiagnoses, getOne, postEntry } from "../services/patients";
import FemaleIcon from '@mui/icons-material/Female';
import MaleIcon from '@mui/icons-material/Male';
import TransgenderIcon from '@mui/icons-material/Transgender';
import "./NewEntryPageStyles.css"
import ZeroEmoji from '@mui/icons-material/SentimentVeryDissatisfied';
import OneEmoji from '@mui/icons-material/SentimentDissatisfied';
import TwoEmoji from '@mui/icons-material/SentimentSatisfiedAlt';
import ThreeEmoji from '@mui/icons-material/SentimentVerySatisfied';
import { Button } from "@mui/material";
import { EntryWithoutId } from "../types";
import { HealthCheckRating } from "../types";
import Alert from '@mui/material/Alert';


export const NewEntryPage = () => {
    const { id } = useParams<string>();
    const [patient, setPatient] = useState<Patient>();
    const [error, setError] = useState({
        error: false,
        message: ""
    });
    const entryTypes = ["HealthCheck", "Hospital", "OccupationalHealthcare"];
    const [selectedType, setSelectedType] = useState("HealthCheck")
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [specialist, setSpecialist] = useState("");
    const [codes, setCodes] = useState<string[]>([]);
    const [selectedCode, setSelectedCode] = useState<string>("");
    const [diagnosisCode, setDiagnosesCode] = useState<string[]>([]);
    const [healthCheckRating, setHealthCheckRating] = useState("0");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [employer, setEmployer] = useState("");
    const [dischargeDate, setDischargeDate] = useState("");
    const [criteria, setCriteria] = useState("");
    const healthCareRatingValues = [HealthCheckRating.Healthy, HealthCheckRating.LowRisk, HealthCheckRating.HighRisk, HealthCheckRating.CriticalRisk];
    const [postSuccessEntry, setPostSuccessEntry] = useState(false);
    const navigate = useNavigate();
    

    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();
        if (!id) {
            setError({
                error: true,
                message: "There is a problem with the patients ID"
            })
            return;
        }
        const baseEntry = {
            description,
            date,
            specialist,
        }
        let resultEntry: EntryWithoutId;
        switch (selectedType) {
            case "HealthCheck":
                resultEntry = { ...baseEntry, type: "HealthCheck", healthCheckRating: healthCareRatingValues[Number(healthCheckRating)] }
                break;
            case "Hospital":
                resultEntry = {
                    ...baseEntry,
                    type: "Hospital",
                    discharge: {
                        date: dischargeDate,
                        criteria
                    }
                }
                break;
            case "OccupationalHealthcare":
                resultEntry = {
                    ...baseEntry,
                    type: "OccupationalHealthcare",
                    employerName: employer,
                }
                if (startDate !== "" && endDate !== "") {
                    resultEntry.sickLeave = {
                        startDate,
                        endDate
                    }
                }
                break;
            default:
                setError({
                    error: true,
                    message: "Unable to assert the entry type"
                })
                return;
        }
        if (diagnosisCode.length) {
            resultEntry.diagnosisCodes = diagnosisCode;
        }
        try {
            await postEntry(resultEntry, id);
            setDescription("");
            setDate("");
            setSpecialist("");
            setDiagnosesCode([]);
            setHealthCheckRating("0");
            setStartDate("");
            setEndDate("");
            setEmployer("");
            setDischargeDate("");
            setCriteria("");
            setPostSuccessEntry(true);
            setTimeout(() => {
                navigate(`../${id}`);
            }, 5000);
        } catch(error: unknown) {
            let errorMessage = "Could not post entry due : ";
            if(error instanceof Error){
                errorMessage+=error.message
                console.log(Object.entries(error));
            }
            setError({
                error: true,
                message: errorMessage
            })
        }       
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getOne(id as string);
                setPatient(data);
            } catch (error) {
                setError({
                    error: true,
                    message: "Unable to fetch patient's data"
                });
            }
        }
        fetchData();
        const fetchDiagnosis = async () => {
            try {
                const diagnosis = await getDiagnoses();
                setCodes(codes.concat(diagnosis.map(d => d.code)));
                setSelectedCode(diagnosis.map(d => d.code)[0]);
            } catch (error: unknown) {
                if (error instanceof Error) {
                    setError({
                        error: true,
                        message: "Uable to fetch Diagnose data"
                    })
                    console.log(error.message);
                }
            }
        }
        fetchDiagnosis();
    }, [])

    return (
        <div>
            {
                postSuccessEntry &&
                <Alert severity="success">Entry added redirecting to patient's page in 5 seconds 
                clic here to go now
                </Alert>
            }
            {
                error.error &&
                <Alert severity="error">{error.message}</Alert>
            }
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
                <div className="codes-widget">
                    <strong>Diagnose code : </strong>
                    <div className="code-item-container">
                        {
                            !diagnosisCode.length? <span>No entries added</span> :diagnosisCode.map((code, index) => {
                                return (
                                    <div key={`${index}+${code}`} className="code-item">
                                        {code}
                                        <button onClick={(e: SyntheticEvent) => {
                                            e.preventDefault();
                                            const updatedCodeList = [...diagnosisCode];
                                            updatedCodeList.splice(index, 1);
                                            setDiagnosesCode(updatedCodeList);
                                        }}>x</button>
                                    </div>
                                );
                            })
                        }
                    </div>
                    <select value={selectedCode} onChange={({ target }) => setSelectedCode(target.value)}>
                        {
                            codes.map((code, i) => <option key={i}>{code}</option>)
                        }
                    </select>
                    <button onClick={(e: SyntheticEvent) => { 
                        e.preventDefault();
                        setDiagnosesCode(diagnosisCode.concat(selectedCode))
                        }}>Add code</button>
                </div>
                {
                    (selectedType === "HealthCheck") &&
                    <div>
                        <strong>Health Check Rating : </strong>
                        <input type="range" min={0} max={3} value={healthCheckRating} onChange={({ target }) => setHealthCheckRating(target.value)} required />
                        {(healthCheckRating === "0") && <ZeroEmoji style={{ color: "red" }} />}
                        {(healthCheckRating === "1") && <OneEmoji style={{ color: "orange" }} />}
                        {(healthCheckRating === "2") && <TwoEmoji style={{ color: "yellow" }} />}
                        {(healthCheckRating === "3") && <ThreeEmoji style={{ color: "green" }} />}
                    </div>
                }

                {
                    (selectedType === "Hospital") &&
                    <div>
                        <h4>Discharge </h4>
                        <label>
                            <strong>date : </strong>
                            <input type="date" value={dischargeDate} onChange={({ target }) => setDischargeDate(target.value)} />
                        </label>
                        <label>
                            <strong>criteria : </strong>
                            <input type="text" value={criteria} onChange={({ target }) => setCriteria(target.value)} />
                        </label>
                    </div>
                }
                {
                    (selectedType === "OccupationalHealthcare") &&
                    <label>
                        <strong>Enployer name: </strong>
                        <input type="text" value={employer} onChange={({ target }) => setEmployer(target.value)} />
                    </label>
                }
                {
                    (selectedType === "OccupationalHealthcare") &&
                    <div>
                        <h4>Sickleave : </h4>
                        <label>
                            <strong>Start date: </strong>
                            <input type="date" value={startDate} onChange={({ target }) => setStartDate(target.value)} />
                        </label>
                        <label>
                            <strong>End date: </strong>
                            <input type="date" value={endDate} onChange={({ target }) => setEndDate(target.value)} />
                        </label>
                    </div>
                }
                <Button type="submit" variant="contained" color="primary">Add Entry</Button>
            </form>
        </div>
    )
}