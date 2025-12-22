import express from 'express';
import { calculateBmi} from './calculateBmi';
import { calculateExercises } from './exerciseCalculator';
const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
    res.send("Hello Full Stack");
});

app.get('/bmi', (req, res) => {
    const { height, weight } = req.query;
    try {
        res.json({
            height,
            weight,
            bmi: calculateBmi(Number(height), Number(weight))
        })
    } catch (error: unknown) {
        let errorMessage = "Something went wrong: ";
        if (error instanceof Error) {
            errorMessage += error.message;
        }
        res.status(400).json({ error: errorMessage });
    }
});

app.post('/exercises', (req, res) => {
    const {daily_exercises, target} = req.body;
    if(!daily_exercises || !target){
        return res.status(400).json({error: "parameters missing"});
    }
    daily_exercises.unshift(target);
    try {
        return res.json(calculateExercises(daily_exercises.map((item: unknown) => String(item))));
    } catch (error: unknown){
        if(error instanceof Error){
            return res.status(400).json({error: error.message});
        }
    }
    return res.status(400).json({error: "malformatted parameters"});
})
    
const PORT = 3003;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})