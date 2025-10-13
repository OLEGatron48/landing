import express from 'express';
import cors from 'cors';
import api from './routes/api.js';
import cookieParser from 'cookie-parser'

const app = express();
const PORT = 3000;

app.use(cookieParser());
app.use(cors({credentials: true}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/auth', api);


app.listen(PORT, () => {
    console.log(`Запустился на ${PORT}`) })
