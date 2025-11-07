export const clients = new Map();

export const resgisterSocketHandlers = (io) => {
    io.on('connection',(socket) => {
        console.log('client connected : ',socket.id);

        socket.on('register',(submissionId) => {
            clients.set(submissionId,socket.id);
        })

        socket.on('disconnect', () => {
            for (const [id, sId] of clients) {
                if (sId === socket.id) clients.delete(id);
            }
        });
    })
}