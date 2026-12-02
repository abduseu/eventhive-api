import express, { Application } from 'express';
import cors from 'cors';
import sendResponse from './utils/sendResponse';
import errorMiddleware from './middleware/error.middleware';
import { authRoute } from './modules/auth/auth.route';

const app: Application = express()

// middleware
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:8000',
    optionsSuccessStatus: 200,
}))

app.use('/api/v1/auth', authRoute)

app.get('/', (req, res) => {
  return sendResponse(res, true, 200, 'Root route')
})

// error-handling middleware 
app.use(errorMiddleware)

export default app;