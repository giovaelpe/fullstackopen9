import express from 'express';
const app = express();
app.use(express.json());

app.get('/api/ping', (_req, res) => {
    res.send('pong');
});

const PORT:Number = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})