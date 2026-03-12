import mongoose from 'mongoose'
import { DB_NAME } from '../constants.js'



const connectDb = async ()=>{
    try {
        const connectionInst = await mongoose.connect(`${process.env.MONGO_DB_URI}/${DB_NAME}`) 

        console.log(`/n mongo db connect ${connectionInst}`);
        
    } catch (error) {
        console.log("ERROR :", error);
        
    }
}

export default connectDb