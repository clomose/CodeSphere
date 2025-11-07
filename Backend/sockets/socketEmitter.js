import { clients } from "./socketManager.js";
import { io } from "../index.js";

export const sendResultToFrontend = async(result) => {
    const socketId = clients.get(result.submissionId);
    if (socketId) io.to(socketId).emit('codeResult', result);
}