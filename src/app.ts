import express, { Application } from 'express';
import cors from 'cors';
import sendResponse from './utils/sendResponse';
import errorMiddleware from './middleware/error.middleware';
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

// error-handling middleware 
app.use(errorMiddleware)

export default app;