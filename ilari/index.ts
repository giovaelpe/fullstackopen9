import express from 'express';
import diaryRouter from './src/diaries';
const app = express();
app.use(express.json());

app.get('/ping', (_req, res)=> {
    console.log('Somebody pinged here!!');
    res.send('pong');
});

app.use('/api/diaries', diaryRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})