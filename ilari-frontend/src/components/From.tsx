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
                {
                    Object.values(Weather).map(radio => {
                        return (
                            <label key={radio}><input type="radio" value={radio} checked={weather === radio} onChange={({target}:{target:HTMLInputElement}) => setWeather(radio)} />{radio}</label> 
                        )
                    })
                }
                <label htmlFor="visibility">Visibility: </label>
                {
                    Object.values(Visibility).map(radio => {
                        return (
                            <label key={radio}>
                                <input type="radio" value={radio} checked={visibility === radio} onChange={({target} : {target: HTMLInputElement}) => setVisibility(radio)} />
                                {radio}
                            </label>
                        );
                    })
                }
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