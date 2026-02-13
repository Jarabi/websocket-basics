import { WebSocketServer, WebSocket } from 'ws';

// New port for the hand shake
const wss = new WebSocketServer({ port: 8080 });

/**
 * - The 'connection' event will fire after the 101 hand shake is verified.
 * - 'socket' will contain the individual connection to one client
 * - 'request will contain the headers, such as cookies, IP address... from the request
 */
// Connection event
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;

    socket.on('message', (rawData) => {
        console.log({ rawData });

        // The rawData is a buffer (binary). We need to convert it to text
        const message = rawData.toString();

        /*
         * Ready States
         * 0: CONNECTING
         * 1: OPEN (The only state where you can safely use .send())
         * 2: CLOSING
         * 3: CLOSED
         */
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN)
                client.send(`Server Broadcast: ${message}`);
        });
    });

    // If client connection flickers, the socket might thrown an error. We need to catch the error
    socket.on('error', (err) => {
        console.error(`Error: ${err.message}: ${ip}`);
    });

    // Socket cleanup
    socket.on('close', () => console.log('Client disconnected'));
});

console.log("Web socket is live on ws://localhost:8080");