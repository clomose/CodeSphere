import { Kafka } from "kafkajs";
import { runJudge } from "../utils/judge.js";
import { sendResultToFrontend } from "../sockets/socketEmitter.js";

const kafka = new Kafka({
    clientId : "executer-consumer",
    brokers:['localhost']});
const consumer = kafka.consumer({groupId : 'code-executer-group'})

export const connectConsumer = async() => {
    await consumer.connect();
    await consumer.subscribe({
        topic: 'code-jobs',
        fromBeginning : false
    })
}

async function startConsumer() {
    await consumer.run({
        eachMessage : async({message}) => {
            const {code,language,submissionId,testCases} = JSON.parse(message.value.toString())
            console.log(`🔧 Running code for ${language}...`);

            const result = await runJudge(code,language,testCases);

            console.log(`✅ Result for ${submissionId}:`, result);

            await sendResultToFrontend({
                submissionId,
                ...result
            })
        }
    })
}

startConsumer().catch(console.error);