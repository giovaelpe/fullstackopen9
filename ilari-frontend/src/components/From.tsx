import React, { useState } from "react";
import { Diary, Weather, Visibility, NewDiaryEntry } from "../data/types"
import { addDiaries } from "../services/diaryService";

export const Form = ({setDiaries, diaries}: {setDiaries: React.Dispatch<React.SetStateAction<Diary[]>>, diaries: Diary[]}) => {
    const [date, setDate] = useState('');
    const [weather, setWeather] = useState<Weather>(Weather.Sunny);
    const [visibility, setVisibility] = useState<Visibility>(Visibility.Great);
    const [showErrorMessage, setShowErrorMessage] = useState<Boolean>(false);
    const [errorMessage, setErrorMessage] = useState("");

    const addEntry = (e: React.SyntheticEvent): void => {
        e.preventDefault();
        const newEntry:NewDiaryEntry = {
            date,
            weather,
            visibility
        } 
        addDiaries(newEntry).then((dairyAdded : Diary) => {
            setShowErrorMessage(false);
            setErrorMessage("");
            return setDiaries([...diaries, dairyAdded]);

        }).catch(error => {
            setShowErrorMessage(true);
            setErrorMessage(error.message);
            setTimeout(() => setShowErrorMessage(false), 3500)
        });
    }
    
    return (
        <div>
            <h2>Add new diary</h2>
            <form>
                <label htmlFor="date">Date: </label>
                <input id="date" type="date" required value={date} onChange={({target} : {target : HTMLInputElement}) => setDate(target.value)}  />
                <label htmlFor="weather">Wheather : </label>
                <select id="weather" value={weather} onChange={({target} : {target : HTMLSelectElement}) => setWeather(target.value as Weather)}  >
                    {
                        Object.values(Weather).map(option => <option key={option}>{option}</option>)
                    }
                </select>
                <label htmlFor="visibility">Visibility: </label>
                <select id="visibility" value={visibility} onChange={({target} : {target: HTMLSelectElement}) => setVisibility(target.value as Visibility)}  >
                    {
                        Object.values(Visibility).map(option => <option key={option}>{option}</option>)
                    }
                </select>
                <button onClick={addEntry}>Add</button>
            </form>
            {showErrorMessage && (
                <div className="error">
                    <h2>Error!</h2>
                    <strong>An error ocurred, response from the server : {errorMessage}</strong>
                </div>
            )}
        </div>
    );
}