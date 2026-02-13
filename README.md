# WebSocket Broadcast Console

A simple real-time WebSocket communication demo that showcases bidirectional client-server messaging with broadcast functionality.

## Features

- **Real-time Communication**: Instant message delivery using WebSocket protocol
- **Broadcast Messaging**: Messages sent by any client are broadcasted to all connected clients
- **Connection Management**: Automatic handling of client connections, disconnections, and errors
- **Live Logging**: Real-time message and event logging in the browser console
- **Dark Theme UI**: Clean, modern interface for testing WebSocket connections

## Tech Stack

- **Server**: Node.js with `ws` (WebSocket library)
- **Client**: Vanilla JavaScript with native WebSocket API
- **Protocol**: WebSocket (ws://)

## Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

## Installation

1. Clone or download this project
2. Install dependencies:

```bash
npm install
```

## Usage

### Starting the Server

Run the WebSocket server on port 8080:

```bash
npm run dev
```

The server will start with hot-reload enabled (using `--watch` flag).

You should see:
```
Web socket is live on ws://localhost:8080
```

### Connecting Clients

1. Open `index.html` in one or more browser windows/tabs
2. Each instance will automatically connect to `ws://localhost:8080`
3. The status indicator will turn green when connected

### Sending Messages

1. Type a message in the input field
2. Click "Deploy Message" or press Enter
3. The message will be broadcasted to all connected clients
4. View the live stream logs to see sent and received messages

## How It Works

### Server (server.js)

- Creates a WebSocket server on port 8080
- Listens for client connections
- Receives messages from clients and broadcasts them to all connected clients
- Handles connection errors and cleanup
- Tracks client ready states (CONNECTING, OPEN, CLOSING, CLOSED)

### Client (index.html)

- Establishes WebSocket connection to the server
- Displays connection status with visual indicators
- Sends user messages to the server
- Receives and displays broadcasted messages
- Logs all events with timestamps

## WebSocket Ready States

The application handles all WebSocket ready states:

- `0: CONNECTING` - Connection is being established
- `1: OPEN` - Connection is open and ready for communication
- `2: CLOSING` - Connection is in the process of closing
- `3: CLOSED` - Connection is closed

## Project Structure

```
websockets/
├── server.js        # WebSocket server implementation
├── index.html       # Client-side UI and WebSocket client
├── package.json     # Project metadata and dependencies
└── README.md        # This file
```

## Development

The project uses ES modules (`"type": "module"` in package.json) for modern JavaScript syntax.

To modify the server port, change the port number in both:
- `server.js`: `const wss = new WebSocketServer({ port: 8080 });`
- `index.html`: `const socket = new WebSocket('ws://localhost:8080');`

## License

ISC
