import express from "express"
import http from 'http'
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./db/db.js";
import { connectProducer } from "./workers/kafkaProducer.js";
import { Server } from "socket.io";
import { resgisterSocketHandlers } from "./sockets/socketManager.js";
import { connectConsumer } from "./workers/kafkaConsumer.js";

dotenv.config();


const app = express();

app.use(cors({
    origin : "*"
}))

app.use(express.json());

const server = http.createServer(app);
export const io = new Server(server,{
    cors: {
        origin : "*"
    }
})

resgisterSocketHandlers(io)


await connectProducer();
await connectConsumer();


connectDB().then(() => {
    server.listen(5000,() => {
        console.log("Server is running on port 5000")
    })
}).catch((error) => {
    console.error("Error while connecting to MongoDB : ", error);
    process.exit(1);
})