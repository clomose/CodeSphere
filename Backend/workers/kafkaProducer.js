import { Kafka } from "kafkajs";

const kafka = new Kafka({
    clientId : 'api-producer',
    brokers : ['localhost:9092']
})

const producer = kafka.producer();

export const connectProducer = async() => {
    await producer.connect();
    console.log('Kafka Producer Connected');
}

export const produceMessage = async (message) => {
    await producer.send({
        topic : 'code-jobs',
        messages:[
            {
                key : message.submissionId,
                value : JSON.stringify(message)
            }
        ]
    })
    console.log('message produced to '+topic);
    producer.disconnect();
}