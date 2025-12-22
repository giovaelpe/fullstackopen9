import express from 'express';
import { calculateBmi } from './calculateBmi';
const app = express();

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
})
    
const PORT = 3003;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})