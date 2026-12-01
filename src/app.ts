import express from 'express';
import cors from 'cors';
const app = express()

// middleware
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:8000',
    optionsSuccessStatus: 200,
}))

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'hello world'
  })
})

export default app;