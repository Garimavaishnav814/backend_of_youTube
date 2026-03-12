import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { DB_NAME } from './constants.js'
import express from 'express'
import connectDb from './db/dbConnection.js'

const app = express()
const port = process.env.PORT

dotenv.config({
    path:"./.env"
})

connectDb()