import express, { Application } from 'express';
import cors from 'cors';
import sendResponse from './utils/sendResponse';
const app: Application = express()

// middleware
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:8000',
    optionsSuccessStatus: 200,
}))

app.get('/', (req, res) => {
  return sendResponse(res, true, 200, 'Root route')
})

export default app;