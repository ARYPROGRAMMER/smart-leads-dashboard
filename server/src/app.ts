import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import authRoutes from './routes/auth.routes'
import { handleErrors } from './middleware/handleErrors'
const app = express()
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use(handleErrors)
export default app
