import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import { connectCloudinary } from "./config/cloudinary.js"
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'

// App Config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()
console.log("Cloud Name:",process.env.CLOUDINARY_NAME)
console.log("API Key:",process.env.CLOUDINARY_API_KEY)
console.log("API Secret:",process.env.CLOUDINARY_API_SECRET)



// middlewares
app.use(express.json())
app.use(cors())

//api endpoints
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)

app.get('/',(req,res)=>{
    res.send("API Working")
})

app.listen(port, ()=> console.log('Server started on PORT : '+ port))