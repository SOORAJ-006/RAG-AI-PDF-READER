import express from 'express';
import http from 'http'
import uploadRoutes from './routes/upload.routes.js'
import chatRoutes from './routes/chat.routes.js'
import { initWebSocket } from './wss/socketServer.js';
const app = express();


export const server = http.createServer(app)
initWebSocket(server)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', uploadRoutes)
app.use('/', chatRoutes)

export default app;