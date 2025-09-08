import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import bookRoute from './route/Book.route.js'
import userRoute from './route/User.route.js'

dotenv.config();
const app = express()
const PORT = process.env.PORT || 4000
const MongoDB_URI=process.env.MongoDB_URI
app.use(express.json())

app.use(cors()) ;


// connect to mongodb
try{
 mongoose.connect(MongoDB_URI)
 console.log("Connected to MongoDB")
}catch(error){
    console.error("Error connecting to MongoDB:", error)
}
//DEFINING ROUTES
app.use('/books', bookRoute)
app.use('/user', userRoute )

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})
