import express from 'express'
import dotenv from 'dotenv'
import dns from 'dns'
import { connectDB } from './config/db.js'
import cors from 'cors'
import { authRoutes } from './routes/auth.routes.js'
import cookieParser from 'cookie-parser'

dns.setServers(['1.1.1.1' , '8.8.8.8'])

dotenv.config()
const app = express();
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(cookieParser())
app.use(express.urlencoded({extended: true}))

app.use('/api/auth', authRoutes)

connectDB().then(()=>{
    app.listen(PORT , ()=>{
        console.log(`Server is running on port ${PORT}`)
    })
})


