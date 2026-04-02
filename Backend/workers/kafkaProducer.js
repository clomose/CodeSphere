import { Kafka } from "kafkajs";

const kafka = new Kafka({
    clientId: 'api-producer',
    brokers: ['localhost:9092']
});

const producer = kafka.producer();

export const connectProducer = async () => {
    try {
        await producer.connect();
        console.log('Kafka Producer Connected');
    } catch (error) {
        console.error('Error connecting producer:', error.message);
    }
};

export const produceMessage = async (message) => {
    try {
        await producer.send({
            topic: 'code-jobs',
            messages: [
                {
                    key: message.submissionId,
                    value: JSON.stringify(message)
                }
            ]
        });

        console.log('Message produced to code-jobs');

    } catch (error) {
        console.error('Error producing message:', error.message);
    }
};