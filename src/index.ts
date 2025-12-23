import express,{Application,Request ,Response} from 'express';
import bodyParser from 'body-parser';
import bookRoutes from './routes/book.route';
import dotenv from 'dotenv';
import {PORT} from './config/index';
import { connectDatabase } from './database/mongodb';
dotenv.config();

const app: Application = express();

app.use(bodyParser.json());

app.use('/api/books', bookRoutes);

async function start(){
    await connectDatabase();

    app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
});
}
start().catch((error)=>console.log(error));

