import express, { Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { PrismaClient } from '@prisma/client'
import authRouter from './routes/auth'
import eboRouter from './routes/ebo'
import membersRouter from './routes/members'
import meRouter from './routes/me'
import historyRouter from './routes/history'

dotenv.config()
const app = express()
const prisma = new PrismaClient()

app.use(helmet())
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5175', 'http://localhost:5177'], credentials: false }))
app.use(express.json())

app.get('/api/health', (_req: Request, res: Response) => res.json({ ok: true }))
app.use('/api/auth', authRouter(prisma))
app.use('/api/ebo', eboRouter(prisma))
app.use('/api/members', membersRouter(prisma))
app.use('/api/me', meRouter(prisma))
app.use('/api', historyRouter(prisma))

const port = process.env.PORT ? Number(process.env.PORT) : 4000
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
