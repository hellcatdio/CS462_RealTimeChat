# Relay — Real-Time Network Chat Application

![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![WebSocket](https://img.shields.io/badge/Protocol-WebSocket-blue)

## Project Overview

Relay is a real-time network chat application developed for
CS 462 using Angular, TypeScript, Python, and FastAPI.

The application allows multiple users to connect to a
centralized server, join chat rooms, and exchange messages
in real time using WebSocket communication.

The project demonstrates several fundamental computer
networking concepts, including:

- Client-server architecture
- TCP/IP communication
- Network sockets and ports
- Persistent WebSocket connections
- Multiple simultaneous clients
- Real-time message transmission
- Connection and disconnection management
- Room-based message broadcasting

## Features

- Username-based user identification
- Multiple chat rooms
  - General
  - Gaming
  - Study
- Real-time messaging
- Online room member list
- Join and leave notifications
- Connection status indicator
- Room-specific message broadcasting
- Message timestamps
- Dark-themed user interface
- Support for multiple simultaneous clients
- Local network communication

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Angular 20 | Frontend framework |
| TypeScript | Frontend application logic |
| HTML | User interface structure |
| CSS | User interface styling |
| Python | Backend programming language |
| FastAPI | Backend server framework |
| Uvicorn | ASGI server |
| WebSockets | Real-time bidirectional communication |
| TCP/IP | Underlying network communication |
| JSON | Message formatting and data exchange |

## Application Architecture

Relay follows a client-server architecture in which
multiple clients communicate with a centralized Python
server through persistent WebSocket connections.

```mermaid
flowchart TD
    A[Client 1 - Angular]
    B[Client 2 - Angular]
    C[Client 3 - Angular]
    D[Python FastAPI Server]
    E[Connection Manager]
    F[General Room]
    G[Gaming Room]
    H[Study Room]

    A <-->|WebSocket / TCP| D
    B <-->|WebSocket / TCP| D
    C <-->|WebSocket / TCP| D

    D <--> E
    E <--> F
    E <--> G
    E <--> H
```

### Frontend

The Angular frontend provides the graphical user
interface and handles:

- Username entry
- Chat room selection
- Message composition
- Message display
- Online member display
- WebSocket communication
- Connection status updates

### Backend

The Python backend uses FastAPI and handles:

- Incoming WebSocket connections
- Client identification
- Active connection management
- Chat room management
- Message broadcasting
- Client disconnections
- Room member updates

### Network Communication

WebSockets establish a persistent, bidirectional
communication channel between each client and the server.

Unlike traditional HTTP request-response communication,
WebSockets allow the server to send messages to clients
without requiring clients to continuously request updates.

WebSockets operate over TCP, which provides reliable and
ordered data transmission while the connection is active.

## Repository Structure

```text
RealTimeChatApplication/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── app.component.ts
│   │   │   ├── app.component.html
│   │   │   └── app.component.css
│   │   │
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   │
│   ├── angular.json
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

## Prerequisites

Before installing and running the application, ensure
the following software is installed.

| Software | Recommended Version |
|----------|---------------------|
| Node.js | 22.x LTS (22.12 or newer) |
| npm | Included with Node.js |
| Python | 3.12 |
| pip | Included with Python |
| Git | Latest stable version |
| Visual Studio Code | Optional |

### Download Links

- [Node.js](https://nodejs.org/en/download)
- [Python](https://www.python.org/downloads/)
- [Git](https://git-scm.com/downloads)
- [Visual Studio Code](https://code.visualstudio.com/)

When installing Python on Windows, select the option
to add Python to PATH if available.

### Verify Installation

Open a terminal and run:

```powershell
node --version
npm.cmd --version
python --version
pip --version
git --version
```

Each command should return its installed version.

If Python is not recognized on Windows, try:

```powershell
py --version
```

Angular, TypeScript, FastAPI, and other project
dependencies are installed during the setup process.

A global Angular CLI installation is not required.

No database, Docker installation, external API key,
or cloud service is required.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/RealTimeChatApplication.git
```

Navigate into the project directory:

```bash
cd RealTimeChatApplication
```

Open the project in Visual Studio Code if desired:

```bash
code .
```

### 2. Install Backend Dependencies

Open a terminal in the project directory.

Navigate to the backend folder:

```powershell
cd backend
```

Create a Python virtual environment:

```powershell
python -m venv .venv
```

If necessary, use the Windows Python launcher:

```powershell
py -m venv .venv
```

Install the required dependencies directly through
the virtual environment:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

This method does not require activating the virtual
environment and avoids PowerShell script execution
restrictions.

### 3. Start the Backend Server

From the backend directory, run:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --host 0.0.0.0 --port 8000 --ws-ping-interval 20 --ws-ping-timeout 60
```

The server should display output similar to:

```text
INFO: Started server process
INFO: Waiting for application startup.
INFO: Application startup complete.
INFO: Uvicorn running on http://0.0.0.0:8000
```

The backend must remain running while the application
is being used.

### Backend Addresses

| Endpoint | Address |
|----------|---------|
| Backend server | http://localhost:8000 |
| API documentation | http://localhost:8000/docs |
| WebSocket endpoint | ws://localhost:8000/ws/{username}/{room} |

### Server Configuration

| Parameter | Purpose |
|-----------|---------|
| --host 0.0.0.0 | Allows local network connections |
| --port 8000 | Specifies the backend port |
| --ws-ping-interval 20 | Sends WebSocket pings every 20 seconds |
| --ws-ping-timeout 60 | Allows up to 60 seconds for a ping response |

The ping settings help monitor connection health when
using a compatible Uvicorn WebSocket implementation.

For development, the optional `--reload` parameter
can be added to restart the server when source files
are modified.

For testing and demonstrations, running without
`--reload` avoids unnecessary server restarts.

### 4. Install Frontend Dependencies

Open a second terminal in the main project directory.

Navigate to the frontend folder:

```powershell
cd frontend
```

Install the required Angular dependencies:

```powershell
npm.cmd install
```

This installs the dependencies specified in
`package.json`, including:

- Angular
- Angular Forms
- Angular CLI
- TypeScript
- RxJS
- Zone.js

The `npm.cmd` command is used on Windows to avoid
PowerShell script execution restrictions.

On macOS, Linux, or Windows Command Prompt,
`npm install` can also be used.

### 5. Start the Frontend Application

From the frontend directory, run:

```powershell
npm.cmd start
```

The Angular development server should display output
similar to:

```text
Application bundle generation complete.

Watch mode enabled.

Local: http://localhost:4200/
```

Keep both the frontend and backend terminals running.

### 6. Open the Application

Open a web browser and navigate to:

http://localhost:4200

Enter a username, select a chat room, and begin
using the application.

## Running the Application

After completing the initial installation, the
dependencies do not need to be reinstalled every
time the application is started.

### Terminal 1 — Backend

```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn main:app --host 0.0.0.0 --port 8000 --ws-ping-interval 20 --ws-ping-timeout 60
```

### Terminal 2 — Frontend

```powershell
cd frontend
npm.cmd start
```

### Browser

http://localhost:4200

## Application Ports

| Component | Port | Protocol |
|-----------|------|----------|
| Angular frontend | 4200 | HTTP |
| FastAPI backend | 8000 | HTTP / WebSocket |
| WebSocket communication | 8000 | WebSocket over TCP |

## Angular Configuration

The application uses Angular's zoneless change
detection configuration.

The application is initialized in `src/main.ts`
using the following configuration:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection()
  ]
}).catch(err => console.error(err));
```

This allows Angular to initialize without requiring
Zone.js-based change detection.

Because WebSocket callbacks occur asynchronously,
component state changes may require explicit
change detection notifications.

For example, `ChangeDetectorRef.detectChanges()`
can be used after WebSocket callbacks update
component state.

## Testing Multiple Clients

Multiple users can be simulated using separate
browser tabs or windows on the same computer.

### Testing Procedure

1. Start the Python backend server.
2. Start the Angular frontend server.
3. Open http://localhost:4200.
4. Enter a username and join the General room.
5. Open a second browser tab.
6. Navigate to http://localhost:4200 again.
7. Enter a different username.
8. Join the General room.
9. Send a message from either client.
10. Verify that both clients receive the message.

Additional browser tabs can be opened to simulate
additional users.

Each browser tab establishes its own WebSocket
connection to the backend server.

### Example

| Client | Username | Chat Room |
|--------|----------|-----------|
| Browser Tab 1 | User1 | General |
| Browser Tab 2 | User2 | General |
| Browser Tab 3 | User3 | Gaming |

Messages sent in the General room should only be
received by users connected to the General room.

## Local Network Testing

The application can also be tested using multiple
computers connected to the same local network.

One computer acts as the host and runs both the
frontend and backend servers.

### 1. Find the Host IP Address

On the host computer, open a terminal and run:

```powershell
ipconfig
```

Locate the IPv4 address of the active network adapter.

Example:

```text
IPv4 Address: 192.168.1.25
```

### 2. Configure the WebSocket Address

Open:

```text
frontend/src/app/app.component.ts
```

Locate the backend server address.

```typescript
private readonly serverAddress = 'localhost:8000';
```

Replace localhost with the host computer's IPv4 address.

```typescript
private readonly serverAddress = '192.168.1.25:8000';
```

Use the actual IP address of the host computer.

### 3. Start Both Servers

Start the backend and frontend using the previously
provided commands.

Both servers must be configured to listen on
`0.0.0.0` to allow connections from other devices.

The included frontend start command already specifies
this host address.

### 4. Connect From Another Computer

On another computer connected to the same network,
open a browser and navigate to:

```text
http://192.168.1.25:4200
```

Replace the example IP address with the actual host
computer's IPv4 address.

Windows Firewall may need to allow connections through
ports 4200 and 8000 on a private network.

## Message Communication

Messages are exchanged between clients and the server
using JSON-formatted data over WebSocket connections.

### Example Client Message

```json
{
  "type": "message",
  "text": "Hello everyone!"
}
```

### Example Server Message

```json
{
  "type": "message",
  "username": "User1",
  "room": "general",
  "text": "Hello everyone!",
  "timestamp": "2026-12-01T17:30:00+00:00"
}
```

### Message Transmission Process

1. A client establishes a WebSocket connection.
2. The server registers the client in a chat room.
3. The client sends a JSON-formatted message.
4. The server receives and processes the message.
5. The server identifies the appropriate chat room.
6. The server broadcasts the message to connected
   clients within that room.
7. Each receiving client updates its chat interface.

## Connection Management

The backend maintains active WebSocket connections
and associates each connection with a username
and chat room.

When a client joins a room, the server registers
the connection and updates the room member list.

When a client disconnects, the server removes
the connection and updates the remaining clients.

### WebSocket Keep-Alive

The recommended server startup configuration uses
WebSocket ping and timeout settings to monitor
connection health.

- Ping interval: 20 seconds
- Ping timeout: 60 seconds

These settings help detect unresponsive connections
and can help maintain otherwise idle connections.

Unexpected disconnections may still occur because
of network interruptions, browser behavior, or
server shutdowns.

Automatic reconnection is a potential future
improvement.

## Testing and Validation

The following scenarios can be used to validate
the application's networking functionality.

| Test | Expected Result |
|------|-----------------|
| Single client connection | Client joins successfully |
| Multiple client connections | Multiple users appear online |
| Message transmission | Connected clients receive messages |
| Room isolation | Messages remain within their room |
| Client disconnection | User is removed from member list |
| Room switching | Client joins the selected room |
| Idle connection | Connection remains active when network conditions permit |
| Server shutdown | Clients lose their server connection |
| Local network connection | Another device connects successfully |

## Troubleshooting

### PowerShell Script Execution Error

Windows PowerShell may prevent scripts such as
`npm.ps1` and `Activate.ps1` from running.

Instead of:

```powershell
npm install
npm start
```

Use:

```powershell
npm.cmd install
npm.cmd start
```

The Python virtual environment can also be used
without activating it:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Alternatively, Windows Command Prompt can be used.

### Cannot Find Module '@angular/forms'

If Angular displays the following error:

```text
TS2307: Cannot find module '@angular/forms'
```

Run:

```powershell
npm.cmd install
```

If the dependency is still missing, check the
installed Angular version:

```powershell
npm.cmd list @angular/core
```

Install the matching version of Angular Forms.

For example, if Angular Core is version 20.3.35:

```powershell
npm.cmd install @angular/forms@20.3.35
```

### Blank Page on Localhost

If the application displays a blank page,
open the browser developer tools using F12
and inspect the Console tab.

If the following error appears:

```text
NG0908: In this configuration Angular requires Zone.js
```

Verify that `src/main.ts` contains the zoneless
change detection configuration described in the
Angular Configuration section.

Clear the Angular cache and restart:

```powershell
npx.cmd ng cache clean
npm.cmd start
```

Refresh the browser using Ctrl + Shift + R.

### Application Stuck on Connecting

If the application displays Connecting and the
message input is disabled:

1. Verify that the Python backend is running.
2. Open http://localhost:8000/docs.
3. Verify the WebSocket server address.
4. Confirm that port 8000 is available.
5. Check the browser console for WebSocket errors.
6. Check the backend terminal for connection errors.

If the WebSocket is connected but the interface
does not update, inspect the component's zoneless
change detection handling.

### Connection Lost After Inactivity

Verify that the backend was started with the
recommended WebSocket ping settings:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --host 0.0.0.0 --port 8000 --ws-ping-interval 20 --ws-ping-timeout 60
```

If the issue persists, inspect the backend logs
and browser console for WebSocket closure errors.

### Missing Favicon

The browser may display:

```text
GET /favicon.ico 404 (Not Found)
```

This error indicates that the application does
not have a browser tab icon.

It does not prevent the chat application from
functioning.

### Port Already in Use

If port 4200 or 8000 is already in use, close
the existing process or configure the application
to use a different available port.

## Current Limitations

Relay is designed as an educational networking
application rather than a production messaging
platform.

Current limitations include:

- Usernames are not authenticated accounts.
- Messages are not stored permanently.
- No database integration.
- No automatic reconnection mechanism.
- No private messaging.
- No file attachments.
- No end-to-end encryption.
- No production TLS configuration.
- The application is primarily intended for
  local development and local network testing.

## Future Improvements

Potential improvements include:

- Automatic WebSocket reconnection
- Improved heartbeat monitoring
- User registration and authentication
- Password-protected accounts
- Private messaging
- Persistent message history
- Database integration
- File and image sharing
- Typing indicators
- Custom chat rooms
- TLS-encrypted WebSocket communication (WSS)
- Improved error handling
- Public server deployment

## Course Project Information

**Course:** CS 462

**Project:** Real-Time Network Chat Application

**Application Name:** Relay

### Project Objective

The objective of this project is to design and
implement a functional networked application
that demonstrates client-server communication,
persistent network connections, real-time data
transmission, and support for multiple clients.

Through the implementation of WebSockets and a
centralized backend server, Relay demonstrates
how modern messaging applications communicate
across computer networks.
