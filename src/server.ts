import express from 'express';
import config from './config/config';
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

app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`)
})