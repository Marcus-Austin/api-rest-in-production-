import 'dotenv/config';
import express, {Request, Response} from 'express';
import {createServer} from 'http';
import { db } from './db/db';
import { todos } from './db/schema';

const app = express();


app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!');
});

app.get('/healthcheck', (req: Request, res: Response) => {
});

app.get('/api/v1/todos', (req: Request, res: Response) => {
    res.send('Get Todos');
});

app.get('/api/v1/todos/:id', async (req: Request, res: Response) => {
    try{
     const result = await db.select().from(todos);   
    }catch(errr ){
        console.error(errr);
        res.status(500).send('Internal Server Error');
    }
    res.send('Get Todo by ID');
});

app.post('/api/v1/todos', (req: Request, res: Response) => {
    res.send('Create Todo');
});


app.put('/api/v1/todos/:id', (req: Request, res: Response) => {
    res.send('Update Todo');
});

app.delete('/api/v1/todos/:id', (req: Request, res: Response) => {
    res.send('Delete Todo');
});

const server = createServer(app);


const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});