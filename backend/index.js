import express from 'express'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import cors from 'cors'
import authRoute from './Routes/auth.route.js'
import complaintRoutes from './Routes/complaint.route.js'
import paymentRoutes from './Routes/payment.route.js'

dotenv.config();

const app = express()

const corsOptions = {
    origin: true
}

app.get("/", (req, res)=> {
    res.send('Api is working')
})

mongoose.set('strictQuery', false)
const connectDB = async ()=> {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
        })

        console.log('MongoDB is Connected')
    } catch (error) {
        console.log('MongoDB connection failed')
    }
}

// middleware
app.use(express.json())
app.use(cookieParser())
app.use(cors(corsOptions))

app.use('/api/auth', authRoute)
app.use('/api/complaint', complaintRoutes)
app.use('/api/payment', paymentRoutes)

app.listen(3000, ()=> {
    connectDB();
    console.log("Server is running on PORT 3000")
})

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error'
    res.status(statusCode).json({
        success: false,
        statusCode,
        message,
    })
})