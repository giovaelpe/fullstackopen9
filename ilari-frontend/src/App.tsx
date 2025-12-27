import { Diary } from "./data/types";
import { useEffect, useState } from "react";
import { getDiaries } from "./services/diaryService";
import { Form } from "./components/From";
import "./App.css";

function App() {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  useEffect(() => {
    getDiaries().then(data => setDiaries(data));
  }, [])
  return (
    <>
      <h1>Diary App</h1>
      <Form setDiaries={setDiaries} diaries={diaries} />
      <ul>
        {
          diaries.map(d => {
            return (
              <li key={d.id}>
                <div>
                  <strong>{d.date}</strong>
                  <div>Weather: {d.weather}</div>
                  <div>Visibility: {d.visibility}</div>
                </div>
              </li>
            )
          })
        }
      </ul>
    </>
  )
}

export default App
