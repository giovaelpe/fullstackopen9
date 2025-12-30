import express  from 'express';
import { Request, Response, NextFunction } from "express";
import cors from 'cors';
import diagnoseRouter from './services/diagnoses';
import patientRouter from './services/patients';
const app = express();
app.use(express.json());
app.use(cors());


app.get('/api/ping', (_req, res) => {
    res.send('pong');
});

app.use('/api/diagnoses', diagnoseRouter);
app.use('/api/patients', patientRouter);

app.use((error: Error, _req : Request, res: Response, _next: NextFunction) => {
    if(error instanceof Error){
        console.log(error.message)
        return res.status(400).json({error: error.message})
    }
    return res.status(400).json({error: "Unknown error"})
})

const PORT:Number = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})